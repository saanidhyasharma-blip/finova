package com.finova.backend.controller;

import com.finova.backend.model.Budget;
import com.finova.backend.security.services.UserDetailsImpl;
import com.finova.backend.service.BudgetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    @Autowired
    private BudgetService budgetService;

    private Long getUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userDetails.getId();
    }

    @GetMapping
    public ResponseEntity<List<Budget>> getAllBudgets() {
        List<Budget> budgets = budgetService.getBudgetsByUserId(getUserId());
        return ResponseEntity.ok(budgets);
    }

    @GetMapping("/month/{month}")
    public ResponseEntity<List<Budget>> getBudgetsByMonth(@PathVariable String month) {
        List<Budget> budgets = budgetService.getBudgetsByMonth(getUserId(), month);
        return ResponseEntity.ok(budgets);
    }

    @PostMapping
    public ResponseEntity<Budget> createOrUpdateBudget(@RequestBody Budget budget) {
        Budget savedBudget = budgetService.createOrUpdateBudget(getUserId(), budget);
        return ResponseEntity.ok(savedBudget);
    }

    @DeleteMapping("/{budgetId}")
    public ResponseEntity<?> deleteBudget(@PathVariable Long budgetId) {
        budgetService.deleteBudget(budgetId);
        return ResponseEntity.ok("Budget deleted successfully");
    }
}
