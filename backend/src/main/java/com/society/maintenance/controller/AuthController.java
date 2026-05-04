package com.society.maintenance.controller;

import com.society.maintenance.model.User;
import com.society.maintenance.model.Unit;
import com.society.maintenance.repository.UserRepository;
import com.society.maintenance.repository.UnitRepository;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;
    private final UnitRepository unitRepository;

    public AuthController(UserRepository userRepository, UnitRepository unitRepository) {
        this.userRepository = userRepository;
        this.unitRepository = unitRepository;
    }

    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        User user = new User();
        user.setName(request.name);
        user.setEmail(request.email);
        user.setRole(request.role);
        // Link to unit by flat number
        Optional<Unit> unit = unitRepository.findByUnit(request.flatNumber);
        unit.ifPresent(user::setUnit);
        
        return userRepository.save(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody LoginRequest request) {
        // Simple mock login: find by email (In production, use BCrypt and JWT)
        return userRepository.findAll().stream()
                .filter(u -> u.getEmail().equals(request.email))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public static class RegisterRequest {
        public String name;
        public String email;
        public String password;
        public com.society.maintenance.model.Role role;
        public String flatNumber;
    }

    public static class LoginRequest {
        public String email;
        public String password;
    }
}
