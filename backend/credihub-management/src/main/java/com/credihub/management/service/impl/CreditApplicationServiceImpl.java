package com.credihub.management.service.impl;

import com.credihub.management.dto.request.ChangeStatusRequest;
import com.credihub.management.dto.request.CreateApplicationRequest;
import com.credihub.management.dto.response.ApplicationResponse;
import com.credihub.management.entity.ApplicationStatus;
import com.credihub.management.entity.CreditApplication;
import com.credihub.management.exception.BusinessRuleException;
import com.credihub.management.exception.ErrorCode;
import com.credihub.management.exception.InvalidRequestException;
import com.credihub.management.exception.ResourceNotFoundException;
import com.credihub.management.mapper.CreditApplicationMapper;
import com.credihub.management.repository.CreditApplicationRepository;
import com.credihub.management.service.CreditApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CreditApplicationServiceImpl implements CreditApplicationService {

    private final CreditApplicationRepository repository;
    private final CreditApplicationMapper mapper;

    @Override
    @Transactional
    public ApplicationResponse create(CreateApplicationRequest request) {
        CreditApplication application = mapper.toEntity(request);
        return mapper.toResponse(repository.save(application));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ApplicationResponse> findAll(String status, Pageable pageable) {
        if (status == null || status.isBlank()) {
            return repository.findAll(pageable).map(mapper::toResponse);
        }

        ApplicationStatus applicationStatus = parseStatus(status);
        return repository.findByStatus(applicationStatus, pageable).map(mapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public ApplicationResponse findById(Integer id) {
        return mapper.toResponse(findOrThrow(id));
    }

    @Override
    @Transactional
    public ApplicationResponse changeStatus(Integer id, ChangeStatusRequest request) {
        CreditApplication application = findOrThrow(id);

        if (application.getStatus() != ApplicationStatus.PENDING) {
            throw new BusinessRuleException(
                ErrorCode.SOLICITUD_YA_FINALIZADA.format(application.getStatus())
            );
        }

        ApplicationStatus nuevoEstado = parseStatus(request.nuevoEstado());

        if (nuevoEstado == ApplicationStatus.PENDING) {
            throw new InvalidRequestException(ErrorCode.ESTADO_DESTINO_INVALIDO.format());
        }

        application.setStatus(nuevoEstado);
        application.setComment(request.comentario());

        return mapper.toResponse(repository.save(application));
    }

    private CreditApplication findOrThrow(Integer id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                    ErrorCode.SOLICITUD_NO_ENCONTRADA.format(id)
                ));
    }

    private ApplicationStatus parseStatus(String status) {
        try {
            return ApplicationStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new InvalidRequestException(ErrorCode.ESTADO_INVALIDO.format(status));
        }
    }
}
