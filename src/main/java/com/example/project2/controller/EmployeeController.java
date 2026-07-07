package com.example.project2.controller;

// Şunları Ekle/Düzelt:
import com.example.project2.entity.Employee;
import com.example.project2.repository.EmployeeRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173") // React'in varsayılan portuna izin veriyoruz
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    // 1. LİSTELEME VE ARAMA (Backend Filtrelemesi)
    @GetMapping
    public List<com.example.project2.controller.Employee> getAllEmployees(@RequestParam(required = false) String search) {
        if (search == null || search.isEmpty()) {
            return employeeRepository.findAll();
        }
        // Eğer arama parametresi varsa, veritabanında filtreleyip döndür
        return employeeRepository.findByNameContainingIgnoreCase(search);
    }

    // 2. YENİ KAYIT EKLEME
    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        return employeeRepository.save(employee);
    }

    // 3. GÜNCELLEME (Edit)
    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @RequestBody Employee employeeDetails) {
        Employee employee = employeeRepository.findById(id).orElseThrow();
        employee.setName(employeeDetails.getName());
        employee.setEmail(employeeDetails.getEmail());
        return EmployeeRepository.save(employee);
    }

    // 4. SİLME (Delete)
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        EmployeeRepository.deleteById(id);
    }
}