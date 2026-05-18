package com.credihub.management.service;

import com.credihub.management.dto.request.ChangeStatusRequest;
import com.credihub.management.dto.request.CreateApplicationRequest;
import com.credihub.management.dto.response.ApplicationResponse;
import com.credihub.management.entity.ApplicationStatus;
import com.credihub.management.entity.CreditApplication;
import com.credihub.management.exception.BusinessRuleException;
import com.credihub.management.exception.InvalidRequestException;
import com.credihub.management.exception.ResourceNotFoundException;
import com.credihub.management.mapper.CreditApplicationMapper;
import com.credihub.management.repository.CreditApplicationRepository;
import com.credihub.management.service.impl.CreditApplicationServiceImpl;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;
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
        CreateApplicationRequest request = new CreateApplicationRequest("8-888-8888", 15000.0f, 24);

        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        ApplicationResponse response = new ApplicationResponse(
                1, "8-888-8888", 15000.0f, 24, ApplicationStatus.PENDING, null, null, null
        );

        when(mapper.toEntity(request)).thenReturn(entity);
        when(repository.save(entity)).thenReturn(entity);
        when(mapper.toResponse(entity)).thenReturn(response);

        ApplicationResponse result = service.create(request);

        assertNotNull(result);
        assertEquals(ApplicationStatus.PENDING, result.estado());
        verify(repository).save(entity);
    }

    @Test
    @DisplayName("Buscar por id existente debe retornar la solicitud")
    void buscarPorId_idExistente_retornaSolicitud() {
        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        ApplicationResponse response = new ApplicationResponse(
                1, "8-888-8888", 10000.0f, 12, ApplicationStatus.PENDING, null, null, null
        );

        when(repository.findById(1)).thenReturn(Optional.of(entity));
        when(mapper.toResponse(entity)).thenReturn(response);

        ApplicationResponse result = service.findById(1);

        assertNotNull(result);
        assertEquals(1, result.id());
    }

    @Test
    @DisplayName("Buscar por id inexistente debe lanzar ResourceNotFoundException")
    void buscarPorId_idInexistente_lanzaExcepcion() {
        when(repository.findById(99)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> service.findById(99));
    }

    @Test
    @DisplayName("Listar todas sin filtro de estado debe retornar página completa")
    void listarTodas_sinFiltro_retornaPagina() {
        Pageable pageable = PageRequest.of(0, 10);
        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        ApplicationResponse response = new ApplicationResponse(
                1, "8-888-8888", 10000.0f, 12, ApplicationStatus.PENDING, null, null, null
        );

        Page<CreditApplication> page = new PageImpl<>(List.of(entity));
        when(repository.findAll(pageable)).thenReturn(page);
        when(mapper.toResponse(entity)).thenReturn(response);

        Page<ApplicationResponse> result = service.findAll(null, pageable);

        assertNotNull(result);
        assertEquals(1, result.getTotalElements());
    }

    @Test
    @DisplayName("Listar con filtro de estado válido debe retornar solo solicitudes de ese estado")
    void listarTodas_conFiltroEstado_retornaPagina() {
        Pageable pageable = PageRequest.of(0, 10);
        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.APPROVED);

        ApplicationResponse response = new ApplicationResponse(
                2, "7-777-7777", 20000.0f, 36, ApplicationStatus.APPROVED, "Aprobado", null, null
        );

        Page<CreditApplication> page = new PageImpl<>(List.of(entity));
        when(repository.findByStatus(ApplicationStatus.APPROVED, pageable)).thenReturn(page);
        when(mapper.toResponse(entity)).thenReturn(response);

        Page<ApplicationResponse> result = service.findAll("APPROVED", pageable);

        assertNotNull(result);
        assertEquals(ApplicationStatus.APPROVED, result.getContent().get(0).estado());
    }

    @Test
    @DisplayName("Listar con estado inválido debe lanzar InvalidRequestException")
    void listarTodas_estadoInvalido_lanzaExcepcion() {
        Pageable pageable = PageRequest.of(0, 10);

        assertThrows(InvalidRequestException.class, () -> service.findAll("INVALIDO", pageable));
    }

    @Test
    @DisplayName("Cambiar estado de PENDING a APPROVED debe retornar solicitud actualizada")
    void cambiarEstado_pendingAAprobado_retornaActualizada() {
        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        ApplicationResponse response = new ApplicationResponse(
                1, "8-888-8888", 15000.0f, 24, ApplicationStatus.APPROVED, "Todo correcto", null, null
        );

        when(repository.findById(1)).thenReturn(Optional.of(entity));
        when(repository.save(entity)).thenReturn(entity);
        when(mapper.toResponse(entity)).thenReturn(response);

        ChangeStatusRequest request = new ChangeStatusRequest("APPROVED", "Todo correcto");
        ApplicationResponse result = service.changeStatus(1, request);

        assertNotNull(result);
        assertEquals(ApplicationStatus.APPROVED, result.estado());
        verify(repository).save(entity);
    }

    @Test
    @DisplayName("Cambiar estado de solicitud finalizada debe lanzar BusinessRuleException")
    void cambiarEstado_solicitudFinalizada_lanzaExcepcion() {
        CreditApplication application = new CreditApplication();
        application.setStatus(ApplicationStatus.APPROVED);

        when(repository.findById(1)).thenReturn(Optional.of(application));

        ChangeStatusRequest request = new ChangeStatusRequest("REJECTED", "Intento de cambio inválido");

        assertThrows(BusinessRuleException.class, () -> service.changeStatus(1, request));
    }

    @Test
    @DisplayName("Cambiar estado con id inexistente debe lanzar ResourceNotFoundException")
    void cambiarEstado_idInexistente_lanzaExcepcion() {
        when(repository.findById(99)).thenReturn(Optional.empty());

        ChangeStatusRequest request = new ChangeStatusRequest("APPROVED", "Aprobado");

        assertThrows(ResourceNotFoundException.class, () -> service.changeStatus(99, request));
    }

    @Test
    @DisplayName("Cambiar estado con valor inválido debe lanzar InvalidRequestException")
    void cambiarEstado_estadoInvalido_lanzaExcepcion() {
        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        when(repository.findById(1)).thenReturn(Optional.of(entity));

        ChangeStatusRequest request = new ChangeStatusRequest("DESCONOCIDO", "comentario");

        assertThrows(InvalidRequestException.class, () -> service.changeStatus(1, request));
    }

    @Test
    @DisplayName("Cambiar estado destino a PENDING debe lanzar InvalidRequestException")
    void cambiarEstado_estadoDestinoPending_lanzaExcepcion() {
        CreditApplication entity = new CreditApplication();
        entity.setStatus(ApplicationStatus.PENDING);

        when(repository.findById(1)).thenReturn(Optional.of(entity));

        ChangeStatusRequest request = new ChangeStatusRequest("PENDING", "No debería funcionar");

        assertThrows(InvalidRequestException.class, () -> service.changeStatus(1, request));
    }
}
