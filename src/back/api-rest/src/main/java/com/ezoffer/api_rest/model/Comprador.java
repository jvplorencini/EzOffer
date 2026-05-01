package com.ezoffer.api_rest.model;

import java.util.List;

import com.ezoffer.api_rest.dto.CompradorDTO;
import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToMany;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Comprador extends Usuario{
    private String chavePix;

    @MapsId
    @JoinColumn(name = "comprador_id")
    @JsonBackReference
    @OneToMany
    private List<Produto> produtos;

    public void addProduto(Produto produto){
        produtos.add(produto);
    }

    public void incorporarDTO(CompradorDTO comprador){
        super.incorporarDTObase(comprador.usuario());
        this.chavePix = comprador.chavePix();
    }

    public CompradorDTO criarDTO(){
        return new CompradorDTO(super.criarDTObase(), chavePix);
    }
}
