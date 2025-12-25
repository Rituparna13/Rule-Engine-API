package com.ruleengine.service;

import com.ruleengine.model.Rule;
import com.ruleengine.model.Transaction;
import org.springframework.expression.Expression;
import org.springframework.expression.ExpressionParser;
import org.springframework.expression.spel.standard.SpelExpressionParser;
import org.springframework.expression.spel.support.StandardEvaluationContext;
import org.springframework.stereotype.Service;

@Service
public class RuleEvaluationService {
    
    private final ExpressionParser parser = new SpelExpressionParser();

    public boolean evaluateRule(Rule rule, Transaction transaction) {
        try {
            StandardEvaluationContext context = new StandardEvaluationContext(transaction);
            Expression expression = parser.parseExpression(rule.getCondition());
            Boolean result = expression.getValue(context, Boolean.class);
            return result != null && result;
        } catch (Exception e) {
            System.err.println("Error evaluating rule: " + rule.getName() + " - " + e.getMessage());
            return false;
        }
    }
}
