package com.credihub.management.service;

import com.credihub.management.dto.request.ChangeStatusRequest;
import com.credihub.management.dto.request.CreateApplicationRequest;
import com.credihub.management.dto.response.ApplicationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CreditApplicationService {

    ApplicationResponse create(CreateApplicationRequest request);

    Page<ApplicationResponse> findAll(String status, Pageable pageable);

    ApplicationResponse findById(Integer id);

    ApplicationResponse changeStatus(Integer id, ChangeStatusRequest request);
}
