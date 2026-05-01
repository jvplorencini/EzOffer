package com.ezoffer.api_rest.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ezoffer.api_rest.dto.ChatListDTO;
import com.ezoffer.api_rest.dto.MensagemDTO;
import com.ezoffer.api_rest.dto.MensagemResponseDTO;
import com.ezoffer.api_rest.model.Chat;
import com.ezoffer.api_rest.model.Mensagem;
import com.ezoffer.api_rest.repository.ChatRepository;
import com.ezoffer.api_rest.repository.CompradorRepository;
import com.ezoffer.api_rest.repository.MensagemRepository;
import com.ezoffer.api_rest.repository.ProdutoRepository;

@Service
public class ChatService {

    @Autowired
    private ChatRepository chatRepository;

    @Autowired
    private MensagemRepository mensagemRepository;

    @Autowired
    private CompradorRepository compradorRepository;
    
    @Autowired
    private ProdutoRepository produtoRepository;

    // ENVIAR MENSAGEM (já existe, mantendo para contexto)
    public MensagemResponseDTO enviarMensagem(MensagemDTO mensagemDTO) {
        // Validações básicas
        Chat chat = chatRepository.findById(mensagemDTO.chatId())
                .orElseThrow(() -> new RuntimeException("Chat não encontrado"));

        // Verificar se chat está ativo
        if (!chat.getAtivo()) {
            throw new RuntimeException("Chat está inativo");
        }

        var remetente = compradorRepository.findById(mensagemDTO.remetenteId())
                .orElseThrow(() -> new RuntimeException("Remetente não encontrado"));

        // Verificar se remetente é participante do chat
        if (!remetente.getId().equals(chat.getComprador().getId()) && 
            !remetente.getId().equals(chat.getVendedor().getId())) {
            throw new RuntimeException("Usuário não é participante deste chat");
        }

        // Criar e salvar mensagem
        Mensagem mensagem = new Mensagem();
        mensagem.setConteudo(mensagemDTO.conteudo());
        mensagem.setOferta(mensagemDTO.oferta());
        mensagem.setRemetente(remetente);
        mensagem.setChat(chat);
        mensagem.setEhOferta(mensagemDTO.oferta() != null);

        Mensagem mensagemSalva = mensagemRepository.save(mensagem);
        
        return new MensagemResponseDTO(
            mensagemSalva.getId(),
            mensagemSalva.getConteudo(),
            mensagemSalva.getOferta(),
            mensagemSalva.getRemetente().getNomeCompleto(),
            mensagemSalva.getDataEnvio(),
            mensagemSalva.getEhOferta(),
            mensagemSalva.getRemetente().getId()
        );
    }

    // BUSCAR MENSAGENS POR CHAT (já existe)
    public List<MensagemResponseDTO> buscarMensagensPorChat(Long chatId) {
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new RuntimeException("Chat não encontrado"));
        
        // Verificar se chat está ativo
        if (!chat.getAtivo()) {
            throw new RuntimeException("Chat está inativo");
        }

        return chat.getMensagens().stream()
                .sorted((m1, m2) -> m1.getDataEnvio().compareTo(m2.getDataEnvio()))
                .map(msg -> new MensagemResponseDTO(
                    msg.getId(),
                    msg.getConteudo(),
                    msg.getOferta(),
                    msg.getRemetente().getNomeCompleto(),
                    msg.getDataEnvio(),
                    msg.getEhOferta(),
                    msg.getRemetente().getId()
                ))
                .collect(Collectors.toList());
    }

    // INICIAR CHAT (já existe)
    public Long iniciarChat(Long compradorId, Long vendedorId, Long produtoId) {
        // Verificar se já existe chat ativo
        Chat chatExistente = chatRepository.findByCompradorIdAndVendedorIdAndProdutoIdAndAtivoTrue(
            compradorId, vendedorId, produtoId);
        
        if (chatExistente != null) {
            return chatExistente.getId();
        }

        // Criar novo chat
        Chat chat = new Chat();
        chat.setComprador(compradorRepository.findById(compradorId)
                .orElseThrow(() -> new RuntimeException("Comprador não encontrado")));
        chat.setVendedor(compradorRepository.findById(vendedorId)
                .orElseThrow(() -> new RuntimeException("Vendedor não encontrado")));
        chat.setProduto(produtoRepository.findById(produtoId)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado")));

        Chat chatSalvo = chatRepository.save(chat);
        return chatSalvo.getId();
    }

    // NOVO: LISTAR CHATS DO USUÁRIO
    public List<ChatListDTO> listarChatsDoUsuario(Long usuarioId) {
        // Verificar se usuário existe
        compradorRepository.findById(usuarioId)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        
        List<Chat> chats = chatRepository.findChatsAtivosByUsuarioId(usuarioId);
        
        return chats.stream()
            .map(chat -> {
                // Determinar quem é o outro usuário
                Long outroUsuarioId = chat.getComprador().getId().equals(usuarioId) 
                    ? chat.getVendedor().getId() 
                    : chat.getComprador().getId();
                
                String outroUsuarioNome = chat.getComprador().getId().equals(usuarioId)
                    ? chat.getVendedor().getNomeCompleto()
                    : chat.getComprador().getNomeCompleto();
                
                // Pegar última mensagem
                String ultimaMensagem = null;
                LocalDateTime dataUltimaMensagem = null;
                
                if (!chat.getMensagens().isEmpty()) {
                    Mensagem ultima = chat.getMensagens().get(chat.getMensagens().size() - 1);
                    ultimaMensagem = ultima.getConteudo();
                    dataUltimaMensagem = ultima.getDataEnvio();
                }
                
                return new ChatListDTO(
                    chat.getId(),
                    chat.getProduto().getNome(),
                    null, // imagemUrl - pode adicionar depois se tiver
                    outroUsuarioId,
                    outroUsuarioNome,
                    ultimaMensagem,
                    dataUltimaMensagem,
                    chat.getDataCriacao()
                );
            })
            .collect(Collectors.toList());
    }

    // NOVO: DELETAR/INATIVAR CHAT
    @Transactional
    public String deletarChat(Long chatId, Long usuarioId) {
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new RuntimeException("Chat não encontrado"));
        
        // Verificar se usuário é participante do chat
        if (!chat.getComprador().getId().equals(usuarioId) && 
            !chat.getVendedor().getId().equals(usuarioId)) {
            throw new RuntimeException("Usuário não tem permissão para deletar este chat");
        }
        
        // Marcar como inativo (deleção lógica)
        chat.setAtivo(false);
        chatRepository.save(chat);
        
        return "Chat deletado com sucesso";
    }
}