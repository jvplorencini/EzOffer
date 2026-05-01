package com.ezoffer.api_rest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ezoffer.api_rest.model.Comprador;

public interface CompradorRepository extends JpaRepository<Comprador, Long>{
    boolean existsByCpf(String cpf);
    boolean existsByEmail(String email);
    boolean existsByTelefone(String telefone);
}
