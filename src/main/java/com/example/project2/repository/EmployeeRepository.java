package com.example.project2.repository;

import com.example.project2.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {


    List<Employee> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);

    List<Employee> findByIdOrNameContainingIgnoreCaseOrEmailContainingIgnoreCase(Long id, String name, String email);
}