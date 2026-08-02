package com.praveen.portfolio.controller;

import com.praveen.portfolio.model.ApiResponse;
import com.praveen.portfolio.model.ContactRequest;
import com.praveen.portfolio.model.ProjectDTO;
import com.praveen.portfolio.service.PortfolioService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
public class ApiController {

    private final PortfolioService portfolioService;

    public ApiController(PortfolioService portfolioService) {
        this.portfolioService = portfolioService;
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> healthCheck() {
        return ResponseEntity.ok(ApiResponse.success("Spring Boot Service Running Cleanly!", "UP"));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getProfile() {
        return ResponseEntity.ok(ApiResponse.success("Developer profile retrieved successfully", portfolioService.getDeveloperSummary()));
    }

    @GetMapping("/projects")
    public ResponseEntity<ApiResponse<Collection<ProjectDTO>>> getAllProjects() {
        return ResponseEntity.ok(ApiResponse.success("Projects retrieved successfully", portfolioService.getAllProjects()));
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<ApiResponse<ProjectDTO>> getProjectById(@PathVariable String id) {
        return portfolioService.getProjectById(id)
                .map(project -> ResponseEntity.ok(ApiResponse.success("Project found", project)))
                .orElseGet(() -> ResponseEntity.status(404).body(ApiResponse.error("Project not found with ID: " + id)));
    }

    @PostMapping("/contact")
    public ResponseEntity<ApiResponse<String>> submitContactForm(@Valid @RequestBody ContactRequest request) {
        portfolioService.processContactMessage(request);
        return ResponseEntity.ok(ApiResponse.success("Thank you " + request.getName() + "! Your message has been received by Praveen P's Java backend.", "RECEIVED"));
    }
}
