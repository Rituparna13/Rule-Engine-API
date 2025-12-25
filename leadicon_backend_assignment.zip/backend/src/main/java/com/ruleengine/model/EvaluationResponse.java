package com.ruleengine.model;

import java.util.List;
import java.util.Map;

public class EvaluationResponse {
    private List<Transaction> matchedTransactions;
    private Map<String, List<Transaction>> ruleMatches;
    private int totalEvaluated;
    private int totalMatched;

    public EvaluationResponse() {}

    public EvaluationResponse(List<Transaction> matchedTransactions, 
                            Map<String, List<Transaction>> ruleMatches,
                            int totalEvaluated, 
                            int totalMatched) {
        this.matchedTransactions = matchedTransactions;
        this.ruleMatches = ruleMatches;
        this.totalEvaluated = totalEvaluated;
        this.totalMatched = totalMatched;
    }

    // Getters and Setters
    public List<Transaction> getMatchedTransactions() {
        return matchedTransactions;
    }

    public void setMatchedTransactions(List<Transaction> matchedTransactions) {
        this.matchedTransactions = matchedTransactions;
    }

    public Map<String, List<Transaction>> getRuleMatches() {
        return ruleMatches;
    }

    public void setRuleMatches(Map<String, List<Transaction>> ruleMatches) {
        this.ruleMatches = ruleMatches;
    }

    public int getTotalEvaluated() {
        return totalEvaluated;
    }

    public void setTotalEvaluated(int totalEvaluated) {
        this.totalEvaluated = totalEvaluated;
    }

    public int getTotalMatched() {
        return totalMatched;
    }

    public void setTotalMatched(int totalMatched) {
        this.totalMatched = totalMatched;
    }
}
