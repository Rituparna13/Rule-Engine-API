package com.ruleengine.model;

import java.time.LocalDateTime;
import java.util.UUID;

public class Rule {
    private String id;
    private String name;
    private String condition;
    private String description;
    private boolean active;
    private LocalDateTime createdAt;

    public Rule() {
        this.id = UUID.randomUUID().toString();
        this.active = true;
        this.createdAt = LocalDateTime.now();
    }

    public Rule(String name, String condition, String description) {
        this();
        this.name = name;
        this.condition = condition;
        this.description = description;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCondition() {
        return condition;
    }

    public void setCondition(String condition) {
        this.condition = condition;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
