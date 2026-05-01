package com.ezoffer.api_rest.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.enums.ECategoria;
import com.ezoffer.api_rest.model.enums.EStatusPedido;
import com.ezoffer.api_rest.service.EntregasService;

@RestController
@RequestMapping("/api/entregas")
public class EntregasController {

    @Autowired
    private EntregasService entregasService;

    @GetMapping
    public Page<Pedido> listarPedidos(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String categoria,
            @RequestParam(required = false) Long usuarioId,
            @RequestParam(required = false) EStatusPedido status,
            Pageable pageable) {
        
        ECategoria categoriaEnum = null;
        if (categoria != null) {
            try {
                categoriaEnum = ECategoria.valueOf(categoria.toUpperCase());
            } catch (IllegalArgumentException e) {
                // Mantém como null se a categoria for inválida
            }
        }
        
        return entregasService.buscarPedidos(search, categoriaEnum, usuarioId, status, pageable);
    }

    @GetMapping("/pagos")
    public Page<Pedido> listarPedidosPagos(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String categoria,
            @RequestParam(required = false) Long usuarioId,
            Pageable pageable) {
        
        ECategoria categoriaEnum = null;
        if (categoria != null) {
            try {
                categoriaEnum = ECategoria.valueOf(categoria.toUpperCase());
            } catch (IllegalArgumentException e) {
                // Mantém como null se a categoria for inválida
            }
        }
        
        return entregasService.buscarPedidosPagos(search, categoriaEnum, usuarioId, pageable);
    }

    // Endpoint mais simples apenas para pedidos pagos
    @GetMapping("/pagos/simples")
    public Page<Pedido> listarTodosPedidosPagos(Pageable pageable) {
        return entregasService.buscarApenasPedidosPagos(pageable);
    }

    @GetMapping("/escolhidos")
    public Page<Pedido> listarPedidosEscolhidos(
            @RequestParam Long entregadorId,
            Pageable pageable) {
        
        return entregasService.buscarPedidosEscolhidos(entregadorId, pageable);
    }

    @PostMapping("/escolher")
    public ResponseEntity<?> escolherPedido(
        @RequestParam Long idPedido,
        @RequestParam Long idEntregador) {
        
        Pedido pedido = entregasService.escolherPedido(idPedido, idEntregador);

        return ResponseEntity.ok(pedido);
    }


}