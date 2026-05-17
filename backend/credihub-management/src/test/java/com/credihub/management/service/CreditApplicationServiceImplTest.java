package com.credihub.management.service;

import com.credihub.management.dto.request.ChangeStatusRequest;
import com.credihub.management.dto.request.CreateApplicationRequest;
import com.credihub.management.dto.response.ApplicationResponse;
import com.credihub.management.entity.ApplicationStatus;
import com.credihub.management.entity.CreditApplication;
import com.credihub.management.exception.BusinessRuleException;
import com.credihub.management.mapper.CreditApplicationMapper;
import com.credihub.management.repository.CreditApplicationRepository;
import com.credihub.management.service.impl.CreditApplicationServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CreditApplicationServiceImplTest {

    @Mock
    private CreditApplicationRepository repository;

    @Mock
    private CreditApplicationMapper mapper;

    @InjectMocks
    private CreditApplicationServiceImpl service;

    @Test
    @DisplayName("Crear solicitud válida debe retornar estado PENDING")
    void crear_solicitudValida_retornaPending() {
        // Arrange
        CreateApplicationRequest request = new CreateApplicationRequest("8-888-8888", 15000.0f, 24);

        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        ApplicationResponse response = new ApplicationResponse(
                1, "8-888-8888", 15000.0f, 24, ApplicationStatus.PENDING, null, null, null
        );

        when(mapper.toEntity(request)).thenReturn(entity);
        when(repository.save(entity)).thenReturn(entity);
        when(mapper.toResponse(entity)).thenReturn(response);

        // Act
        ApplicationResponse result = service.create(request);

        // Assert
        assertNotNull(result);
        assertEquals(ApplicationStatus.PENDING, result.estado());
        verify(repository).save(entity);
    }

    @Test
    @DisplayName("Cambiar estado de solicitud finalizada debe lanzar BusinessRuleException")
    void cambiarEstado_solicitudFinalizada_lanzaExcepcion() {
        // Arrange
        CreditApplication application = new CreditApplication();
        application.setStatus(ApplicationStatus.APPROVED);

        when(repository.findById(1)).thenReturn(Optional.of(application));

        ChangeStatusRequest request = new ChangeStatusRequest("REJECTED", "Intento de cambio inválido");

        // Act & Assert
        assertThrows(BusinessRuleException.class,
                () -> service.changeStatus(1, request));
    }
}
