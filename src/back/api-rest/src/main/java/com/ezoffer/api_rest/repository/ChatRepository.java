package com.ezoffer.api_rest.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ezoffer.api_rest.model.Chat;

public interface ChatRepository extends JpaRepository<Chat, Long> {
    
    @Query("SELECT c FROM Chat c WHERE c.comprador.id = :compradorId AND c.vendedor.id = :vendedorId AND c.produto.id = :produtoId AND c.ativo = true")
    Chat findByCompradorIdAndVendedorIdAndProdutoIdAndAtivoTrue(
            @Param("compradorId") Long compradorId,
            @Param("vendedorId") Long vendedorId,
            @Param("produtoId") Long produtoId);
    
    // Buscar todos chats ativos de um usuário (como comprador ou vendedor)
    @Query("SELECT c FROM Chat c WHERE (c.comprador.id = :usuarioId OR c.vendedor.id = :usuarioId) AND c.ativo = true ORDER BY c.dataCriacao DESC")
    List<Chat> findChatsAtivosByUsuarioId(@Param("usuarioId") Long usuarioId);
    
    // Buscar chat por ID verificando se está ativo
    @Query("SELECT c FROM Chat c WHERE c.id = :chatId AND c.ativo = true")
    Chat findByIdAndAtivoTrue(@Param("chatId") Long chatId);

    // NO ChatRepository.java - ADICIONAR:
    @Query("SELECT c FROM Chat c WHERE c.produto.id = :produtoId AND c.ativo = true")
    List<Chat> findByProdutoId(@Param("produtoId") Long produtoId);
}