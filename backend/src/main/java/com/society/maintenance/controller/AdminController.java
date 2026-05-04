package com.society.maintenance.controller;

import com.society.maintenance.model.MaintenanceFee;
import com.society.maintenance.repository.MaintenanceFeeRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*") // For development convenience
public class AdminController {

    private final MaintenanceFeeRepository feeRepository;

    public AdminController(MaintenanceFeeRepository feeRepository) {
        this.feeRepository = feeRepository;
    }

    @GetMapping("/invoices")
    public List<MaintenanceFee> getAllInvoices() {
        return feeRepository.findAll();
    }
}
