package com.ezoffer.api_rest.service;

import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.ezoffer.api_rest.dto.EntregadorDTO;
import com.ezoffer.api_rest.model.Endereco;
import com.ezoffer.api_rest.model.Entregador;
import com.ezoffer.api_rest.repository.EntregadorRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class EntregadorService {
    private final EntregadorRepository entregadorRepo;
    private final MapboxService mapboxService;

    public EntregadorService(EntregadorRepository entregadorRepo, MapboxService mapboxService) {
        this.entregadorRepo = entregadorRepo;
        this.mapboxService = mapboxService;
    }

    public Entregador pegar(Long id){
        Optional<Entregador> entregador = entregadorRepo.findById(id);
        return entregador.orElseThrow(() -> new EntityNotFoundException("Entregador não encontrado."));
    }

    public Entregador criar(Entregador entregador){

        if(entregadorRepo.existsByCpf(entregador.getCpf())){
            throw new IllegalArgumentException("CPF ja registrado.");
        }
        if(entregadorRepo.existsByEmail(entregador.getEmail())){
            throw new IllegalArgumentException("Email ja registrado.");
        }
        if(entregadorRepo.existsByTelefone(entregador.getTelefone())){
            throw new IllegalArgumentException("Telefone ja registrado.");
        }

        Endereco endereco = entregador.getEndereco();
        Double[] coordenada = mapboxService.getCoordenadas(endereco.mapBoxString());

        endereco.setCoordenada(coordenada);
        endereco.setUsuario(entregador);

        return entregadorRepo.save(entregador);
    }

    public Entregador atualizar(Long id, EntregadorDTO dto){
        Optional<Entregador> optEntregador = entregadorRepo.findById(id);
        Entregador entregador = optEntregador.orElseThrow(() -> new EntityNotFoundException("Entregador não encontrado."));
        entregador.incorporarDTO(dto);
        Endereco endereco = entregador.getEndereco();
        Double[] coordenada = mapboxService.getCoordenadas(endereco.mapBoxString());

        endereco.setCoordenada(coordenada);
        endereco.setUsuario(entregador);
        return entregadorRepo.save(entregador);
    }

    public ResponseEntity<?> Deletar(Long id){
        Optional<Entregador> optEntregador = entregadorRepo.findById(id);
        Entregador entregador = optEntregador.orElseThrow(() -> new EntityNotFoundException("Entregador não encontrado."));
        entregadorRepo.delete(entregador);
        return ResponseEntity.ok("Entregador deletado com sucesso!");
    }
}
