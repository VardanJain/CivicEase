package com.society.maintenance.controller;

import com.society.maintenance.model.MaintenanceFee;
import com.society.maintenance.repository.MaintenanceFeeRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/resident")
@CrossOrigin(origins = "*")
public class ResidentController {

    private final MaintenanceFeeRepository feeRepository;

    public ResidentController(MaintenanceFeeRepository feeRepository) {
        this.feeRepository = feeRepository;
    }

    @GetMapping("/unit/{unitId}/invoices")
    public List<MaintenanceFee> getUnitInvoices(@PathVariable Long unitId) {
        // In a real app, you'd filter by unitId. For now, we return all or mock the logic.
        return feeRepository.findAll(); 
    }
    
    @PostMapping("/pay/{invoiceId}")
    public void payInvoice(@PathVariable Long invoiceId) {
        feeRepository.findById(invoiceId).ifPresent(fee -> {
            fee.setStatus(com.society.maintenance.model.PaymentStatus.PAID);
            feeRepository.save(fee);
        });
    }
}
