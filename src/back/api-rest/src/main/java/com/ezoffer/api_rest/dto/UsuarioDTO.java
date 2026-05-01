package com.ezoffer.api_rest.dto;

import com.ezoffer.api_rest.model.Endereco;

public record UsuarioDTO(    
    String nomeCompleto,
    String cpf,
    String telefone,
    String email,
    Endereco endereco
){}
