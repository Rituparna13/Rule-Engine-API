package com.ruleengine.service;

import com.ruleengine.model.Rule;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
public class RuleStorageService {
    
    private final ConcurrentHashMap<String, Rule> ruleStore = new ConcurrentHashMap<>();

    public List<Rule> addRules(List<Rule> rules) {
        rules.forEach(rule -> ruleStore.put(rule.getId(), rule));
        return rules;
    }

    public List<Rule> getAllRules() {
        return new ArrayList<>(ruleStore.values());
    }

    public List<Rule> getActiveRules() {
        return ruleStore.values().stream()
                .filter(Rule::isActive)
                .collect(Collectors.toList());
    }

    public Rule getRuleById(String id) {
        return ruleStore.get(id);
    }

    public boolean deleteRule(String id) {
        return ruleStore.remove(id) != null;
    }

    public void clearAllRules() {
        ruleStore.clear();
    }
}
