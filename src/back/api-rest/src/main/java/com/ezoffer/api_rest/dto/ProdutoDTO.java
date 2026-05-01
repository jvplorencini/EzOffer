package com.ezoffer.api_rest.dto;

import com.ezoffer.api_rest.model.Produto;
import com.ezoffer.api_rest.model.enums.ECategoria;

public record ProdutoDTO(
    Long id,
    String nome,
    Double preco,
    Boolean estahAtivo,
    ECategoria categoria,
    String descricao,
    Double peso,
    Double altura,
    Double largura,
    Double espessura,
    Long id_comprador
) {
    public static ProdutoDTO fromEntity(Produto produto) {
        return new ProdutoDTO(
            produto.getId(),
            produto.getNome(),
            produto.getPreco(),
            produto.getEstahAtivo(),
            produto.getCategoria(),
            produto.getDescricao(),
            produto.getPeso(),
            produto.getAltura(),
            produto.getLargura(),
            produto.getEspessura(),
            produto.getComprador() != null ? produto.getComprador().getId() : null
        );
    }

    public Produto toEntity() {
        Produto produto = new Produto();
        produto.setNome(this.nome);
        produto.setPreco(this.preco);
        produto.setEstahAtivo(this.estahAtivo);
        produto.setCategoria(this.categoria);
        produto.setDescricao(this.descricao);
        produto.setPeso(this.peso);
        produto.setAltura(this.altura);
        produto.setLargura(this.largura);
        produto.setEspessura(this.espessura);
        return produto;
    }
}