import { createContext, useContext, useMemo, useState } from 'react';
import type { Producer, Submission, SubmissionData } from '../types';
import { StorageService } from '../services/storage';
import { GpsService } from '../services/gps';

interface AppDataContextValue {
  producers: Producer[];
  submissions: Submission[];
  reload: () => void;
  createSubmission: (params: {
    producer: Producer;
    createdBy: string;
    data: SubmissionData;
    signatureDataUrl?: string;
  }) => Submission;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export const AppDataProvider = ({ children }: { children: React.ReactNode }) => {
  StorageService.initDefaults();
  const [version, setVersion] = useState(0);

  const reload = () => setVersion((v) => v + 1);

  const value = useMemo<AppDataContextValue>(() => {
    const producers = StorageService.getProducers();
    const submissions = StorageService.getSubmissions();
    return {
      producers,
      submissions,
      reload,
      createSubmission: ({ producer, createdBy, data, signatureDataUrl }) => {
        const id = `sub_${Date.now()}`;
        const createdAt = new Date().toISOString();
        const gps = GpsService.getSimulatedCoords();
        const submission: Submission = {
          id,
          formType: data.formType,
          producerId: producer.id,
          producerName: `${producer.name} - ${producer.farmName}`,
          createdAt,
          createdBy,
          gps,
          signatureDataUrl,
          synced: false,
          ...(data as any),
        };
        StorageService.addSubmission(submission);
        reload();
        return submission;
      },
    };
  }, [version]);

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
};

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData debe usarse dentro de AppDataProvider');
  return ctx;
};



