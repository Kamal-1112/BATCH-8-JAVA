package com.campus.resourcemanager.controller;

import com.campus.resourcemanager.dto.ApiResponse;
import com.campus.resourcemanager.model.User;
import com.campus.resourcemanager.repository.UserRepository;
import com.campus.resourcemanager.security.SecurityUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class MeController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecurityUtils securityUtils;

    public MeController(UserRepository userRepository, PasswordEncoder passwordEncoder, SecurityUtils securityUtils) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.securityUtils = securityUtils;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<User>> getMyProfile() {
        return ResponseEntity.ok(ApiResponse.success(securityUtils.getCurrentUser(), "Profile retrieved"));
    }

    @PatchMapping
    public ResponseEntity<ApiResponse<User>> updateMyProfile(@RequestBody User profileUpdate) {
        User user = securityUtils.getCurrentUser();

        if (profileUpdate.getName() != null && !profileUpdate.getName().isEmpty()) {
            user.setName(profileUpdate.getName());
        }
        if (profileUpdate.getEmail() != null && !profileUpdate.getEmail().isEmpty()) {
            user.setEmail(profileUpdate.getEmail());
        }
        if (profileUpdate.getPhone() != null && !profileUpdate.getPhone().isEmpty()) {
            user.setPhone(profileUpdate.getPhone());
        }
        if (profileUpdate.getPassword() != null && !profileUpdate.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(profileUpdate.getPassword()));
        }

        return ResponseEntity.ok(ApiResponse.success(userRepository.save(user), "Profile updated successfully"));
    }
}
