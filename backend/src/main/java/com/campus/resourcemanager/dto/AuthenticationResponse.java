package com.campus.resourcemanager.dto;

public class AuthenticationResponse {
    private String token;
    private String name;
    private String email;
    private String role;
    private String identifier;

    public AuthenticationResponse() {
    }

    public AuthenticationResponse(String token, String name, String email, String role, String identifier) {
        this.token = token;
        this.name = name;
        this.email = email;
        this.role = role;
        this.identifier = identifier;
    }

    public static AuthenticationResponseBuilder builder() {
        return new AuthenticationResponseBuilder();
    }

    // Getters
    public String getToken() {
        return token;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public String getIdentifier() {
        return identifier;
    }

    // Setters
    public void setToken(String token) {
        this.token = token;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public static class AuthenticationResponseBuilder {
        private String token;
        private String name;
        private String email;
        private String role;
        private String identifier;

        public AuthenticationResponseBuilder token(String token) {
            this.token = token;
            return this;
        }

        public AuthenticationResponseBuilder name(String name) {
            this.name = name;
            return this;
        }

        public AuthenticationResponseBuilder email(String email) {
            this.email = email;
            return this;
        }

        public AuthenticationResponseBuilder role(String role) {
            this.role = role;
            return this;
        }

        public AuthenticationResponseBuilder identifier(String identifier) {
            this.identifier = identifier;
            return this;
        }

        public AuthenticationResponse build() {
            return new AuthenticationResponse(token, name, email, role, identifier);
        }
    }
}
