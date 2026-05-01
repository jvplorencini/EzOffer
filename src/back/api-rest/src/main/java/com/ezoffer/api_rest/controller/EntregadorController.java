package com.ezoffer.api_rest.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.EntregadorDTO;
import com.ezoffer.api_rest.model.Entregador;
import com.ezoffer.api_rest.service.EntregadorService;

@RestController
@RequestMapping("/api/entregadores")
public class EntregadorController {

    private final EntregadorService entregadorService;

    public EntregadorController(EntregadorService entregadorService) {
        this.entregadorService = entregadorService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> PegarEntregador(@PathVariable Long id) {
        Entregador entregador = entregadorService.pegar(id);
        return ResponseEntity.ok(entregador.criarDTO());
    }

    @PostMapping
    public ResponseEntity<?> CriarEntregador(@RequestBody Entregador entregador) {
        Entregador novoEntregador = entregadorService.criar(entregador);
        return ResponseEntity.ok(novoEntregador.criarDTO());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> AlterarEntregador(@PathVariable Long id, @RequestBody EntregadorDTO dto) {
        Entregador entregadorAtualizado = entregadorService.atualizar(id, dto);
        return ResponseEntity.ok(entregadorAtualizado.criarDTO());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> DeletarEntregador(@PathVariable Long id){
        return entregadorService.Deletar(id);
    }
}
