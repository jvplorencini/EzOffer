package com.ezoffer.api_rest.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.model.enums.ECategoria;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {

    @GetMapping
    public ResponseEntity<List<ECategoria>> listarCategorias() {
        return ResponseEntity.ok(List.of(ECategoria.values()));
    }
}

