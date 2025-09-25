export type UserRole = 'technician' | 'supervisor' | 'admin';

export interface User {
  username: string;
  password: string;
  fullName: string;
  role: UserRole;
}

export interface Producer {
  id: string;
  name: string;
  farmName: string;
  zone: string;
}

export type FormType =
  | 'diagnostico_filtro_sanitario'
  | 'calendario_agricola_semanal'
  | 'control_calidad_caja';

export interface BaseSubmission {
  id: string;
  formType: FormType;
  producerId: string;
  producerName: string;
  createdAt: string; // ISO
  createdBy: string; // username
  gps: { lat: number; lng: number };
  signatureDataUrl?: string; // base64 png
  synced: boolean;
}

export interface DiagnosticoFiltroSanitarioData {
  plantas_muestreadas: number;
  hojas_con_estria: number;
  hojas_con_necrosis: number;
  observaciones: string;
}

export interface CalendarioAgricolaSemanalData {
  produccion_semanal: number;
  actividades_realizadas: string;
  proximas_actividades: string;
  fecha_informe: string; // yyyy-mm-dd
}

export interface ControlCalidadCajaData {
  cajas_revisadas: number;
  defectos_encontrados: number;
  calidad_general: 'Excelente' | 'Buena' | 'Regular';
  observaciones: string;
}

export type SubmissionData =
  | ({ formType: 'diagnostico_filtro_sanitario' } & DiagnosticoFiltroSanitarioData)
  | ({ formType: 'calendario_agricola_semanal' } & CalendarioAgricolaSemanalData)
  | ({ formType: 'control_calidad_caja' } & ControlCalidadCajaData);

export type Submission = BaseSubmission & SubmissionData;

export interface SyncState {
  online: boolean;
  pendingCount: number;
  syncing: boolean;
}

export interface StatsSummary {
  totalSubmissions: number;
  byFormType: Record<FormType, number>;
  weeklyProductionBoxes: number; // sum of produccion_semanal
  issuesByZone: Record<string, number>; // simple heat map metric
}



