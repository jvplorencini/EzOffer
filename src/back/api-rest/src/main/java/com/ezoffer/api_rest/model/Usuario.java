package com.ezoffer.api_rest.model;

import com.ezoffer.api_rest.dto.UsuarioDTO;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.persistence.OneToOne;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Entity
@NoArgsConstructor
@Inheritance(strategy = InheritanceType.JOINED)
public abstract class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    protected String nomeCompleto;
    
    @Column(unique = true)
    protected String cpf;

    @Column(unique = true)
    protected String telefone;

    @Column(unique = true)
    protected String email;

    protected String senha;

    @OneToOne(mappedBy = "usuario", cascade = CascadeType.ALL)
    protected Endereco endereco;

    protected void incorporarDTObase(UsuarioDTO usuario){
        this.nomeCompleto = usuario.nomeCompleto();
        this.cpf = usuario.cpf();
        this.telefone = usuario.telefone();
        this.email = usuario.email();
        this.endereco = usuario.endereco();
    }

    protected UsuarioDTO criarDTObase(){
        return new UsuarioDTO(nomeCompleto, cpf, telefone, email, endereco);
    }
}
