package com.ezoffer.api_rest.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.ezoffer.api_rest.model.Entregador;
import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.enums.ECategoria;
import com.ezoffer.api_rest.model.enums.EStatusPedido;
import com.ezoffer.api_rest.repository.EntregadorRepository;
import com.ezoffer.api_rest.repository.EntregasRepository;

@Service
public class EntregasService {

    @Autowired
    private EntregasRepository pedidoRepository;

    @Autowired
    private EntregadorRepository entregadorRepository;

    public Page<Pedido> buscarPedidos(String search, ECategoria categoria, Long usuarioId, EStatusPedido status, Pageable pageable) {
        if (status != null && status == EStatusPedido.PAGO) {
            // Usa o método específico para pedidos pagos
            return pedidoRepository.findPedidosPagosWithFilters(search, categoria, usuarioId, pageable);
        }
        
        // Para outros status ou sem status, usa o método geral
        return pedidoRepository.findByFiltersWithStatus(search, categoria, usuarioId, status, pageable);
    }

    public Page<Pedido> buscarPedidosPagos(String search, ECategoria categoria, Long usuarioId, Pageable pageable) {
        return pedidoRepository.findPedidosPagosWithFilters(search, categoria, usuarioId, pageable);
    }

    // Método mais simples sem filtros
    public Page<Pedido> buscarApenasPedidosPagos(Pageable pageable) {
        return pedidoRepository.findByStatus(EStatusPedido.PAGO, pageable);
    }

    public Page<Pedido> buscarPedidosEscolhidos(Long entregadorId, Pageable pageable) {
        return pedidoRepository.findByEntregadorId(entregadorId, pageable);
    }

    public Pedido escolherPedido(Long idPedido, Long idEntregador){
        Pedido pedido = pedidoRepository.findById(idPedido).get();
        Entregador entregador = entregadorRepository.findById(idEntregador).get();
        pedido.setEntregador(entregador);
        pedido.setCodEntregador(Integer.parseInt(entregador.getTelefone().substring(entregador.getTelefone().length() - 4)));
        return pedidoRepository.save(pedido);
    }
}