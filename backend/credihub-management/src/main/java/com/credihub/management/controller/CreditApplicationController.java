package com.credihub.management.controller;

import com.credihub.management.dto.request.ChangeStatusRequest;
import com.credihub.management.dto.request.CreateApplicationRequest;
import com.credihub.management.dto.response.ApplicationResponse;
import com.credihub.management.service.CreditApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/applications")
@RequiredArgsConstructor
public class CreditApplicationController {

    private final CreditApplicationService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApplicationResponse create(@Valid @RequestBody CreateApplicationRequest request) {
        return service.create(request);
    }

    @GetMapping
    public Page<ApplicationResponse> findAll(
            @RequestParam(required = false) String status,
            @ParameterObject @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return service.findAll(status, pageable);
    }

    @GetMapping("/{id}")
    public ApplicationResponse findById(@PathVariable Integer id) {
        return service.findById(id);
    }

    @PatchMapping("/{id}/status")
    public ApplicationResponse changeStatus(
            @PathVariable Integer id,
            @Valid @RequestBody ChangeStatusRequest request) {
        return service.changeStatus(id, request);
    }
}
