package com.ezoffer.api_rest.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PagamentoDTO {
    private Long idPedido;
    private String nomeProduto;
    private String nomeVendedor;
    private Double valorFinal;
    private String chavePixVendedor;
    private Double frete;

    public PagamentoDTO(Long idPedido, String nomeProduto, String nomeVendedor, Double valorFinal, String chavePixVendedor, Double frete) {
        this.idPedido = idPedido;
        this.nomeProduto = nomeProduto;
        this.nomeVendedor = nomeVendedor;
        this.valorFinal = valorFinal;
        this.chavePixVendedor = chavePixVendedor;
        this.frete = frete;
    }
}
