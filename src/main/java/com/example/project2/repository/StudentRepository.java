package com.example.project2.repository;

import com.example.project2.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {


    List<Student> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);

    List<Student> findByIdOrNameContainingIgnoreCaseOrEmailContainingIgnoreCase(Long id, String name, String email);
}