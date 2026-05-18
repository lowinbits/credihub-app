package com.credihub.management.repository;

import com.credihub.management.entity.ApplicationStatus;
import com.credihub.management.entity.CreditApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CreditApplicationRepository extends JpaRepository<CreditApplication, Integer> {

    Page<CreditApplication> findByStatus(ApplicationStatus status, Pageable pageable);
}
