package com.ezoffer.api_rest.service;

import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ezoffer.api_rest.dto.CompradorDTO;
import com.ezoffer.api_rest.model.Comprador;
import com.ezoffer.api_rest.model.Endereco;
import com.ezoffer.api_rest.repository.CompradorRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class CompradorService {
    private final CompradorRepository compradorRepo;
    private final MapboxService mapboxService;

    public CompradorService(CompradorRepository compradorRepo, MapboxService mapboxService) {
        this.compradorRepo = compradorRepo;
        this.mapboxService = mapboxService;
    }

    public Comprador pegar(Long id){
        Optional<Comprador> comprador = compradorRepo.findById(id);
        return comprador.orElseThrow(() -> new EntityNotFoundException("Comprador não encontrado."));
    }

    public Comprador criar(Comprador comprador){

        if(compradorRepo.existsByCpf(comprador.getCpf())){
            throw new IllegalArgumentException("CPF ja registrado.");
        }
        if(compradorRepo.existsByEmail(comprador.getEmail())){
            throw new IllegalArgumentException("Email ja registrado.");
        }
        if(compradorRepo.existsByTelefone(comprador.getTelefone())){
            throw new IllegalArgumentException("Telefone ja registrado.");
        }

        Endereco endereco = comprador.getEndereco();
        Double[] coordenada = mapboxService.getCoordenadas(endereco.mapBoxString());

        endereco.setCoordenada(coordenada);
        endereco.setUsuario(comprador);

        return compradorRepo.save(comprador);
    }

    public Comprador atualizar(Long id, CompradorDTO dto){
        Optional<Comprador> optComprador = compradorRepo.findById(id);
        Comprador comprador = optComprador.orElseThrow(() -> new EntityNotFoundException("Comprador não encontrado."));
        comprador.incorporarDTO(dto);
        Endereco endereco = comprador.getEndereco();
        Double[] coordenada = mapboxService.getCoordenadas(endereco.mapBoxString());

        endereco.setCoordenada(coordenada);
        endereco.setUsuario(comprador);
        return compradorRepo.save(comprador);
    }

    public ResponseEntity<?> Deletar(Long id){
        Optional<Comprador> optComprador = compradorRepo.findById(id);
        Comprador comprador = optComprador.orElseThrow(() -> new EntityNotFoundException("Comprador não encontrado."));
        compradorRepo.delete(comprador);
        return ResponseEntity.ok("Comprador deletado com sucesso!");
    }
}
