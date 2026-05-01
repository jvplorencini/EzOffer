// PedidoResponseDTO.java
package com.ezoffer.api_rest.dto;

import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.enums.EStatusPedido;

public record PedidoResponseDTO(
    Long id,
    String produtoNome,
    Double valorTotal,
    Double valorAcordado,
    Double frete,
    Double distancia,
    EStatusPedido status,
    String statusTexto,
    String nomeVendedor,
    String nomeComprador,
    String tipoUsuario,
    Integer codComprador,      // ⬅️ ADICIONAR
    Integer codEntregador      // ⬅️ ADICIONAR
) {
    public static PedidoResponseDTO fromPedido(Pedido pedido, Long usuarioId) {
        // Determinar se o usuário é comprador ou vendedor
        String tipoUsuario = pedido.getComprador().getId().equals(usuarioId) 
            ? "COMPRADOR" 
            : "VENDEDOR";
        
        // Texto do status
        // No método fromPedido() do PedidoResponseDTO.java:
        String statusTexto = switch (pedido.getStatus()) {
            case PENDENTE -> "Aguardando pagamento";
            case PAGO -> "Pagamento confirmado";
            case TRANSITANDO -> "Em trânsito";
            case CONCLUIDO -> "Concluído";
            default -> "Desconhecido";
        };
        
        return new PedidoResponseDTO(
            pedido.getId(),
            pedido.getProduto() != null ? pedido.getProduto().getNome() : "Produto",
            pedido.calcularValorTotal(),
            pedido.getValorAcordado(),
            pedido.getFrete(),
            pedido.getDistancia(),
            pedido.getStatus(),
            statusTexto,
            pedido.getVendedor() != null ? pedido.getVendedor().getNomeCompleto() : "Vendedor",
            pedido.getComprador() != null ? pedido.getComprador().getNomeCompleto() : "Comprador",
            tipoUsuario,
            pedido.getCodComprador(),    // ⬅️ ADICIONAR
            pedido.getCodEntregador()    // ⬅️ ADICIONAR
        );
    }
}