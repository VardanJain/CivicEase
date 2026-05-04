package com.society.maintenance.service;

import com.society.maintenance.model.MaintenanceFee;
import com.society.maintenance.model.User;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@Slf4j
public class NotificationService {

    public void sendInvoiceGeneratedAlert(List<User> users, MaintenanceFee invoice) {
        if (users == null || users.isEmpty()) {
            return;
        }
        for (User user : users) {
             log.info("Simulating Email/SMS to {} ({}): New Maintenance Fee of ${} generated for {}", 
                     user.getName(), user.getEmail(), invoice.getAmount(), invoice.getBillingMonth());
        }
    }
}
