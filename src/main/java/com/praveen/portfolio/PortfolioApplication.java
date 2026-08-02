package com.praveen.portfolio;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Spring Boot Application Entry Point for Praveen P's Portfolio.
 * Serves both backend REST APIs and frontend static interactive assets.
 */
@SpringBootApplication
public class PortfolioApplication {

    public static void main(String[] args) {
        SpringApplication.run(PortfolioApplication.class, args);
        System.out.println("=================================================");
        System.out.println("⚡ Praveen P Portfolio Spring Boot Server Running!");
        System.out.println("🌐 Access Portfolio at: http://localhost:8080");
        System.out.println("=================================================");
    }
}
