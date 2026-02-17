package com.campus.resourcemanager.config;

import com.campus.resourcemanager.model.Resource;
import com.campus.resourcemanager.model.User;
import com.campus.resourcemanager.repository.ResourceRepository;
import com.campus.resourcemanager.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

/*
- [x] Backend Restructuring
    - [x] Standardize API responses with `ApiResponse`
    - [x] Centralize security logic in `SecurityUtils`
    - [x] Refactor models and DTOs to improve build reliability
    - [x] Update controllers and services for consistency
- [x] Frontend-Backend Synchronization
    - [x] Adapt frontend `api.js` to new response structure
    - [x] Verify all core connections (Auth, Profile, Resources)
- [x] Project Finalization
    - [x] Configure default Admin credentials in `DataInitializer`
    - [x] Audit remaining backend classes for Lombok issues
    - [x] Perform final build and stability check
*/
@Configuration
public class DataInitializer implements CommandLineRunner {

        private final ResourceRepository resourceRepository;
        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        public DataInitializer(ResourceRepository resourceRepository, UserRepository userRepository,
                        PasswordEncoder passwordEncoder) {
                this.resourceRepository = resourceRepository;
                this.userRepository = userRepository;
                this.passwordEncoder = passwordEncoder;
        }

        @Override
        public void run(String... args) throws Exception {
                // Init Admin
                if (userRepository.findByIdentifier("admin").isEmpty()) {
                        User admin = User.builder()
                                        .name("System Admin")
                                        .identifier("admin")
                                        .email("admin@campus.edu")
                                        .password(passwordEncoder.encode("admin123"))
                                        .role(User.Role.ADMIN)
                                        .build();
                        userRepository.save(admin);
                        System.out.println("Default Admin created: ID: admin, Password: admin123");
                }

                // Init Sample Student
                if (userRepository.findByIdentifier("ST12345").isEmpty()) {
                        User student = User.builder()
                                        .name("Test Student")
                                        .identifier("ST12345")
                                        .email("student@campus.edu")
                                        .password(passwordEncoder.encode("pass123"))
                                        .role(User.Role.STUDENT)
                                        .build();
                        userRepository.save(student);
                }

                // Init Sample Staff
                if (userRepository.findByIdentifier("STF789").isEmpty()) {
                        User staff = User.builder()
                                        .name("Test Staff")
                                        .identifier("STF789")
                                        .email("staff@campus.edu")
                                        .password(passwordEncoder.encode("pass123"))
                                        .role(User.Role.STAFF)
                                        .build();
                        userRepository.save(staff);
                }

                // Init Resources (Check individually)
                createResourceIfNotFound("Main Lab 101", "Laboratory", "Engineering Block - Ground Floor", 50,
                                "Equipped with high-end workstations and VR headsets.");
                createResourceIfNotFound("Conference Room A", "Meeting Room", "Admin Block - 2nd Floor", 12,
                                "Smart TV and whiteboards included.");
                createResourceIfNotFound("Auditorium", "Event Hall", "Campus Center", 500,
                                "State-of-the-art audio system.");
                createResourceIfNotFound("Quiet Study Area", "Library", "Library - 3rd Floor", 30,
                                "Silent zone for focused study.");
                createResourceIfNotFound("Projector Room B", "Classroom", "Academic Block - 1st Floor", 40,
                                "Equipped with HD projector and sound system.");
                createResourceIfNotFound("Sports Complex", "Sports Facility", "North Campus", 100,
                                "Indoor court for basketball and badminton.");
        }

        private void createResourceIfNotFound(String name, String type, String location, Integer capacity,
                        String description) {
                if (resourceRepository.findByName(name).isEmpty()) {
                        resourceRepository.save(Resource.builder()
                                        .name(name)
                                        .type(type)
                                        .location(location)
                                        .capacity(capacity)
                                        .description(description)
                                        .status(Resource.Status.AVAILABLE)
                                        .build());
                }
        }
}
