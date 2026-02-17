package com.campus.resourcemanager.model;

import jakarta.persistence.*;

@Entity
@Table(name = "resources")
public class Resource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String name;
    private String type; // e.g., LAB, SEMINAR_HALL, EQUIPMENT
    private String location;
    private Integer capacity;
    private String description;

    @Enumerated(EnumType.STRING)
    private Status status;

    public Resource() {
    }

    public Resource(Integer id, String name, String type, String location, Integer capacity, String description,
            Status status) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.location = location;
        this.capacity = capacity;
        this.description = description;
        this.status = status;
    }

    public static ResourceBuilder builder() {
        return new ResourceBuilder();
    }

    // Getters and Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Integer getCapacity() {
        return capacity;
    }

    public void setCapacity(Integer capacity) {
        this.capacity = capacity;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public enum Status {
        AVAILABLE,
        BUSY,
        MAINTENANCE
    }

    public static class ResourceBuilder {
        private Integer id;
        private String name;
        private String type;
        private String location;
        private Integer capacity;
        private String description;
        private Status status;

        public ResourceBuilder id(Integer id) {
            this.id = id;
            return this;
        }

        public ResourceBuilder name(String name) {
            this.name = name;
            return this;
        }

        public ResourceBuilder type(String type) {
            this.type = type;
            return this;
        }

        public ResourceBuilder location(String location) {
            this.location = location;
            return this;
        }

        public ResourceBuilder capacity(Integer capacity) {
            this.capacity = capacity;
            return this;
        }

        public ResourceBuilder description(String description) {
            this.description = description;
            return this;
        }

        public ResourceBuilder status(Status status) {
            this.status = status;
            return this;
        }

        public Resource build() {
            return new Resource(id, name, type, location, capacity, description, status);
        }
    }
}
