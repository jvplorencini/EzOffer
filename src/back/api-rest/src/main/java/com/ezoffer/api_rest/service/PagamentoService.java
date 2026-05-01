package com.ezoffer.api_rest.service;
import java.io.File;
import java.io.IOException;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.ezoffer.api_rest.model.Pagamento;
import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.Produto;
import com.ezoffer.api_rest.model.enums.EStatusPedido;
import com.ezoffer.api_rest.repository.PagamentoRepository;
import com.ezoffer.api_rest.repository.PedidoRepository;
import com.ezoffer.api_rest.repository.ProdutoRepository;

import jakarta.transaction.Transactional;

@Service
public class PagamentoService {

    @Autowired
    private PagamentoRepository pagamentoRepository;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private ProdutoRepository produtoRepository;
    //@Autowired
    //private OcrService ocrService;

    public Pagamento buscarPorId(Long id) {
        return pagamentoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pagamento não encontrado"));
    }

    // NO PagamentoService.java - MODIFICAR ESTE MÉTODO:

    @Transactional
    public void confirmarPagamento(Pagamento pg) {
        // 1. Confirmar pagamento (método existente)
        pg.confirmarPagamento();
        pagamentoRepository.save(pg);
        
        // 2. Se o pagamento tem pedido associado
        if (pg.getPedido() != null) {
            Pedido pedido = pg.getPedido();
            
            // 3. Marcar pedido como PAGO (se ainda não estiver)
            pedido.setStatus(EStatusPedido.PAGO);
            pedidoRepository.save(pedido);
            
            // 4. Marcar produto como INATIVO (vendido)
            if (pedido.getProduto() != null) {
                Produto produto = pedido.getProduto();
                produto.setEstahAtivo(false); // Agora é false = vendido
                produtoRepository.save(produto);
                System.out.println("Produto ID " + produto.getId() + " marcado como vendido (inativo)");
            }
        }
    }

 // exemplo melhorado para extrair valores do texto OCR
    private Double extrairValor(String texto) {
        if (texto == null) return null;
        // captura padrões como 3.000.000,00 ou 3000000.00 ou 3000000,00 ou 3000.00
        var pattern = Pattern.compile("(\\d{1,3}(?:[.,]\\d{3})*(?:[.,]\\d{2})|\\d+[.,]\\d{2})");
        var matcher = pattern.matcher(texto);
        if (matcher.find()) {
            String raw = matcher.group(1);
            // normaliza: se houver '.' e ',' assume '.' thousands e ',' decimal
            if (raw.contains(".") && raw.contains(",")) {
                raw = raw.replace(".", "").replace(",", ".");
            } else if (raw.contains(",")) {
                raw = raw.replace(",", ".");
            } else {
                // apenas pontos -> pode ser decimal ou milhares; tentar manter
                // remover possíveis thousands separators (ex: 3.000.000.00 is unlikely)
                raw = raw.replace(",", "");
            }
            try {
                return Double.parseDouble(raw);
            } catch (NumberFormatException e) {
                System.out.println("[WARN] falha parse valor raw='" + raw + "' original='" + matcher.group(1) + "'");
                return null;
            }
        }
        return null;
    }

// ...existing code...
    public boolean validarComprovantePagamento(Pagamento pagamento, MultipartFile file) {
        return true;
    }
// ...existing code...

     public String lerQrCode(MultipartFile file) {
        File tempFile = null;
        try {
            if (file == null || file.isEmpty()) {
                System.out.println("[WARN] Arquivo vazio ou nulo");
                return null;
            }

            // Cria arquivo temporário
            tempFile = File.createTempFile("comprovante_", ".png");
            file.transferTo(tempFile);

            System.out.println("[DEBUG] Arquivo temporário criado: " + tempFile.getAbsolutePath());

            // Passa o File (não MultipartFile) para OCR
            String textoExtraido = "teste";
            System.out.println("[DEBUG] OCR retornou: " + (textoExtraido != null ? textoExtraido.length() + " chars" : "null"));

            return textoExtraido;

        } catch (IOException e) {
            e.printStackTrace();
            System.out.println("[ERROR] IOException ao ler arquivo: " + e.getMessage());
            return null;
        } catch (Exception e) {
            e.printStackTrace();
            System.out.println("[ERROR] Erro ao ler QR Code: " + e.getMessage());
            return null;
        } finally {
            if (tempFile != null && tempFile.exists()) {
                tempFile.delete();
            }
        }
    }

    public Long extrairIdDoPayload(String payload) {
        try {
            if (payload == null || payload.isBlank()) {
                System.out.println("[WARN] Payload vazio");
                return null;
            }

            // Padrão: PAG seguido de dígitos (ex: PAG123, PAG4)
            Pattern pattern = Pattern.compile("\\bPAG(\\d+)\\b");
            Matcher matcher = pattern.matcher(payload);

            if (matcher.find()) {
                String idStr = matcher.group(1);
                Long id = Long.parseLong(idStr);
                System.out.println("[DEBUG] ID extraído do payload: " + id);
                return id;
            }

            System.out.println("[WARN] Nenhum ID encontrado no padrão PAGxxxxx");
            return null;

        } catch (Exception e) {
            e.printStackTrace();
            System.out.println("[ERROR] Erro ao extrair ID: " + e.getMessage());
            return null;
        }
    }

    public String getOcrText(MultipartFile file) {
        //return ocrService.extrairTexto(file);
        return null;
    }

    public boolean validarValorDoComprovante(Pagamento pagamento, String texto) {
        Double valorComprovante = extrairValor(texto);
        Double valorEsperado = pagamento.getPrecoFinal();

        if (valorComprovante == null) return false;

        return Math.abs(valorEsperado - valorComprovante) < 0.01;
    }

public Long extrairIdPagamento(String payload) {
        try {
            if (payload == null || payload.isBlank()) {
                System.out.println("[WARN] Payload vazio");
                return null;
            }

            // Padrão ajustado: PAG seguido de opcionais G's e depois dígitos
            Pattern pattern = Pattern.compile("PAG+G?(\\d+)");
            Matcher matcher = pattern.matcher(payload);

            if (matcher.find()) {
                String idStr = matcher.group(1);
                Long id = Long.parseLong(idStr);
                System.out.println("[DEBUG] ID extraído: PAG" + id);
                return id;
            }

            System.out.println("[WARN] Nenhum ID no padrão PAGxxxxx encontrado");
            return null;

        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

}
