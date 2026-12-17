import type { RequestCategory, RequestStatus } from "@prisma/client";

export const CATEGORY_LABELS: Record<RequestCategory, string> = {
  CONTRATO_LABORAL: "Contrato laboral",
  CONTRATO_COMERCIAL: "Contrato comercial",
  PERMISOLOGIA: "Permisología",
  LITIGIO: "Caso judicial",
  PREVENCION_RIESGOS: "Prevención de riesgos",
  OTRO: "Otro",
};

export const STATUS_LABELS: Record<RequestStatus, string> = {
  PENDIENTE: "Pendiente",
  EN_PROCESO: "En proceso",
  COMPLETADA: "Completada",
};
