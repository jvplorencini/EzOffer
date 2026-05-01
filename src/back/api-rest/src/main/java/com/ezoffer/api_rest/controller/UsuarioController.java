package com.ezoffer.api_rest.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.AlterarSenhaDTO;
import com.ezoffer.api_rest.service.UsuarioService;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping
    public ResponseEntity<?> realizarLogin(@RequestParam String email, @RequestParam String senha) {
        return usuarioService.Logar(email, senha);
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> mudarSenha(@PathVariable Long id, @RequestBody AlterarSenhaDTO dto) {
        return usuarioService.AlterarSenha(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> DeletarUsuario(@PathVariable Long id){
        return usuarioService.Deletar(id);
    }
    
}
