
package com.studentmanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.studentmanagement.exception.StudentNotFoundException;
import com.studentmanagement.entity.Student;
import com.studentmanagement.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student not found with ID: " + id));
    }

    // Save student
    // Save student
    public Student saveStudent(Student student) {

        boolean emailExists;

        if (student.getId() == null) {

            // New student
            emailExists = studentRepository
                    .existsByEmailIgnoreCase(student.getEmail());

        } else {

            // Updating existing student
            emailExists = studentRepository
                    .existsByEmailIgnoreCaseAndIdNot(
                            student.getEmail(),
                            student.getId());
        }

        if (emailExists) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already exists. Please use another email.");
        }

        return studentRepository.save(student);
    }

    // Delete student
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(
                    "Student not found with ID: " + id);
        }

        studentRepository.deleteById(id);
    }
}
