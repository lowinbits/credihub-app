package com.credihub.management.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum ErrorCode {

    SOLICITUD_NO_ENCONTRADA("Solicitud no encontrada con id %s"),
    SOLICITUD_YA_FINALIZADA("No se puede modificar una solicitud con estado %s"),
    ESTADO_INVALIDO("Estado no válido: %s. Los valores permitidos son: PENDING, APPROVED, REJECTED"),
    ESTADO_DESTINO_INVALIDO("El nuevo estado debe ser APPROVED o REJECTED");

    private final String message;

    public String format(Object... args) {
        return String.format(message, args);
    }
}
