package com.crud.TInyTask.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/todos/**") // Aplica a tus endpoints (ajusta si usas /tasks)
                .allowedOrigins("http://localhost:63342", "http://127.0.0.1:63342") // El origen de tu frontend
                .allowedMethods("GET", "POST", "PUT", "DELETE") // Métodos necesarios
                .allowCredentials(true);
    }
}