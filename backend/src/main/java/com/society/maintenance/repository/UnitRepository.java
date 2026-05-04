package com.society.maintenance.repository;

import com.society.maintenance.model.Unit;
import com.society.maintenance.model.OccupancyStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

import java.util.Optional;

@Repository
public interface UnitRepository extends JpaRepository<Unit, Long> {
    List<Unit> findByOccupancyStatus(OccupancyStatus status);
    Optional<Unit> findByUnit(String unit);
}
