package com.ruleengine.controller;

import com.ruleengine.model.*;
import com.ruleengine.service.RuleEvaluationService;
import com.ruleengine.service.RuleStorageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class RuleController {

    @Autowired
    private RuleStorageService ruleStorageService;

    @Autowired
    private RuleEvaluationService ruleEvaluationService;

    @PostMapping("/rules")
    public ResponseEntity<?> addRules(@RequestBody List<Rule> rules) {
        try {
            if (rules == null || rules.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Rules list cannot be empty"));
            }

            List<Rule> addedRules = ruleStorageService.addRules(rules);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of(
                            "message", "Rules added successfully",
                            "count", addedRules.size(),
                            "rules", addedRules
                    ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to add rules: " + e.getMessage()));
        }
    }

    @GetMapping("/rules")
    public ResponseEntity<?> getRules() {
        try {
            List<Rule> rules = ruleStorageService.getAllRules();
            return ResponseEntity.ok(Map.of(
                    "count", rules.size(),
                    "rules", rules
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to fetch rules: " + e.getMessage()));
        }
    }

    @DeleteMapping("/rules/{id}")
    public ResponseEntity<?> deleteRule(@PathVariable String id) {
        try {
            boolean deleted = ruleStorageService.deleteRule(id);
            if (deleted) {
                return ResponseEntity.ok(Map.of("message", "Rule deleted successfully"));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Rule not found"));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to delete rule: " + e.getMessage()));
        }
    }

    @PostMapping("/evaluate")
    public ResponseEntity<?> evaluateTransactions(@RequestBody EvaluationRequest request) {
        try {
            if (request.getTransactions() == null || request.getTransactions().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Transactions list cannot be empty"));
            }

            List<Rule> activeRules = ruleStorageService.getActiveRules();
            
            if (activeRules.isEmpty()) {
                return ResponseEntity.ok(new EvaluationResponse(
                        Collections.emptyList(),
                        Collections.emptyMap(),
                        request.getTransactions().size(),
                        0
                ));
            }

            Set<Transaction> matchedTransactions = new HashSet<>();
            Map<String, List<Transaction>> ruleMatches = new HashMap<>();

            for (Rule rule : activeRules) {
                List<Transaction> matchesForRule = new ArrayList<>();
                for (Transaction transaction : request.getTransactions()) {
                    if (ruleEvaluationService.evaluateRule(rule, transaction)) {
                        matchedTransactions.add(transaction);
                        matchesForRule.add(transaction);
                    }
                }
                if (!matchesForRule.isEmpty()) {
                    ruleMatches.put(rule.getName(), matchesForRule);
                }
            }

            EvaluationResponse response = new EvaluationResponse(
                    new ArrayList<>(matchedTransactions),
                    ruleMatches,
                    request.getTransactions().size(),
                    matchedTransactions.size()
            );

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to evaluate transactions: " + e.getMessage()));
        }
    }
}
