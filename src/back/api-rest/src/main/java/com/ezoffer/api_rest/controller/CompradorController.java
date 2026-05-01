package com.ezoffer.api_rest.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.CompradorDTO;
import com.ezoffer.api_rest.dto.ProdutoDTO;
import com.ezoffer.api_rest.model.Comprador;
import com.ezoffer.api_rest.service.CompradorService;
import com.ezoffer.api_rest.service.ProdutoService;

@RestController
@RequestMapping("/api/compradores")
public class CompradorController {

    private final CompradorService compradorService;
    private final ProdutoService produtoService;

    public CompradorController(CompradorService compradorService, ProdutoService produtoService) {
        this.compradorService = compradorService;
        this.produtoService = produtoService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> PegarComprador(@PathVariable Long id) {
        Comprador comprador = compradorService.pegar(id);
        return ResponseEntity.ok(comprador.criarDTO());
    }

    @GetMapping("/{id}/produtos")
    public Page<ProdutoDTO> listarProdutosPorComprador(@PathVariable Long id, Pageable pageable) {
        return produtoService.PegarProdutosPorComprador(id, pageable);
    }

    @PostMapping
    public ResponseEntity<?> CriarComprador(@RequestBody Comprador comprador) {
        Comprador novoComprador = compradorService.criar(comprador);
        return ResponseEntity.ok(novoComprador.criarDTO());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> AlterarComprador(@PathVariable Long id, @RequestBody CompradorDTO dto) {
        Comprador compradorAtualizado = compradorService.atualizar(id, dto);
        return ResponseEntity.ok(compradorAtualizado.criarDTO());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> DeletarComprador(@PathVariable Long id){
        return compradorService.Deletar(id);
    }
}
