package com.ezoffer.api_rest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ezoffer.api_rest.model.Entregador;

public interface EntregadorRepository extends JpaRepository<Entregador, Long>{
    boolean existsByCpf(String cpf);
    boolean existsByEmail(String email);
    boolean existsByTelefone(String telefone);
}
