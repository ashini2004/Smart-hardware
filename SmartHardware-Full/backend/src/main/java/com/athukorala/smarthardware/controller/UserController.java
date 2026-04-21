package com.athukorala.smarthardware.controller;

// File: src/main/java/com/athukorala/smarthardware/controller/UserController.java
// CRUD operations for Admin to manage all users

import com.athukorala.smarthardware.model.User;
import com.athukorala.smarthardware.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // ==========================================
    // GET ALL USERS (Admin only)
    // GET /api/users
    // ==========================================
    @GetMapping
    public ResponseEntity<?> getAllUsers() {
        List<User> users = userRepository.findAll();
        List<Map<String, Object>> result = new ArrayList<>();

        for (User user : users) {
            Map<String, Object> u = new HashMap<>();
            u.put("userId", user.getUserId());
            u.put("fullName", user.getFullName());
            u.put("email", user.getEmail());
            u.put("phone", user.getPhone());
            u.put("address", user.getAddress());
            u.put("role", user.getRole());
            u.put("accountStatus", user.getAccountStatus());
            u.put("createdDate", user.getCreatedDate());
            result.add(u);
        }

        return ResponseEntity.ok(result);
    }

    // ==========================================
    // GET SINGLE USER BY ID (Admin only)
    // GET /api/users/{id}
    // ==========================================
    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        Optional<User> userOpt = userRepository.findById(id);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        Map<String, Object> result = new HashMap<>();
        result.put("userId", user.getUserId());
        result.put("fullName", user.getFullName());
        result.put("email", user.getEmail());
        result.put("phone", user.getPhone());
        result.put("address", user.getAddress());
        result.put("role", user.getRole());
        result.put("accountStatus", user.getAccountStatus());
        result.put("createdDate", user.getCreatedDate());

        return ResponseEntity.ok(result);
    }

    // ==========================================
    // CREATE USER (Admin creates Staff/Admin)
    // POST /api/users
    // ==========================================
    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody Map<String, String> request) {
        String email = request.get("email");

        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Email already exists!"));
        }

        User user = new User();
        user.setFullName(request.get("fullName"));
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.get("password")));
        user.setPhone(request.get("phone"));
        user.setAddress(request.get("address"));
        user.setRole(request.getOrDefault("role", "CUSTOMER"));
        user.setAccountStatus("ACTIVE");
        user.setCreatedDate(LocalDateTime.now());
        user.setUpdatedDate(LocalDateTime.now());

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "User created successfully!"));
    }

    // ==========================================
    // UPDATE USER (Admin updates any user)
    // PUT /api/users/{id}
    // ==========================================
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id,
                                         @RequestBody Map<String, String> request) {
        Optional<User> userOpt = userRepository.findById(id);

        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        if (request.containsKey("fullName")) user.setFullName(request.get("fullName"));
        if (request.containsKey("phone")) user.setPhone(request.get("phone"));
        if (request.containsKey("address")) user.setAddress(request.get("address"));
        if (request.containsKey("role")) user.setRole(request.get("role"));
        if (request.containsKey("accountStatus")) user.setAccountStatus(request.get("accountStatus"));
        if (request.containsKey("password")) {
            user.setPassword(passwordEncoder.encode(request.get("password")));
        }
        user.setUpdatedDate(LocalDateTime.now());

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "User updated successfully!"));
    }

    // ==========================================
    // DELETE USER (Admin only)
    // DELETE /api/users/{id}
    // ==========================================
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        userRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "User deleted successfully!"));
    }
}
