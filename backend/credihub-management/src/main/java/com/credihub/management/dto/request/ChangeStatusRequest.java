package com.credihub.management.dto.request;

import jakarta.validation.constraints.NotBlank;

public record ChangeStatusRequest(

        @NotBlank(message = "El nuevo estado es obligatorio")
        String nuevoEstado,

        @NotBlank(message = "El comentario es obligatorio")
        String comentario
) {}
