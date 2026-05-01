// MetricasResponse.java
package com.ezoffer.api_rest.dto;

import java.util.List;

public record MetricasResponse(
    List<CidadeMetrica> clientesPorCidade,
    List<VeiculoMetrica> entregadoresPorVeiculo,
    List<CategoriaMetrica> vendasPorCategoria,
    Double ticketMedioEntrega,
    Double mediaEntregasPorEntregador,
    Long totalClientes,
    Long totalEntregadores,
    Long totalVendas,
    Long totalEntregas
) {
    public record CidadeMetrica(String cidade, Long quantidade, Double percentual) {}
    public record VeiculoMetrica(String tipoVeiculo, Long quantidade, Double percentual) {}
    public record CategoriaMetrica(String categoria, Long quantidade, Double percentual) {}
}