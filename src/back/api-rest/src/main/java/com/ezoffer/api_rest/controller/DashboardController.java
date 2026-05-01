// DashboardController.java
package com.ezoffer.api_rest.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ezoffer.api_rest.dto.MetricasResponse;
import com.ezoffer.api_rest.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/metricas")
    public ResponseEntity<MetricasResponse> getMetricas(
            @RequestParam(defaultValue = "TODOS") String periodo) {
        
        MetricasResponse metricas = dashboardService.calcularMetricas(periodo);
        return ResponseEntity.ok(metricas);
    }
}