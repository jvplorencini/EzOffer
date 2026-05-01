package com.ezoffer.api_rest.dto;

public record MensagemDTO(
    String conteudo,
    Double oferta,
    Long chatId,
    Long remetenteId
) {}