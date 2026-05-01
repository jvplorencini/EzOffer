package com.ezoffer.api_rest.dto;

import java.time.LocalDateTime;

public record MensagemResponseDTO(
    Long id,
    String conteudo,
    Double oferta,
    String nomeRemetente,
    LocalDateTime dataEnvio,
    Boolean ehOferta,
    Long remetenteId
) {}