package com.credihub.management.mapper;

import com.credihub.management.dto.request.CreateApplicationRequest;
import com.credihub.management.dto.response.ApplicationResponse;
import com.credihub.management.entity.CreditApplication;
import org.springframework.stereotype.Component;

@Component
public class CreditApplicationMapper {

    public CreditApplication toEntity(CreateApplicationRequest request) {
        CreditApplication application = new CreditApplication();
        application.setDocumentNumber(request.cedula());
        application.setAmount(request.monto());
        application.setTermMonths(request.plazoMeses());
        return application;
    }

    public ApplicationResponse toResponse(CreditApplication application) {
        return new ApplicationResponse(
                application.getId(),
                application.getDocumentNumber(),
                application.getAmount(),
                application.getTermMonths(),
                application.getStatus(),
                application.getComment(),
                application.getCreatedAt(),
                application.getUpdatedAt()
        );
    }
}
