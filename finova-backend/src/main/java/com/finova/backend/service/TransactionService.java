package com.finova.backend.service;

import com.finova.backend.model.Transaction;
import com.finova.backend.model.User;
import com.finova.backend.repository.TransactionRepository;
import com.finova.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AccountService accountService;

    public List<Transaction> getTransactionsByUserId(Long userId) {
        return transactionRepository.findByUserIdOrderByDateDesc(userId);
    }

    @Transactional
    public Transaction createTransaction(Long userId, Long accountId, Transaction transaction) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        transaction.setUser(user);
        
        // Update account balance
        boolean isIncome = "income".equalsIgnoreCase(transaction.getType());
        accountService.updateAccountBalance(accountId, transaction.getAmount(), isIncome);
        
        return transactionRepository.save(transaction);
    }

    public void deleteTransaction(Long transactionId, Long accountId) {
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new RuntimeException("Transaction not found"));
        
        // Reverse account balance
        boolean isIncome = "income".equalsIgnoreCase(transaction.getType());
        accountService.updateAccountBalance(accountId, transaction.getAmount(), !isIncome);
        
        transactionRepository.delete(transaction);
    }
}
