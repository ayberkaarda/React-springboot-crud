package com.example.project2.repository;

import com.example.project2.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    // Backend tarafında isme göre filtreleme yapacak özel metodumuz
    List<Employee> findByNameContainingIgnoreCase(String name);
}