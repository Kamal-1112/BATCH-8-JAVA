package com.campus.resourcemanager.controller;

import com.campus.resourcemanager.dto.ApiResponse;
import com.campus.resourcemanager.model.Resource;
import com.campus.resourcemanager.service.ResourceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    private final ResourceService service;

    public ResourceController(ResourceService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Resource>>> getAllResources() {
        return ResponseEntity.ok(ApiResponse.success(service.getAllResources(), "Resources retrieved"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Resource>> createResource(@RequestBody Resource resource) {
        return ResponseEntity
                .ok(ApiResponse.success(service.createResource(resource), "Resource created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Resource>> updateResource(@PathVariable Integer id,
            @RequestBody Resource resource) {
        return ResponseEntity
                .ok(ApiResponse.success(service.updateResource(id, resource), "Resource updated successfully"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteResource(@PathVariable Integer id) {
        service.deleteResource(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Resource deleted successfully"));
    }
}
