package com.credihub.management.dto.request;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateApplicationRequest(

        @NotBlank(message = "La cédula del solicitante es obligatoria")
        String cedula,

        @NotNull(message = "El monto es obligatorio")
        @DecimalMin(value = "500.0", message = "El monto mínimo es $500")
        @DecimalMax(value = "50000.0", message = "El monto máximo es $50,000")
        Float monto,

        @NotNull(message = "El plazo es obligatorio")
        @Min(value = 6, message = "El plazo mínimo es 6 meses")
        @Max(value = 60, message = "El plazo máximo es 60 meses")
        Integer plazoMeses
) {}
