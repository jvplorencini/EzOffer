package com.ezoffer.api_rest.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.enums.EStatusPedido;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    Optional<Pedido> findById(Long id); 
    Page<Pedido> findByCompradorId(Long compradorId, Pageable pageable);
    Page<Pedido> findByVendedorId(Long vendedorId, Pageable pageable);
    // ADICIONAR ESTES MÉTODOS:

// Buscar pedidos em trânsito para um entregador específico
@Query("SELECT p FROM Pedido p WHERE p.entregador.id = :entregadorId AND p.status = 'TRANSITANDO'")
Page<Pedido> findPedidosEmTransitoPorEntregador(@Param("entregadorId") Long entregadorId, Pageable pageable);

// Buscar pedidos em trânsito para um comprador específico
@Query("SELECT p FROM Pedido p WHERE p.comprador.id = :compradorId AND p.status = 'TRANSITANDO'")
Page<Pedido> findPedidosEmTransitoPorComprador(@Param("compradorId") Long compradorId, Pageable pageable);
// Se não tiver, precisa desses métodos nos repositories:

// NO PedidoRepository.java - ADICIONAR:
List<Pedido> findByStatus(EStatusPedido status);

// NO CompradorRepository.java e EntregadorRepository.java
// Já devem ter findAll()
}
