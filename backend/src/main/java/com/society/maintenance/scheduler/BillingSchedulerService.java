package com.society.maintenance.scheduler;

import com.society.maintenance.model.MaintenanceFee;
import com.society.maintenance.model.OccupancyStatus;
import com.society.maintenance.model.PaymentStatus;
import com.society.maintenance.model.Unit;
import com.society.maintenance.repository.MaintenanceFeeRepository;
import com.society.maintenance.repository.UnitRepository;
import com.society.maintenance.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class BillingSchedulerService {

    private final UnitRepository unitRepository;
    private final MaintenanceFeeRepository feeRepository;
    private final NotificationService notificationService;

    @Scheduled(cron = "0 0 0 1 * ?")
    @Transactional
    public void generateMonthlyInvoices() {
        log.info("Starting automated maintenance fee generation...");
        
        List<Unit> occupiedUnits = unitRepository.findByOccupancyStatus(OccupancyStatus.OCCUPIED);
        
        LocalDate today = LocalDate.now();
        String currentMonth = today.format(DateTimeFormatter.ofPattern("MMMM yyyy"));
        LocalDate dueDate = today.plusDays(10);
        BigDecimal standardFee = new BigDecimal("1500.00");
        
        List<MaintenanceFee> newInvoices = occupiedUnits.stream().map(unit -> {
            MaintenanceFee fee = new MaintenanceFee();
            fee.setUnit(unit);
            fee.setAmount(standardFee);
            fee.setDueDate(dueDate);
            fee.setStatus(PaymentStatus.UNPAID);
            fee.setBillingMonth(currentMonth);
            return fee;
        }).collect(Collectors.toList());

        feeRepository.saveAll(newInvoices);
        
        for (MaintenanceFee invoice : newInvoices) {
            notificationService.sendInvoiceGeneratedAlert(invoice.getUnit().getUsers(), invoice);
        }
        
        log.info("Successfully generated {} invoices for {}.", newInvoices.size(), currentMonth);
    }
}
