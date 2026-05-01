package com.ezoffer.api_rest.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.enums.ECategoria;
import com.ezoffer.api_rest.model.enums.EStatusPedido;

@Repository
public interface EntregasRepository extends JpaRepository<Pedido, Long> {

    // Busca por status específico
    Page<Pedido> findByStatus(EStatusPedido status, Pageable pageable);

    // Busca com filtros sem status - VERSÃO CORRIGIDA
    @Query("SELECT p FROM Pedido p WHERE " +
           "(:search IS NULL OR " +
           " p.produto.nome LIKE %:search% OR " +
           " p.produto.descricao LIKE %:search%) AND " +
           "(:categoria IS NULL OR p.produto.categoria = :categoria) AND " +
           "(:usuarioId IS NULL OR p.comprador.id = :usuarioId OR p.vendedor.id = :usuarioId)")
    Page<Pedido> findByFilters(@Param("search") String search,
                              @Param("categoria") ECategoria categoria,
                              @Param("usuarioId") Long usuarioId,
                              Pageable pageable);

    // Busca com filtros incluindo status - VERSÃO CORRIGIDA
    @Query("SELECT p FROM Pedido p WHERE " +
           "(:search IS NULL OR " +
           " p.produto.nome LIKE %:search% OR " +
           " p.produto.descricao LIKE %:search%) AND " +
           "(:categoria IS NULL OR p.produto.categoria = :categoria) AND " +
           "(:usuarioId IS NULL OR p.comprador.id = :usuarioId OR p.vendedor.id = :usuarioId) AND " +
           "(:status IS NULL OR p.status = :status)")
    Page<Pedido> findByFiltersWithStatus(@Param("search") String search,
                                        @Param("categoria") ECategoria categoria,
                                        @Param("usuarioId") Long usuarioId,
                                        @Param("status") EStatusPedido status,
                                        Pageable pageable);

    // Método específico para pedidos pagos - MAIS SIMPLES
    @Query("SELECT p FROM Pedido p WHERE p.status = 'PAGO'")
    Page<Pedido> findAllPedidosPagos(Pageable pageable);

    // Método específico para pedidos pagos com filtros
    @Query("SELECT p FROM Pedido p WHERE p.status = 'PAGO' AND p.entregador IS NULL AND " +
           "(:search IS NULL OR " +
           " p.produto.nome LIKE %:search% OR " +
           " p.produto.descricao LIKE %:search%) AND " +
           "(:categoria IS NULL OR p.produto.categoria = :categoria) AND " +
           "(:usuarioId IS NULL OR p.comprador.id = :usuarioId OR p.vendedor.id = :usuarioId)")
    Page<Pedido> findPedidosPagosWithFilters(@Param("search") String search,
                                            @Param("categoria") ECategoria categoria,
                                            @Param("usuarioId") Long usuarioId,
                                            Pageable pageable);

    Page<Pedido> findByEntregadorId(Long entregadorId, Pageable pageable);
}