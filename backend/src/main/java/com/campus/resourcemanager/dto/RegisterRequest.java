package com.campus.resourcemanager.dto;

import com.campus.resourcemanager.model.User;

public class RegisterRequest {
    private String name;
    private String identifier;
    private String email;
    private String phone;
    private String password;
    private User.Role role;

    public RegisterRequest() {
    }

    public RegisterRequest(String name, String identifier, String email, String phone, String password,
            User.Role role) {
        this.name = name;
        this.identifier = identifier;
        this.email = email;
        this.phone = phone;
        this.password = password;
        this.role = role;
    }

    public static RegisterRequestBuilder builder() {
        return new RegisterRequestBuilder();
    }

    // Getters
    public String getName() {
        return name;
    }

    public String getIdentifier() {
        return identifier;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public String getPassword() {
        return password;
    }

    public User.Role getRole() {
        return role;
    }

    // Setters
    public void setName(String name) {
        this.name = name;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public void setRole(User.Role role) {
        this.role = role;
    }

    public static class RegisterRequestBuilder {
        private String name;
        private String identifier;
        private String email;
        private String phone;
        private String password;
        private User.Role role;

        public RegisterRequestBuilder name(String name) {
            this.name = name;
            return this;
        }

        public RegisterRequestBuilder identifier(String identifier) {
            this.identifier = identifier;
            return this;
        }

        public RegisterRequestBuilder email(String email) {
            this.email = email;
            return this;
        }

        public RegisterRequestBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }

        public RegisterRequestBuilder password(String password) {
            this.password = password;
            return this;
        }

        public RegisterRequestBuilder role(User.Role role) {
            this.role = role;
            return this;
        }

        public RegisterRequest build() {
            return new RegisterRequest(name, identifier, email, phone, password, role);
        }
    }
}
