package com.ezoffer.api_rest.service;

import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ezoffer.api_rest.dto.AlterarSenhaDTO;
import com.ezoffer.api_rest.dto.LoginDTO;
import com.ezoffer.api_rest.model.Comprador;
import com.ezoffer.api_rest.model.Usuario;
import com.ezoffer.api_rest.repository.UsuarioRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class UsuarioService {
    private final UsuarioRepository usuarioRepo;

    public UsuarioService(UsuarioRepository usuarioRepo) {
        this.usuarioRepo = usuarioRepo;
    }

    public ResponseEntity<?> Logar(String email, String senha) {
        Optional<Usuario> usuario = usuarioRepo.findByEmail(email);

        Usuario usuarioLogado = usuario.orElseThrow(() -> new EntityNotFoundException("Email incorreto."));

        if(!usuarioLogado.getSenha().equals(senha)){
            throw new IllegalArgumentException("Senha incorreta.");
        }

        Long id = usuarioLogado.getId();
        String tipo = "entregador";
        if(usuarioLogado.getClass() == Comprador.class){
            tipo = "comprador";
        }

        return ResponseEntity.ok(new LoginDTO(id, tipo));
    }

    public ResponseEntity<?> AlterarSenha(Long id, AlterarSenhaDTO dto){
        Optional<Usuario> usuario = usuarioRepo.findById(id);

        Usuario usuarioLogado = usuario.orElseThrow(() -> new EntityNotFoundException("Usuario não encontrado."));

        if(!usuarioLogado.getSenha().equals(dto.senhaAtual())){
            throw new IllegalArgumentException("Senha atual incorreta.");
        }

        usuarioLogado.setSenha(dto.novaSenha());
        usuarioRepo.save(usuarioLogado);

        return ResponseEntity.ok("Senha alterada com sucesso.");
    }

    public ResponseEntity<?> Deletar(Long id){
        Optional<Usuario> optUsuario = usuarioRepo.findById(id);
        Usuario usuario = optUsuario.orElseThrow(() -> new EntityNotFoundException("Usuario não encontrado."));
        usuarioRepo.delete(usuario);
        return ResponseEntity.ok("Usuario deletado com sucesso!");
    }
}
