package com.credihub.management.dto.response;

import com.credihub.management.entity.ApplicationStatus;

import java.time.LocalDateTime;

public record ApplicationResponse(
        Integer id,
        String cedula,
        Float monto,
        Integer plazoMeses,
        ApplicationStatus estado,
        String comentario,
        LocalDateTime creadoEn,
        LocalDateTime actualizadoEn
) {}
