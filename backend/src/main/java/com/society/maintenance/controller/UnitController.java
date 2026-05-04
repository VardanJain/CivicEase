package com.society.maintenance.controller;

import com.society.maintenance.model.Unit;
import com.society.maintenance.repository.UnitRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/units")
@CrossOrigin(origins = "*")
public class UnitController {

    private final UnitRepository unitRepository;

    public UnitController(UnitRepository unitRepository) {
        this.unitRepository = unitRepository;
    }

    @GetMapping
    public List<Unit> getAllUnits() {
        return unitRepository.findAll();
    }

    @PostMapping
    public Unit addUnit(@RequestBody Unit unit) {
        return unitRepository.save(unit);
    }

    @DeleteMapping("/{id}")
    public void deleteUnit(@PathVariable Long id) {
        unitRepository.deleteById(id);
    }
}
