package com.finova.backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;


@Entity
@Table(name = "budgets")
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private BigDecimal limitAmount;

    @Column(nullable = false)
    private String month; // We can store this as "YYYY-MM" string for simplicity

    public Budget() {}

    public Budget(User user, String category, BigDecimal limitAmount, String month) {
        this.user = user;
        this.category = category;
        this.limitAmount = limitAmount;
        this.month = month;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public BigDecimal getLimitAmount() { return limitAmount; }
    public void setLimitAmount(BigDecimal limitAmount) { this.limitAmount = limitAmount; }
    public String getMonth() { return month; }
    public void setMonth(String month) { this.month = month; }
}
