package com.athukorala.smarthardware.controller;

// File: src/main/java/com/athukorala/smarthardware/controller/AuthController.java

import com.athukorala.smarthardware.model.User;
import com.athukorala.smarthardware.repository.UserRepository;
import com.athukorala.smarthardware.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // ==========================================
    // REGISTER - Create new customer account
    // POST /api/auth/register
    // ==========================================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String fullName = request.get("fullName");
        String password = request.get("password");
        String phone = request.get("phone");
        String address = request.get("address");

        // Check if email already exists
        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Email already registered!"));
        }

        // Create new user
        User user = new User();
        user.setFullName(fullName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password)); // Encrypt password
        user.setPhone(phone);
        user.setAddress(address);
        user.setRole("CUSTOMER");
        user.setAccountStatus("ACTIVE");
        user.setCreatedDate(LocalDateTime.now());
        user.setUpdatedDate(LocalDateTime.now());

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Account created successfully!"));
    }

    // ==========================================
    // LOGIN - Login for all users
    // POST /api/auth/login
    // ==========================================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String password = request.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid email or password!"));
        }

        User user = userOpt.get();

        // Check if account is active
        if (!user.getAccountStatus().equals("ACTIVE")) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Account is disabled. Contact admin."));
        }

        // Check password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid email or password!"));
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());

        // Return token + user info
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("userId", user.getUserId());
        response.put("fullName", user.getFullName());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());
        response.put("message", "Login successful!");

        return ResponseEntity.ok(response);
    }

    // ==========================================
    // GET PROFILE - View user profile
    // GET /api/auth/profile/{userId}
    // ==========================================
    @GetMapping("/profile/{userId}")
    public ResponseEntity<?> getProfile(@PathVariable Long userId) {
        Optional<User> userOpt = userRepository.findById(userId);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();

        Map<String, Object> response = new HashMap<>();
        response.put("userId", user.getUserId());
        response.put("fullName", user.getFullName());
        response.put("email", user.getEmail());
        response.put("phone", user.getPhone());
        response.put("address", user.getAddress());
        response.put("role", user.getRole());
        response.put("accountStatus", user.getAccountStatus());
        response.put("createdDate", user.getCreatedDate());

        return ResponseEntity.ok(response);
    }

    // ==========================================
    // UPDATE PROFILE - Update user details
    // PUT /api/auth/profile/{userId}
    // ==========================================
    @PutMapping("/profile/{userId}")
    public ResponseEntity<?> updateProfile(@PathVariable Long userId,
                                            @RequestBody Map<String, String> request) {
        Optional<User> userOpt = userRepository.findById(userId);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        user.setFullName(request.getOrDefault("fullName", user.getFullName()));
        user.setPhone(request.getOrDefault("phone", user.getPhone()));
        user.setAddress(request.getOrDefault("address", user.getAddress()));
        user.setUpdatedDate(LocalDateTime.now());

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Profile updated successfully!"));
    }

    // ==========================================
    // CHANGE PASSWORD
    // PUT /api/auth/change-password/{userId}
    // ==========================================
    @PutMapping("/change-password/{userId}")
    public ResponseEntity<?> changePassword(@PathVariable Long userId,
                                             @RequestBody Map<String, String> request) {
        Optional<User> userOpt = userRepository.findById(userId);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        String oldPassword = request.get("oldPassword");
        String newPassword = request.get("newPassword");

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Current password is incorrect!"));
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setUpdatedDate(LocalDateTime.now());
        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Password changed successfully!"));
    }
}
