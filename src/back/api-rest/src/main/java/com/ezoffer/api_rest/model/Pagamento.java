package com.ezoffer.api_rest.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Representa um pagamento realizado via Pix no sistema EzOffer.
 * Cada pagamento está associado a um pedido (futuramente via relacionamento 1:1).
 */
@Getter
@Setter
@NoArgsConstructor
@Entity
public class Pagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double precoFinal;
    private String chavePix;

    @OneToOne
    @JoinColumn(name = "idPedido")
    private Pedido pedido;


    // Construtor principal
    public Pagamento(Double precoFinal, String chavePix) {
        this.precoFinal = precoFinal;
        this.chavePix = chavePix;
    }

    /**
     * Gera um payload Pix no formato EMVco, usando a chavePix e o valor do pagamento.
     * Este texto pode ser convertido em QR Code para o cliente realizar o pagamento.
     */
    public String gerarPayloadPix() {
        // monta nome do recebedor e cidade a partir do pedido/vendedor quando disponíveis
        String nomeRecebedor = "EzOffer";
        String cidade = "SAO PAULO";
        if (this.pedido != null && this.pedido.getVendedor() != null) {
            if (this.pedido.getVendedor().getNomeCompleto() != null && !this.pedido.getVendedor().getNomeCompleto().isBlank()) {
                nomeRecebedor = this.pedido.getVendedor().getNomeCompleto();
            }
            if (this.pedido.getVendedor().getEndereco() != null && this.pedido.getVendedor().getEndereco().getCidade() != null && !this.pedido.getVendedor().getEndereco().getCidade().isBlank()) {
                cidade = this.pedido.getVendedor().getEndereco().getCidade();
            }
        }

        double valor = this.precoFinal != null ? this.precoFinal : 0.0;
        String txId = "PAG" + (this.id != null ? this.id : 0);

        // usa a nova assinatura do PixPayloadGenerator: (chavePix, nomeRecebedor, cidade, valor, txId)
        return PixPayloadGenerator.gerarPayloadPix(this.chavePix, nomeRecebedor, cidade, valor, txId);
    }

    public void confirmarPagamento() {
        if (pedido != null) {
            pedido.marcarComoPago();
        }
    }

    /**
     * Retorna uma string de resumo do pagamento (útil para logs e depuração).
     */
    @Override
    public String toString() {
        return String.format(
            "Pagamento{id=%d, precoFinal=%.2f, chavePix='%s'}",
            id, precoFinal, chavePix
        );
    }
}
