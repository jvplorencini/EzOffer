package com.ezoffer.api_rest.model;

import com.ezoffer.api_rest.dto.PagamentoDTO;
import com.ezoffer.api_rest.model.enums.EStatusPedido;
import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private EStatusPedido status = EStatusPedido.PENDENTE;

    private Double distancia;

    private Double frete;
    private Double valorAcordado;

    // Comprador (quem compra)
    @ManyToOne
    @JoinColumn(name = "comprador_id")
    @JsonBackReference
    private Comprador comprador;

    // Vendedor (também é um comprador, mas está vendendo)
    @ManyToOne
    @JoinColumn(name = "vendedor_id")
    private Comprador vendedor;

    @ManyToOne
    @JoinColumn(name = "entregador_id")
    private Entregador entregador;

    @ManyToOne
    @JoinColumn(name = "produto_id")
    private Produto produto;

    private int codEntregador;

    private int codComprador;

    public Pedido(Double distancia, Double frete, Double valorAcordado, Comprador comprador, Comprador vendedor, Produto produto) {
        this.distancia = distancia;
        this.frete = frete;
        this.status = EStatusPedido.PENDENTE;
        this.valorAcordado = valorAcordado;
        this.comprador = comprador;
        this.vendedor = vendedor;
        this.produto = produto;
    }

    public Double calcularValorTotal() {
        return this.valorAcordado + this.frete;
    }

    public void marcarComoPago() {
        this.status = EStatusPedido.PAGO;
    }

    public PagamentoDTO criarDTO(String nomeProduto, String nomeVendedor, String chavePixVendedor) {
        return new PagamentoDTO(
                this.id,
                nomeProduto,
                nomeVendedor,
                this.calcularValorTotal(),
                chavePixVendedor,
                this.frete
        );
    }

    public void calcularDistancia() {
        Double[] coordenada1 = comprador.getEndereco().getCoordenada();
        Double[] coordenada2 = vendedor.getEndereco().getCoordenada();
        
        double lat1 = coordenada1[0];
        double lon1 = coordenada1[1];
        double lat2 = coordenada2[0];
        double lon2 = coordenada2[1];
        
        this.distancia = calcularDistanciaHaversine(lat1, lon1, lat2, lon2) * 2;
        this.frete = 5d;

        this.codComprador = Integer.parseInt(comprador.getTelefone().substring(comprador.getTelefone().length() - 4));

    }

    private double calcularDistanciaHaversine(double lat1, double lon1, double lat2, double lon2) {
        final double RAIO_TERRA = 6371.0;
        
        double lat1Rad = Math.toRadians(lat1);
        double lon1Rad = Math.toRadians(lon1);
        double lat2Rad = Math.toRadians(lat2);
        double lon2Rad = Math.toRadians(lon2);
        
        double dLat = lat2Rad - lat1Rad;
        double dLon = lon2Rad - lon1Rad;
        
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(lat1Rad) * Math.cos(lat2Rad) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
        
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        
        return RAIO_TERRA * c;
    }
}
