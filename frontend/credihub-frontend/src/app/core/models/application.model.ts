export enum ApplicationStatus {
  PENDING  = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export const STATUS_LABEL: Record<ApplicationStatus, string> = {
  [ApplicationStatus.PENDING]:  'Pendiente',
  [ApplicationStatus.APPROVED]: 'Aprobada',
  [ApplicationStatus.REJECTED]: 'Rechazada',
};

// Coincide exactamente con ApplicationResponse del backend
export interface CreditApplication {
  id:             number;
  cedula:         string;
  monto:          number;
  plazoMeses:     number;
  estado:         ApplicationStatus;
  comentario?:    string;
  creadoEn:       string;
  actualizadoEn:  string;
}

// Respuesta paginada de Spring Data
export interface PageResponse<T> {
  content:        T[];
  totalElements:  number;
  totalPages:     number;
  number:         number;
  size:           number;
}

// Payload para crear solicitud — coincide con CreateApplicationRequest del backend
export interface CreateApplicationRequest {
  cedula:     string;
  monto:      number;
  plazoMeses: number;
}

// Payload para cambiar estado — coincide con ChangeStatusRequest del backend
export interface ChangeStatusRequest {
  nuevoEstado: string;
  comentario:  string;
}
