package com.campus.resourcemanager.repository;

import com.campus.resourcemanager.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByIdentifier(String identifier);
}
