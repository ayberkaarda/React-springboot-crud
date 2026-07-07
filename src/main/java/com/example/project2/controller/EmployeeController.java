package com.example.project2.controller;

import com.example.project2.entity.Employee;
import com.example.project2.repository.EmployeeRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping
    public List<Employee> getAllEmployees(@RequestParam(required = false) String search) {
        if (search == null || search.isEmpty()) {
            return employeeRepository.findAll();
        }

        try {
            // Eğer aranan değer bir sayıya dönüştürülebiliyorsa, ID'yi de sorguya dahil et
            Long searchId = Long.parseLong(search);
            return employeeRepository.findByIdOrNameContainingIgnoreCaseOrEmailContainingIgnoreCase(searchId, search, search);
        } catch (NumberFormatException e) {
            // Eğer sayıya dönüştürülemiyorsa (harf içeriyorsa), sadece isim ve e-postada ara
            return employeeRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(search, search);
        }
    }

    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        return employeeRepository.save(employee);
    }

    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employeeDetails) {
        Employee employee = employeeRepository.findById(id).orElseThrow();
        employee.setName(employeeDetails.getName());
        employee.setEmail(employeeDetails.getEmail());
        return employeeRepository.save(employee);
    }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        employeeRepository.deleteById(id);
    }
}