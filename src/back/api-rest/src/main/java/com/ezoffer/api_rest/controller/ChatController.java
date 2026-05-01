package com.ezoffer.api_rest.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.ChatIdRequestDTO;
import com.ezoffer.api_rest.dto.ChatListDTO;
import com.ezoffer.api_rest.dto.MensagemDTO;
import com.ezoffer.api_rest.dto.MensagemResponseDTO;
import com.ezoffer.api_rest.service.ChatService;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatService chatService;

    // Enviar mensagem
    @PostMapping("/mensagem")
    public ResponseEntity<MensagemResponseDTO> enviarMensagem(@RequestBody MensagemDTO mensagemDTO) {
        MensagemResponseDTO mensagemSalva = chatService.enviarMensagem(mensagemDTO);
        return ResponseEntity.ok(mensagemSalva);
    }

    // Buscar mensagens de um chat
    @GetMapping("/{chatId}/mensagens")
    public ResponseEntity<List<MensagemResponseDTO>> buscarMensagens(@PathVariable Long chatId) {
        List<MensagemResponseDTO> mensagens = chatService.buscarMensagensPorChat(chatId);
        return ResponseEntity.ok(mensagens);
    }

    // Iniciar um novo chat
    @PostMapping("/iniciar")
    public ResponseEntity<Long> iniciarChat(@RequestParam Long compradorId, 
                                          @RequestParam Long vendedorId, 
                                          @RequestParam Long produtoId) {
        Long chatId = chatService.iniciarChat(compradorId, vendedorId, produtoId);
        return ResponseEntity.ok(chatId);
    }

    // NOVO: Listar todos chats do usuário
    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<List<ChatListDTO>> listarChatsDoUsuario(@PathVariable Long usuarioId) {
        List<ChatListDTO> chats = chatService.listarChatsDoUsuario(usuarioId);
        return ResponseEntity.ok(chats);
    }

    // NOVO: Deletar/desativar chat
    @DeleteMapping("/{chatId}")
    public ResponseEntity<String> deletarChat(@PathVariable Long chatId, 
                                            @RequestParam Long usuarioId) {
        String resultado = chatService.deletarChat(chatId, usuarioId);
        return ResponseEntity.ok(resultado);
    }
    
    // Alternativa com corpo JSON para deletar
    @PostMapping("/deletar")
    public ResponseEntity<String> deletarChatComBody(@RequestBody ChatIdRequestDTO request) {
        // Neste exemplo, precisaria ajustar o service para receber usuarioId também
        // Ou pegar do contexto de segurança
        return ResponseEntity.ok("Implementação com corpo JSON");
    }
}