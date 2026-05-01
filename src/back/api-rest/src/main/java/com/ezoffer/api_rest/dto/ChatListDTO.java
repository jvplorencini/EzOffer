// ChatListDTO.java
package com.ezoffer.api_rest.dto;

import java.time.LocalDateTime;

public record ChatListDTO(
    Long id,
    String produtoNome,
    String produtoImagemUrl, // opcional, se tiver imagem
    Long outroUsuarioId,
    String outroUsuarioNome,
    String ultimaMensagem,
    LocalDateTime dataUltimaMensagem,
    LocalDateTime dataCriacao
) {}