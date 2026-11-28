
package com.studentmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.studentmanagement.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // Check whether an email already exists
    boolean existsByEmailIgnoreCase(String email);

    // Check whether another student has this email
    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);
}
