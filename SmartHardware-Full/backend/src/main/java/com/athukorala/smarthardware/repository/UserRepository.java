package com.athukorala.smarthardware.repository;

// File: src/main/java/com/athukorala/smarthardware/repository/UserRepository.java

import com.athukorala.smarthardware.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email (for login)
    Optional<User> findByEmail(String email);

    // Check if email already exists (for registration)
    boolean existsByEmail(String email);

    // Find all users by role
    List<User> findByRole(String role);

    // Find all active users
    List<User> findByAccountStatus(String accountStatus);
}
