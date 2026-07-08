package com.example.project2.controller;

import com.example.project2.entity.Student;
import com.example.project2.repository.StudentRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public List<Student> getAllStudents(@RequestParam(required = false) String search) {
        if (search == null || search.isEmpty()) {
            return studentRepository.findAll();
        }

        try {
            Long searchId = Long.parseLong(search);
            return studentRepository.findByIdOrNameContainingIgnoreCaseOrEmailContainingIgnoreCase(searchId, search, search);
        } catch (NumberFormatException e) {
            return studentRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(search, search);
        }
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Long id, @RequestBody Student studentDetails) {
        Student student = studentRepository.findById(id).orElseThrow();
        student.setName(studentDetails.getName());
        student.setEmail(studentDetails.getEmail());
        return studentRepository.save(student);
    }

    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        studentRepository.deleteById(id);
    }
}