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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.ProdutoDTO;
import com.ezoffer.api_rest.model.Produto;
import com.ezoffer.api_rest.model.enums.ECategoria;
import com.ezoffer.api_rest.service.ProdutoService;

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {

    private final ProdutoService produtoService;

    public ProdutoController(ProdutoService produtoService) {
        this.produtoService = produtoService;
    }

    @GetMapping
    public Page<ProdutoDTO> listarProdutos(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String categoria,
            @RequestParam(required = false) Long usuarioId,
            Pageable pageable) {
        
        System.out.println("=== PARÂMETROS RECEBIDOS ===");
        System.out.println("Search: " + search);
        System.out.println("Categoria: " + categoria);
        System.out.println("UsuarioId: " + usuarioId);
        System.out.println("Pageable: " + pageable);
        
        ECategoria categoriaEnum = null;
        if (categoria != null) {
            try {
                categoriaEnum = ECategoria.valueOf(categoria.toUpperCase());
                System.out.println("Categoria convertida: " + categoriaEnum);
            } catch (IllegalArgumentException e) {
                System.out.println("Categoria inválida: " + categoria);
            }
        }
        
        // SEMPRE chama o mesmo método - o service decide se exclui ou não produtos do usuário
        return produtoService.buscarProdutos(search, categoriaEnum, usuarioId, pageable);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> pegarProduto(@PathVariable Long id) {
        Produto produto = produtoService.PegarProduto(id);
        return ResponseEntity.ok(produto.criarDTO());
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> criarProduto(@PathVariable Long id, @RequestBody Produto produto) {
        Produto novoProduto = produtoService.AdicionarProduto(id, produto);
        return ResponseEntity.ok(novoProduto.criarDTO());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> alterarProduto(@PathVariable Long id, @RequestBody ProdutoDTO dto) {
        Produto produtoAlterado = produtoService.AlterarProduto(id, dto);
        return ResponseEntity.ok(produtoAlterado.criarDTO());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletarProduto(@PathVariable Long id){
        return produtoService.DeletarProduto(id);
    }
}