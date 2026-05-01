package com.ezoffer.api_rest.controller;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.PedidoResponseDTO;
import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.service.PedidoService;


@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "*")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    @Autowired
    private com.ezoffer.api_rest.repository.PedidoRepository pedidoRepository;

    // DTO simples só para criar o pedido
    public static class PedidoRequest {
        public Long idComprador;
        public Long idVendedor;
        public Long idProduto;
        public Double valorAcordado;
    }

    @PostMapping
    public ResponseEntity<?> criarPedido(@RequestBody PedidoRequest request) {
        try {
            Pedido pedido = pedidoService.criarPedido(
                    request.idComprador,
                    request.idVendedor,
                    request.idProduto,
                    request.valorAcordado
            );
            return ResponseEntity.ok(pedido);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Collections.singletonMap("error",
                            e.getMessage() != null ? e.getMessage() : "Erro ao criar pedido"));
        }
    }

     // GET /api/pedidos/{id} - retorna pedido ou 404
    @GetMapping("/{id}")
    public ResponseEntity<?> obterPedidoPorId(@PathVariable Long id) {
        Optional<com.ezoffer.api_rest.model.Pedido> opt = pedidoRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Collections.singletonMap("error", "Pedido não encontrado: " + id));
        }
        return ResponseEntity.ok(opt.get());
    }

    @GetMapping("/codigos")
    public Page<Pedido> listarCodigos(
            @RequestParam Long compradorId,
            Pageable pageable) {
        
        return pedidoService.buscarCodigos(compradorId, pageable);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> DeletarPedido(@PathVariable Long id){
        return pedidoService.Deletar(id);
    }
    // NO PedidoController.java - ADICIONAR APENAS ESTE ENDPOINT:

/**
 * GET /api/pedidos/usuario/{usuarioId}
 * Retorna todos os pedidos do usuário (como comprador e vendedor)
 * 
 * @param usuarioId ID do usuário
 * @param status Filtro opcional: "PENDENTE", "PAGO" ou omitir para todos
 * @return Lista de pedidos com informações completas
 */
    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<?> listarPedidosDoUsuario(
            @PathVariable Long usuarioId,
            @RequestParam(required = false) String status) {
        
        try {
            List<PedidoResponseDTO> pedidos = pedidoService.listarPedidosDoUsuario(usuarioId, status);
            return ResponseEntity.ok(pedidos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Collections.singletonMap("error", e.getMessage()));
        }
    }

    // NO PedidoController.java - ADICIONAR ESTE ENDPOINT:

    @PutMapping("/{pedidoId}/transito")
    public ResponseEntity<?> marcarComoEmTransito(@PathVariable Long pedidoId) {
        try {
            pedidoService.marcarComoEmTransito(pedidoId);
            return ResponseEntity.ok("Pedido marcado como em trânsito");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Collections.singletonMap("error", e.getMessage()));
        }
    }

    // NO PedidoController.java - ADICIONAR ESTE ENDPOINT:

@PutMapping("/{pedidoId}/concluir")
public ResponseEntity<?> marcarComoConcluido(@PathVariable Long pedidoId) {
    try {
        pedidoService.marcarComoConcluido(pedidoId);
        return ResponseEntity.ok("Pedido marcado como concluído");
    } catch (Exception e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Collections.singletonMap("error", e.getMessage()));
    }
}

// ADICIONAR ESTES ENDPOINTS:

// Para entregadores verem suas entregas em trânsito
@GetMapping("/entregador/{entregadorId}/em-transito")
public Page<Pedido> listarPedidosEmTransitoEntregador(
        @PathVariable Long entregadorId,
        Pageable pageable) {
    return pedidoService.buscarPedidosEmTransitoEntregador(entregadorId, pageable);
}

// Para compradores verem suas compras em trânsito
@GetMapping("/comprador/{compradorId}/em-transito")
public Page<Pedido> listarPedidosEmTransitoComprador(
        @PathVariable Long compradorId,
        Pageable pageable) {
    return pedidoService.buscarPedidosEmTransitoComprador(compradorId, pageable);
}
}
   