import { useMemo, useState } from 'react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import styles from './History.module.css';

export default function HistoryPage({ onBack }: { onBack: () => void }) {
  const { submissions, producers } = useAppData();
  const { user } = useAuth();
  const [producerId, setProducerId] = useState<string>('');
  const [date, setDate] = useState<string>('');

  const filtered = useMemo(() => {
    return submissions.filter((s) => {
      if (user?.role === 'technician' && s.createdBy !== user.username) return false;
      if (producerId && s.producerId !== producerId) return false;
      if (date && s.createdAt.slice(0, 10) !== date) return false;
      return true;
    });
  }, [submissions, producerId, date, user]);

  return (
    <div className={styles.container}>
      <button onClick={onBack}>Volver</button>
      <h2>Historial de formularios</h2>
      <div className={styles.filters}>
        <select value={producerId} onChange={(e) => setProducerId(e.target.value)}>
          <option value="">Todos los productores</option>
          {producers.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} - {p.farmName}
            </option>
          ))}
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Formulario</th>
            <th>Productor</th>
            <th>Técnico</th>
            <th>GPS</th>
            <th>Sync</th>
            <th>Firma</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((s) => (
            <tr key={s.id}>
              <td>{new Date(s.createdAt).toLocaleString()}</td>
              <td>{s.formType}</td>
              <td>{s.producerName}</td>
              <td>{s.createdBy}</td>
              <td>{s.gps.lat}, {s.gps.lng}</td>
              <td>{s.synced ? 'Sí' : 'No'}</td>
              <td>{s.signatureDataUrl ? <img className={styles.thumb} src={s.signatureDataUrl} /> : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}



