package com.ezoffer.api_rest.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.model.enums.ETipoVeiculo;

@RestController
@RequestMapping("/api/tiposVeiculos")
public class TipoVeiculoController {

    @GetMapping
    public List<ETipoVeiculo> listaTiposVeiculo() {
        return List.of(ETipoVeiculo.values());
    }
}


