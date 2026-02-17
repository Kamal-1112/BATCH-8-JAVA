package com.campus.resourcemanager.repository;

import com.campus.resourcemanager.model.Resource;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResourceRepository extends JpaRepository<Resource, Integer> {
    java.util.Optional<Resource> findByName(String name);
}
