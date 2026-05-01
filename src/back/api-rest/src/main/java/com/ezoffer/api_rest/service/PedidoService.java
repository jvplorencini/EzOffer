package com.ezoffer.api_rest.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ezoffer.api_rest.dto.PedidoResponseDTO;
import com.ezoffer.api_rest.model.Chat;
import com.ezoffer.api_rest.model.Comprador;
import com.ezoffer.api_rest.model.Pedido;
import com.ezoffer.api_rest.model.Produto;
import com.ezoffer.api_rest.model.enums.EStatusPedido;
import com.ezoffer.api_rest.repository.ChatRepository;
import com.ezoffer.api_rest.repository.CompradorRepository;
import com.ezoffer.api_rest.repository.PedidoRepository;
import com.ezoffer.api_rest.repository.ProdutoRepository;

import jakarta.persistence.EntityNotFoundException;
@Service
public class PedidoService {

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private CompradorRepository compradorRepository;

    @Autowired
    private ProdutoRepository produtoRepository;
    
    @Autowired
    private ChatRepository chatRepository;

    public Pedido criarPedido(Long compradorId, Long vendedorId, Long produtoId, Double valorAcordado) {
        Comprador comprador = compradorRepository.findById(compradorId)
                .orElseThrow(() -> new RuntimeException("Comprador não encontrado"));
        Comprador vendedor = compradorRepository.findById(vendedorId)
                .orElseThrow(() -> new RuntimeException("Vendedor não encontrado"));
        Produto produto = produtoRepository.findById(produtoId)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));

        Pedido pedido = new Pedido(
                null, // distância (pode ser calculada depois)
                null, // frete
                valorAcordado,
                comprador,
                vendedor,
                produto
        );

        pedido.calcularDistancia();

        return pedidoRepository.save(pedido);
    }

    public Page<Pedido> buscarCodigos(Long usuarioId, Pageable pageable) {
        // Busca pedidos onde o usuário é o COMPRADOR
        Page<Pedido> comoComprador = pedidoRepository.findByCompradorId(usuarioId, pageable);
        
        // Busca pedidos onde o usuário é o VENDEDOR  
        Page<Pedido> comoVendedor = pedidoRepository.findByVendedorId(usuarioId, pageable);
        
        // Combina as duas listas
        List<Pedido> todosPedidos = new ArrayList<>();
        todosPedidos.addAll(comoComprador.getContent());
        todosPedidos.addAll(comoVendedor.getContent());
        
        // Retorna como Page
        return new PageImpl<>(
                todosPedidos, 
                pageable, 
                comoComprador.getTotalElements() + comoVendedor.getTotalElements()
        );
    }

    public ResponseEntity<?> Deletar(Long id) {
        Optional<Pedido> optEntregador = pedidoRepository.findById(id);
        Pedido entregador = optEntregador.orElseThrow(() -> new EntityNotFoundException("Pedido não encontrado."));
        Optional<Produto> optProduto = produtoRepository.findById(entregador.getProduto().getId());
        Produto produto = optProduto.orElseThrow(() -> new EntityNotFoundException("Pedido não encontrado."));
        pedidoRepository.delete(entregador);
        produtoRepository.delete(produto);
        return ResponseEntity.ok("Pedido deletado com sucesso!");
    }

    // NO PedidoService.java - ADICIONAR APENAS ESTES MÉTODOS:

        // Listar todos pedidos do usuário (com filtro opcional)
        public List<PedidoResponseDTO> listarPedidosDoUsuario(Long usuarioId, String statusFiltro) {
        // Buscar pedidos como comprador e vendedor
        List<Pedido> todosPedidos = new ArrayList<>();
        todosPedidos.addAll(pedidoRepository.findByCompradorId(usuarioId, Pageable.unpaged()).getContent());
        todosPedidos.addAll(pedidoRepository.findByVendedorId(usuarioId, Pageable.unpaged()).getContent());
        
        // Converter para DTO
        List<PedidoResponseDTO> pedidosDTO = todosPedidos.stream()
                .map(pedido -> PedidoResponseDTO.fromPedido(pedido, usuarioId))
                .collect(Collectors.toList());
        
        // Aplicar filtro de status se especificado
        if (statusFiltro != null && !statusFiltro.isEmpty() && !statusFiltro.equalsIgnoreCase("TODOS")) {
                try {
                EStatusPedido status = EStatusPedido.valueOf(statusFiltro.toUpperCase());
                pedidosDTO = pedidosDTO.stream()
                        .filter(pedido -> pedido.status() == status)
                        .collect(Collectors.toList());
                } catch (IllegalArgumentException e) {
                // Se status inválido, retorna todos
                }
        }
        
        // Ordenar por ID (mais recente primeiro)
        pedidosDTO.sort((p1, p2) -> p2.id().compareTo(p1.id()));
        
        return pedidosDTO;
        }

        // Método auxiliar para buscar pedido por ID como DTO
        public PedidoResponseDTO buscarPedidoDTO(Long pedidoId, Long usuarioId) {
        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado"));
        
        return PedidoResponseDTO.fromPedido(pedido, usuarioId);
        }

        // NO PedidoService.java - ADICIONAR ESTE MÉTODO:

        @Transactional
        public void marcarComoEmTransito(Long pedidoId) {
        Pedido pedido = pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado"));
        
        // Verificar se o pedido está PAGO (só pode ir para TRANSITANDO se estiver pago)
        if (pedido.getStatus() != EStatusPedido.PAGO) {
                throw new RuntimeException("Pedido precisa estar PAGO para ir para TRANSITANDO");
        }
        
        pedido.setStatus(EStatusPedido.TRANSITANDO); // ou TRANSITANDO, dependendo do seu ENUM
        pedidoRepository.save(pedido);
        }

        // NO PedidoService.java - ADICIONAR ESTE MÉTODO:

@Transactional
public void marcarComoConcluido(Long pedidoId) {
    Pedido pedido = pedidoRepository.findById(pedidoId)
            .orElseThrow(() -> new RuntimeException("Pedido não encontrado"));
    
    if (pedido.getStatus() != EStatusPedido.TRANSITANDO) {
        throw new RuntimeException("Pedido precisa estar em trânsito para ser concluído");
    }
    
    // 1. Marcar pedido como CONCLUIDO
    pedido.setStatus(EStatusPedido.CONCLUIDO);
    pedidoRepository.save(pedido);
    
    // 2. Marcar produto como INATIVO (vendido)
    if (pedido.getProduto() != null) {
        Produto produto = pedido.getProduto();
        produto.setEstahAtivo(false); // Marca como vendido/indisponível
        produtoRepository.save(produto);
        
        // 3. Fechar todos os chats desse produto (OPCIONAL)
        try {
            List<Chat> chats = chatRepository.findByProdutoId(produto.getId());
            for (Chat chat : chats) {
                chat.setAtivo(false); // Fecha o chat
            }
            chatRepository.saveAll(chats);
        } catch (Exception e) {
            // Ignora erro se não tiver chatRepository ou método
            System.out.println("Aviso: Não foi possível fechar chats: " + e.getMessage());
        }
    }
}

// ADICIONAR ESTES MÉTODOS:

public Page<Pedido> buscarPedidosEmTransitoEntregador(Long entregadorId, Pageable pageable) {
    return pedidoRepository.findPedidosEmTransitoPorEntregador(entregadorId, pageable);
}

public Page<Pedido> buscarPedidosEmTransitoComprador(Long compradorId, Pageable pageable) {
    return pedidoRepository.findPedidosEmTransitoPorComprador(compradorId, pageable);
}
}
