package com.ruleengine.model;

import java.util.List;

public class EvaluationRequest {
    private List<Transaction> transactions;

    public EvaluationRequest() {}

    public EvaluationRequest(List<Transaction> transactions) {
        this.transactions = transactions;
    }

    public List<Transaction> getTransactions() {
        return transactions;
    }

    public void setTransactions(List<Transaction> transactions) {
        this.transactions = transactions;
    }
}
