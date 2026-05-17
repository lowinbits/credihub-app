export const STRINGS = {

  tabs: {
    applications:   'Solicitudes',
    newApplication: 'Nueva',
  },

  applications: {
    title:          'Solicitudes',
    filterAll:      'Todas',
    filterPending:  'Pendientes',
    filterApproved: 'Aprobadas',
    filterRejected: 'Rechazadas',
    btnApprove:     'Aprobar',
    btnReject:      'Rechazar',
    emptyTitle:     'Sin solicitudes',
    emptyMessage:   'No hay solicitudes que coincidan con el filtro seleccionado.',
    errorLoad:      'Error al cargar las solicitudes.',
    toastApproved:  'Solicitud aprobada',
    toastRejected:  'Solicitud rechazada',
    errorStatus:    'Error al cambiar el estado.',
  },

  newApplication: {
    title:          'Nueva Solicitud',
    heroTitle:      'Solicitud de crédito',
    heroSubtitle:   'Completa los datos para enviar tu solicitud. El equipo la revisará en menos de 24 h.',
    cedula: {
      label:       'Cédula del solicitante',
      placeholder: '8-888-8888',
      hint:        'Formato: X-XXX-XXXX o XX-XXXX-XXXX',
    },
    monto: {
      label:       'Monto solicitado',
      placeholder: '15 000',
      hint:        'Entre $500 y $50,000',
    },
    plazoMeses: {
      label:       'Plazo',
      placeholder: '24',
      hint:        'Entre 6 y 60 meses',
    },
    btnSubmit:      'Enviar solicitud',
    btnSubmitting:  'Enviando...',
    successToast:   'Solicitud creada exitosamente.',
    errorToast:     'Error al crear la solicitud.',
  },

  confirmModal: {
    titleApprove:        'Aprobar solicitud',
    titleReject:         'Rechazar solicitud',
    summaryLabelCedula:  'Cédula',
    summaryLabelMonto:   'Monto',
    summaryLabelPlazo:   'Plazo',
    commentLabel:        'Comentario',
    commentPlaceholder:  'Escribe el motivo de la decisión...',
    commentHint:         'Requerido para continuar',
    btnApprove:          'Confirmar aprobación',
    btnReject:           'Confirmar rechazo',
    btnCancel:           'Cancelar',
  },

  errors: {
    required:      'Este campo es obligatorio.',
    patternCedula: 'Formato inválido. Ej: 8-888-8888',
    min:           (min: number) => `El valor mínimo es ${min}.`,
    max:           (max: number) => `El valor máximo es ${max}.`,
    invalidField:  'Campo inválido.',
  },

} as const;
