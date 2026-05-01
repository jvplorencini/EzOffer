package com.ezoffer.api_rest.dto;

import com.ezoffer.api_rest.model.enums.ETipoVeiculo;

public record EntregadorDTO(
    UsuarioDTO usuario,
    String cnh,
    String placa,
    ETipoVeiculo tipoVeiculo
){}
