package com.ezoffer.api_rest.service;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ezoffer.api_rest.dto.ProdutoDTO;
import com.ezoffer.api_rest.model.Comprador;
import com.ezoffer.api_rest.model.Produto;
import com.ezoffer.api_rest.model.enums.ECategoria;
import com.ezoffer.api_rest.repository.CompradorRepository;
import com.ezoffer.api_rest.repository.ProdutoRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class ProdutoService {
    private final ProdutoRepository produtoRepo;
    private final CompradorRepository compradorRepo;

    public ProdutoService(ProdutoRepository produtoRepo, CompradorRepository compradorRepo){
        this.produtoRepo = produtoRepo;
        this.compradorRepo = compradorRepo;
    }

    public Page<ProdutoDTO> PegarProdutos(Pageable pageable){
        return produtoRepo.findAll(pageable)
                          .map(ProdutoDTO::fromEntity);
    }

    // APENAS UM método buscarProdutos que lógica com e sem usuarioId
    public Page<ProdutoDTO> buscarProdutos(String nome, ECategoria categoria, Long usuarioId, Pageable pageable) {
        // Se usuarioId é fornecido, usa métodos que excluem produtos do usuário
        if (usuarioId != null) {
            if (nome != null && categoria != null) {
                return produtoRepo.findByNomeContainingIgnoreCaseAndCategoriaAndEstahAtivoTrueAndCompradorIdNot(
                    nome, categoria, usuarioId, pageable).map(Produto::criarDTO);
            } else if (nome != null) {
                return produtoRepo.findByNomeContainingIgnoreCaseAndEstahAtivoTrueAndCompradorIdNot(
                    nome, usuarioId, pageable).map(Produto::criarDTO);
            } else if (categoria != null) {
                return produtoRepo.findByCategoriaAndEstahAtivoTrueAndCompradorIdNot(
                    categoria, usuarioId, pageable).map(Produto::criarDTO);
            } else {
                return produtoRepo.findByEstahAtivoTrueAndCompradorIdNot(
                    usuarioId, pageable).map(Produto::criarDTO);
            }
        } 
        // Se usuarioId é null, usa métodos sem exclusão
        else {
            if (nome != null && categoria != null) {
                return produtoRepo.findByNomeContainingIgnoreCaseAndCategoriaAndEstahAtivoTrue(
                    nome, categoria, pageable).map(Produto::criarDTO);
            } else if (nome != null) {
                return produtoRepo.findByNomeContainingIgnoreCaseAndEstahAtivoTrue(
                    nome, pageable).map(Produto::criarDTO);
            } else if (categoria != null) {
                return produtoRepo.findByCategoriaAndEstahAtivoTrue(
                    categoria, pageable).map(Produto::criarDTO);
            } else {
                return produtoRepo.findByEstahAtivoTrue(pageable).map(Produto::criarDTO);
            }
        }
    }

    public Page<ProdutoDTO> PegarProdutosPorComprador(Long id, Pageable pageable) {
        return produtoRepo.findByCompradorId(id, pageable)
                        .map(Produto::criarDTO);
    }

    public Produto PegarProduto(Long id){
        Optional<Produto> optProduto = produtoRepo.findById(id);
        Produto produto = optProduto.orElseThrow(() -> new EntityNotFoundException("Produto não encontrado."));

        return produto;
    }

    public Produto AdicionarProduto(Long id, Produto produto){
        Optional<Comprador> optComprador = compradorRepo.findById(id);
        Comprador comprador = optComprador.orElseThrow(() -> new EntityNotFoundException("Comprador não encontrado."));

        produto.setComprador(comprador);
        Produto novoProduto = produtoRepo.save(produto);
        comprador.addProduto(novoProduto);

        compradorRepo.save(comprador);

        return novoProduto;
    }

    public Produto AlterarProduto(Long id, ProdutoDTO dto){
        Optional<Produto> optProduto = produtoRepo.findById(id);
        Produto produto = optProduto.orElseThrow(() -> new EntityNotFoundException("Produto não encontrado."));
        produto.incorporarDTO(dto);
        return produtoRepo.save(produto);
    }
    
    public ResponseEntity<?> DeletarProduto(Long id){
        Optional<Produto> optProduto = produtoRepo.findById(id);
        Produto produto = optProduto.orElseThrow(() -> new EntityNotFoundException("Produto não encontrado."));
        produtoRepo.delete(produto);
        return ResponseEntity.ok("Produto deletado com sucesso!");
    }
}