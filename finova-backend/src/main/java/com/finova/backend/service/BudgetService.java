package com.finova.backend.service;

import com.finova.backend.model.Budget;
import com.finova.backend.model.User;
import com.finova.backend.repository.BudgetRepository;
import com.finova.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BudgetService {

    @Autowired
    private BudgetRepository budgetRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Budget> getBudgetsByUserId(Long userId) {
        return budgetRepository.findByUserId(userId);
    }

    public List<Budget> getBudgetsByMonth(Long userId, String month) {
        return budgetRepository.findByUserIdAndMonth(userId, month);
    }

    public Budget createOrUpdateBudget(Long userId, Budget budgetDetails) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<Budget> existingBudget = budgetRepository.findByUserIdAndCategoryAndMonth(
                userId, budgetDetails.getCategory(), budgetDetails.getMonth());

        if (existingBudget.isPresent()) {
            Budget budget = existingBudget.get();
            budget.setLimitAmount(budgetDetails.getLimitAmount());
            return budgetRepository.save(budget);
        } else {
            budgetDetails.setUser(user);
            return budgetRepository.save(budgetDetails);
        }
    }

    public void deleteBudget(Long budgetId) {
        budgetRepository.deleteById(budgetId);
    }
}
