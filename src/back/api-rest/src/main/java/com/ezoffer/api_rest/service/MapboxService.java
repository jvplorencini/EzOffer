package com.ezoffer.api_rest.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class MapboxService {
    @Value("${mapbox.access.token}")
    private String apiKey;
    
    private final WebClient webClient;

	public MapboxService(WebClient.Builder webClientBuilder) {
		this.webClient = webClientBuilder.baseUrl("https://api.mapbox.com/search/geocode/v6").build();
	}

    public Double[] getCoordenadas(String query){
        String response = webClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/forward")
                        .queryParam("q", query)
                        .queryParam("access_token", apiKey)
                        .build())
                .retrieve()
                .bodyToMono(String.class)
                .block();
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response);
            JsonNode features = root.path("features");
            if (features.isArray() && features.size() > 0) {
                JsonNode geometry = features.get(0).path("geometry");
                JsonNode coordinates = geometry.path("coordinates");
                if (coordinates.isArray() && coordinates.size() >= 2) {
                    Double longitude = coordinates.get(0).asDouble();
                    Double latitude = coordinates.get(1).asDouble();
                    return new Double[]{longitude, latitude};
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }
}