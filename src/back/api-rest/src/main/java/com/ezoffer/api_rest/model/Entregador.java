package com.ezoffer.api_rest.model;

import com.ezoffer.api_rest.dto.EntregadorDTO;
import com.ezoffer.api_rest.model.enums.ETipoVeiculo;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Entregador extends Usuario {
    private String cnh;
    private String placa;
    private ETipoVeiculo tipoVeiculo;

    public void incorporarDTO(EntregadorDTO entregador){
        super.incorporarDTObase(entregador.usuario());
        this.cnh = entregador.cnh();
        this.placa = entregador.placa();
        this.tipoVeiculo = entregador.tipoVeiculo();
    }

    public EntregadorDTO criarDTO(){
        return new EntregadorDTO(super.criarDTObase(), cnh, placa, tipoVeiculo);
    }
}
