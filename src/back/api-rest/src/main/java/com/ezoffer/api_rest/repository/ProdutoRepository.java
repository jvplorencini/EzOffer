package com.ezoffer.api_rest.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.ezoffer.api_rest.model.Produto;
import com.ezoffer.api_rest.model.enums.ECategoria;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    
    // Métodos básicos
    Page<Produto> findByCompradorId(Long compradorId, Pageable pageable);
    Page<Produto> findByCompradorIdNot(Long compradorId, Pageable pageable);
    
    // Métodos SEM filtro de usuário (para quando não está logado)
    Page<Produto> findByNomeContainingIgnoreCaseAndCategoriaAndEstahAtivoTrue(String nome, ECategoria categoria, Pageable pageable);
    Page<Produto> findByNomeContainingIgnoreCaseAndEstahAtivoTrue(String nome, Pageable pageable);
    Page<Produto> findByCategoriaAndEstahAtivoTrue(ECategoria categoria, Pageable pageable);
    Page<Produto> findByEstahAtivoTrue(Pageable pageable);
    
    // Métodos COM filtro de usuário (exclui produtos do usuário logado)
    Page<Produto> findByNomeContainingIgnoreCaseAndCategoriaAndEstahAtivoTrueAndCompradorIdNot(
        String nome, ECategoria categoria, Long compradorId, Pageable pageable);
    
    Page<Produto> findByNomeContainingIgnoreCaseAndEstahAtivoTrueAndCompradorIdNot(
        String nome, Long compradorId, Pageable pageable);
    
    Page<Produto> findByCategoriaAndEstahAtivoTrueAndCompradorIdNot(
        ECategoria categoria, Long compradorId, Pageable pageable);
    
    Page<Produto> findByEstahAtivoTrueAndCompradorIdNot(Long compradorId, Pageable pageable);
}