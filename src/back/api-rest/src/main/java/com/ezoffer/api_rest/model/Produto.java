package com.ezoffer.api_rest.model;

import com.ezoffer.api_rest.dto.ProdutoDTO;
import com.ezoffer.api_rest.model.enums.ECategoria;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private Double preco;
    private Boolean estahAtivo;
    private ECategoria categoria;
    private String descricao;
    private Double peso;
    private Double altura;
    private Double largura;
    private Double espessura;

    @ManyToOne
    private Comprador comprador;

    public void incorporarDTO(ProdutoDTO dto){
        this.nome = dto.nome();
        this.preco = dto.preco();
        this.estahAtivo = dto.estahAtivo();
        this.categoria = dto.categoria();
        this.descricao = dto.descricao();
        this.peso = dto.peso();
        this.altura = dto.altura();
        this.largura = dto.largura();
        this.espessura = dto.espessura();
    }

    public ProdutoDTO criarDTO() {
        return ProdutoDTO.fromEntity(this);
    }
}
