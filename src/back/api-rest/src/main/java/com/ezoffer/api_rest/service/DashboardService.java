// DashboardService.java
package com.ezoffer.api_rest.service;

import com.ezoffer.api_rest.dto.MetricasResponse;
import com.ezoffer.api_rest.model.*;
import com.ezoffer.api_rest.model.enums.ECategoria;
import com.ezoffer.api_rest.model.enums.EStatusPedido;
import com.ezoffer.api_rest.model.enums.ETipoVeiculo;
import com.ezoffer.api_rest.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    @Autowired
    private CompradorRepository compradorRepository;
    
    @Autowired
    private EntregadorRepository entregadorRepository;
    
    @Autowired
    private PedidoRepository pedidoRepository;
    
    @Autowired
    private ProdutoRepository produtoRepository;

    public MetricasResponse calcularMetricas(String periodo) {
        // 1. Clientes por cidade
        List<Comprador> todosClientes = compradorRepository.findAll();
        List<MetricasResponse.CidadeMetrica> clientesPorCidade = calcularClientesPorCidade(todosClientes);
        
        // 2. Entregadores por veículo
        List<Entregador> todosEntregadores = entregadorRepository.findAll();
        List<MetricasResponse.VeiculoMetrica> entregadoresPorVeiculo = calcularEntregadoresPorVeiculo(todosEntregadores);
        
        // 3. Vendas por categoria (pedidos CONCLUIDOS)
        List<Pedido> pedidosConcluidos = pedidoRepository.findByStatus(EStatusPedido.CONCLUIDO);
        List<MetricasResponse.CategoriaMetrica> vendasPorCategoria = calcularVendasPorCategoria(pedidosConcluidos);
        
        // 4. Ticket médio por entrega
        Double ticketMedioEntrega = calcularTicketMedio(pedidosConcluidos);
        
        // 5. Média de entregas por entregador
        Double mediaEntregasPorEntregador = calcularMediaEntregasPorEntregador(pedidosConcluidos, todosEntregadores.size());
        
        return new MetricasResponse(
            clientesPorCidade,
            entregadoresPorVeiculo,
            vendasPorCategoria,
            ticketMedioEntrega,
            mediaEntregasPorEntregador,
            (long) todosClientes.size(),
            (long) todosEntregadores.size(),
            (long) pedidosConcluidos.size(),
            (long) pedidosConcluidos.size() // totalEntregas = totalVendas neste caso
        );
    }

    private List<MetricasResponse.CidadeMetrica> calcularClientesPorCidade(List<Comprador> clientes) {
        Map<String, Long> contagem = new HashMap<>();
        
        for (Comprador cliente : clientes) {
            String cidade = "Não informada";
            if (cliente.getEndereco() != null && cliente.getEndereco().getCidade() != null) {
                cidade = cliente.getEndereco().getCidade();
            }
            contagem.put(cidade, contagem.getOrDefault(cidade, 0L) + 1);
        }
        
        long total = clientes.size();
        return contagem.entrySet().stream()
            .map(entry -> new MetricasResponse.CidadeMetrica(
                entry.getKey(),
                entry.getValue(),
                total > 0 ? (entry.getValue() * 100.0 / total) : 0.0
            ))
            .sorted((a, b) -> b.quantidade().compareTo(a.quantidade()))
            .collect(Collectors.toList());
    }

    private List<MetricasResponse.VeiculoMetrica> calcularEntregadoresPorVeiculo(List<Entregador> entregadores) {
        Map<ETipoVeiculo, Long> contagem = new HashMap<>();
        
        for (Entregador entregador : entregadores) {
            ETipoVeiculo tipo = entregador.getTipoVeiculo() != null ? 
                entregador.getTipoVeiculo() : ETipoVeiculo.BICICLETA;
            contagem.put(tipo, contagem.getOrDefault(tipo, 0L) + 1);
        }
        
        long total = entregadores.size();
        return contagem.entrySet().stream()
            .map(entry -> new MetricasResponse.VeiculoMetrica(
                entry.getKey().toString(),
                entry.getValue(),
                total > 0 ? (entry.getValue() * 100.0 / total) : 0.0
            ))
            .sorted((a, b) -> b.quantidade().compareTo(a.quantidade()))
            .collect(Collectors.toList());
    }

    private List<MetricasResponse.CategoriaMetrica> calcularVendasPorCategoria(List<Pedido> pedidos) {
        Map<ECategoria, Long> contagem = new HashMap<>();
        
        for (Pedido pedido : pedidos) {
            if (pedido.getProduto() != null && pedido.getProduto().getCategoria() != null) {
                ECategoria categoria = pedido.getProduto().getCategoria();
                contagem.put(categoria, contagem.getOrDefault(categoria, 0L) + 1);
            }
        }
        
        long total = pedidos.size();
        return contagem.entrySet().stream()
            .map(entry -> new MetricasResponse.CategoriaMetrica(
                entry.getKey().toString(),
                entry.getValue(),
                total > 0 ? (entry.getValue() * 100.0 / total) : 0.0
            ))
            .sorted((a, b) -> b.quantidade().compareTo(a.quantidade()))
            .collect(Collectors.toList());
    }

    private Double calcularTicketMedio(List<Pedido> pedidos) {
        if (pedidos.isEmpty()) return 0.0;
        
        double somaFretes = pedidos.stream()
            .mapToDouble(p -> p.getFrete() != null ? p.getFrete() : 0.0)
            .sum();
        
        return somaFretes / pedidos.size();
    }

    private Double calcularMediaEntregasPorEntregador(List<Pedido> pedidos, int totalEntregadores) {
        if (totalEntregadores == 0) return 0.0;
        return (double) pedidos.size() / totalEntregadores;
    }
}