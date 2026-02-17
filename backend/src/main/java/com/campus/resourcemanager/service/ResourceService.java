package com.campus.resourcemanager.service;

import com.campus.resourcemanager.model.Resource;
import com.campus.resourcemanager.repository.ResourceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResourceService {

    private final ResourceRepository repository;

    public ResourceService(ResourceRepository repository) {
        this.repository = repository;
    }

    public List<Resource> getAllResources() {
        return repository.findAll();
    }

    public Resource createResource(Resource resource) {
        return repository.save(resource);
    }

    public Resource updateResource(Integer id, Resource resourceDetails) {
        Resource resource = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resource not found"));

        resource.setName(resourceDetails.getName());
        resource.setType(resourceDetails.getType());
        resource.setCapacity(resourceDetails.getCapacity());
        resource.setStatus(resourceDetails.getStatus());
        resource.setLocation(resourceDetails.getLocation());
        resource.setDescription(resourceDetails.getDescription());

        return repository.save(resource);
    }

    public void deleteResource(Integer id) {
        Resource resource = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resource not found"));
        repository.delete(resource);
    }
}
