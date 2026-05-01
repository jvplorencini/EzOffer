package com.ezoffer.api_rest.model;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Endereco {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String cep;
    private String bairro;
    private String rua;
    private String estado;
    private String cidade;
    private String numero;
    private String complemento;
    private Double[] coordenada = new Double[2];

    @OneToOne
    @MapsId
    @JoinColumn(name = "usuario_id")
    @JsonBackReference
    private Usuario usuario;

    public String mapBoxString(){
        return String.format("%s, %s, %s, %s", rua, cep, cidade, estado);
    }
}
