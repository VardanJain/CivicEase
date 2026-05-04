package com.society.maintenance.repository;

import com.society.maintenance.model.MaintenanceFee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MaintenanceFeeRepository extends JpaRepository<MaintenanceFee, Long> {
}
