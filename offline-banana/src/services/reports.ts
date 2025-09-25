import type { Submission } from '../types';
import { StorageService } from './storage';

export interface ReportStats {
  totalSubmissions: number;
  byFormType: {
    diagnostico_filtro_sanitario: number;
    calendario_agricola_semanal: number;
    control_calidad_caja: number;
  };
  weeklyProductionBoxes: number;
  pendingSync: number;
  synced: number;
}

export const ReportService = {
  getStats(): ReportStats {
    const submissions = StorageService.getSubmissions();
    
    const byFormType = {
      diagnostico_filtro_sanitario: 0,
      calendario_agricola_semanal: 0,
      control_calidad_caja: 0,
    };

    let weeklyProductionBoxes = 0;

    submissions.forEach(submission => {
      // Contar por tipo de formulario
      if (submission.formType in byFormType) {
        byFormType[submission.formType as keyof typeof byFormType]++;
      }

      // Calcular producción semanal (simulado)
      if (submission.formType === 'calendario_agricola_semanal') {
        // Simular cajas producidas basado en datos del formulario
        const data = submission as any;
        if (data.cajasProducidas && typeof data.cajasProducidas === 'number') {
          weeklyProductionBoxes += data.cajasProducidas;
        } else {
          // Valor por defecto si no hay datos
          weeklyProductionBoxes += Math.floor(Math.random() * 50) + 10;
        }
      }
    });

    return {
      totalSubmissions: submissions.length,
      byFormType,
      weeklyProductionBoxes,
      pendingSync: submissions.filter(s => !s.synced).length,
      synced: submissions.filter(s => s.synced).length,
    };
  },

  getSubmissionsByDateRange(startDate: Date, endDate: Date): Submission[] {
    const submissions = StorageService.getSubmissions();
    return submissions.filter(submission => {
      const submissionDate = new Date(submission.createdAt);
      return submissionDate >= startDate && submissionDate <= endDate;
    });
  },

  getSubmissionsByUser(username: string): Submission[] {
    const submissions = StorageService.getSubmissions();
    return submissions.filter(submission => submission.createdBy === username);
  },

  getSubmissionsByFormType(formType: string): Submission[] {
    const submissions = StorageService.getSubmissions();
    return submissions.filter(submission => submission.formType === formType);
  },

  getWeeklyReport(): {
    week: string;
    submissions: Submission[];
    stats: ReportStats;
  } {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const weeklySubmissions = this.getSubmissionsByDateRange(startOfWeek, endOfWeek);
    const stats = this.getStats();

    return {
      week: `${startOfWeek.toLocaleDateString()} - ${endOfWeek.toLocaleDateString()}`,
      submissions: weeklySubmissions,
      stats,
    };
  }
};
