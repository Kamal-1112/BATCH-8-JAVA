package com.campus.resourcemanager.dto;

public class AuthenticationRequest {
    private String identifier;
    private String password;

    public AuthenticationRequest() {
    }

    public AuthenticationRequest(String identifier, String password) {
        this.identifier = identifier;
        this.password = password;
    }

    public String getIdentifier() {
        return identifier;
    }

    public void setIdentifier(String identifier) {
        this.identifier = identifier;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
