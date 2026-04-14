package com.finova.backend.controller;

import com.finova.backend.model.Transaction;
import com.finova.backend.security.services.UserDetailsImpl;
import com.finova.backend.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    private Long getUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userDetails.getId();
    }

    @GetMapping
    public ResponseEntity<List<Transaction>> getAllTransactions() {
        List<Transaction> transactions = transactionService.getTransactionsByUserId(getUserId());
        return ResponseEntity.ok(transactions);
    }

    @PostMapping("/account/{accountId}")
    public ResponseEntity<Transaction> createTransaction(@PathVariable Long accountId, @RequestBody Transaction transaction) {
        Transaction createdTransaction = transactionService.createTransaction(getUserId(), accountId, transaction);
        return ResponseEntity.ok(createdTransaction);
    }

    @DeleteMapping("/{transactionId}/account/{accountId}")
    public ResponseEntity<?> deleteTransaction(@PathVariable Long transactionId, @PathVariable Long accountId) {
        transactionService.deleteTransaction(transactionId, accountId);
        return ResponseEntity.ok("Transaction deleted successfully");
    }
}
