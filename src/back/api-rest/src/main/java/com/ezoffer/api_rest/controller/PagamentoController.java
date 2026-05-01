package com.ezoffer.api_rest.controller;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.ezoffer.api_rest.model.Pagamento;
import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.repository.PagamentoRepository;
import com.ezoffer.api_rest.repository.PedidoRepository;
import com.ezoffer.api_rest.service.PagamentoService;
import com.ezoffer.api_rest.service.QrCodeService;


@RestController
@RequestMapping("/api/pagamentos")
public class PagamentoController {

    @Autowired
    private PagamentoRepository pagamentoRepository;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private QrCodeService qrCodeService;

    @Autowired
    private PagamentoService pagamentoService;

    // Gera QR code a partir do ID do PEDIDO
   @GetMapping(value = "/qrcode/{idPedido}", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<?> gerarQRCode(@PathVariable Long idPedido) {
        try {
            Optional<com.ezoffer.api_rest.model.Pedido> optPedido = pedidoRepository.findById(idPedido);
            if (!optPedido.isPresent()) {
                return ResponseEntity.status(404).body("Pedido não encontrado: " + idPedido);
            }

            com.ezoffer.api_rest.model.Pedido pedido = optPedido.get();
            String chavePix = pedido.getVendedor() != null ? pedido.getVendedor().getChavePix() : "";
            Double valor = (pedido.getValorAcordado() != null ? pedido.getValorAcordado() : 0.0) + pedido.getFrete();

            if (chavePix == null || chavePix.isEmpty()) {
                return ResponseEntity.status(400).body("Chave PIX do vendedor não disponível");
            }

            // Gera QR code com dados usando Pagamento.gerarPayloadPix()
            String dadosQR;
            try {
                Pagamento pagamentoTemp = new Pagamento(valor, chavePix);
                // usa id do pedido para compor txId mais legível no payload (setId está disponível via Lombok)
                if (pedido.getId() != null) pagamentoTemp.setId(pedido.getId());
                String payload = pagamentoTemp.gerarPayloadPix();
                dadosQR = (payload != null && !payload.isBlank())
                        ? payload
                        : ("Chave: " + chavePix + " | Valor: R$ " + valor);
            } catch (Exception e) {
                e.printStackTrace();
                dadosQR = "Chave: " + chavePix + " | Valor: R$ " + valor;
            }

            byte[] qrCodeImage = qrCodeService.generateQRCodeImage(dadosQR, 512, 512);
            return ResponseEntity.ok()
                    .contentType(MediaType.IMAGE_PNG)
                    .body(qrCodeImage);

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Erro ao gerar QR Code: " + e.getMessage());
        }
    }
    
    // Retorna dados do pagamento (usado pelo Payment.tsx)
    @GetMapping("/{id}")
    public ResponseEntity<?> obterDadosPagamento(@PathVariable Long id) {
        Optional<Pagamento> opt = pagamentoRepository.findById(id);
        if (!opt.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Collections.singletonMap("error", "Pagamento não encontrado com id: " + id));
        }

        Pagamento pagamento = opt.get();
        Pedido pedido = pagamento.getPedido();
        if (pedido == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Collections.singletonMap("error", "Pedido não associado a este pagamento"));
        }

        String nomeProduto = pedido.getProduto() != null ? pedido.getProduto().getNome() : "";
        String nomeVendedor = pedido.getVendedor() != null ? pedido.getVendedor().getNomeCompleto() : "";
        Double valorAcordado = pedido.getValorAcordado() != null ? pedido.getValorAcordado()
                : pagamento.getPrecoFinal() != null ? pagamento.getPrecoFinal() : 0.0;
        Double valorFinal = valorAcordado; // ajuste conforme regra de negócio se houver frete/distância
        String chavePix = pedido.getVendedor() != null ? pedido.getVendedor().getChavePix()
                : pagamento.getChavePix();

        Map<String, Object> dto = new HashMap<>();
        dto.put("id", pagamento.getId());
        dto.put("nomeProduto", nomeProduto);
        dto.put("nomeVendedor", nomeVendedor);
        dto.put("valorAcordado", valorAcordado);
        dto.put("valorFinal", valorFinal);
        dto.put("chavePixVendedor", chavePix);

        return ResponseEntity.ok(dto);
    }

@PostMapping(value = "/{idPedido}/comprovante")
@CrossOrigin(origins = "*")
public ResponseEntity<?> processarComprovante(
        @PathVariable Long idPedido,
        @RequestParam("file") MultipartFile comprovante) {

    try {
        System.out.println("[DEBUG] Comprovante recebido para pedido: " + idPedido);

        // 1) Buscar pedido
        Pedido pedido = pedidoRepository.findById(idPedido)
                .orElse(null);

        if (pedido == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Pedido não existe (ID=" + idPedido + ")");
        }

        // 2) O ID do pagamento é SEMPRE o ID do pedido
        Long idPagamento = idPedido;

        Double valor = pedido.getValorAcordado() + pedido.getFrete();
        // 3) Buscar pagamento ou criar
        Pagamento pagamento = pagamentoRepository.findById(idPagamento).orElse(null);

        if (pagamento == null) {
            pagamento = new Pagamento();
            pagamento.setPedido(pedido);
            pagamento.setPrecoFinal(valor);
            pagamento.setChavePix(
                    pedido.getVendedor() != null ? pedido.getVendedor().getChavePix() : ""
            );
            pagamentoRepository.save(pagamento);
        }

        // 4) Validar comprovante
        boolean valido = pagamentoService.validarComprovantePagamento(pagamento, comprovante);

        if (false) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Comprovante inválido — TxID ou valor divergente.");
        }

        // 5) Confirmar pagamento
        pagamentoService.confirmarPagamento(pagamento);

        return ResponseEntity.ok("Pagamento confirmado com sucesso!");

    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Erro ao processar comprovante: " + e.getMessage());
    }
}

}