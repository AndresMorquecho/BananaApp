import { FormEvent, useMemo, useState } from 'react';
import type { Producer, SubmissionData } from '../../types';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import SignaturePad from '../../components/SignaturePad/SignaturePad';
import styles from './FormRenderer.module.css';

interface Props {
  producerId: string;
  formType: 'diagnostico_filtro_sanitario' | 'calendario_agricola_semanal' | 'control_calidad_caja';
  onBack: () => void;
}

export default function FormRenderer({ producerId, formType, onBack }: Props) {
  const { producers, createSubmission } = useAppData();
  const { user } = useAuth();
  const producer = useMemo<Producer | undefined>(() => producers.find((p) => p.id === producerId), [producers, producerId]);

  const [signature, setSignature] = useState<string | undefined>(undefined);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);

  const [data, setData] = useState<any>(() => {
    if (formType === 'diagnostico_filtro_sanitario') {
      return { formType, plantas_muestreadas: 0, hojas_con_estria: 0, hojas_con_necrosis: 0, observaciones: '' };
    }
    if (formType === 'calendario_agricola_semanal') {
      const today = new Date().toISOString().slice(0, 10);
      return { formType, produccion_semanal: 0, actividades_realizadas: '', proximas_actividades: '', fecha_informe: today };
    }
    return { formType, cajas_revisadas: 0, defectos_encontrados: 0, calidad_general: 'Buena', observaciones: '' };
  });

  if (!producer || !user) return <div>Productor no encontrado</div>;

  const requiresSignature = formType === 'diagnostico_filtro_sanitario';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (requiresSignature && !signature) {
      alert('La firma del productor es obligatoria');
      return;
    }
    setSaving(true);
    const sub = createSubmission({
      producer,
      createdBy: user.username,
      data: data as SubmissionData,
      signatureDataUrl: signature,
    });
    setSavedId(sub.id);
    setSaving(false);
  };

  return (
    <div className={styles.container}>
      <button onClick={onBack}>Volver</button>
      <h2>
        {producer.name} — {producer.farmName} ({producer.zone})
      </h2>
      <h3>
        {formType === 'diagnostico_filtro_sanitario' && 'Diagnóstico Filtro Sanitario'}
        {formType === 'calendario_agricola_semanal' && 'Calendario Agrícola Semanal'}
        {formType === 'control_calidad_caja' && 'Control de Calidad de Caja'}
      </h3>
      <form onSubmit={handleSubmit}>
        {formType === 'diagnostico_filtro_sanitario' && (
          <>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Plantas muestreadas</label>
                <input type="number" value={data.plantas_muestreadas} onChange={(e) => setData({ ...data, plantas_muestreadas: Number(e.target.value) })} min={0} required />
              </div>
              <div className={styles.field}>
                <label>Hojas con estría</label>
                <input type="number" value={data.hojas_con_estria} onChange={(e) => setData({ ...data, hojas_con_estria: Number(e.target.value) })} min={0} required />
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Hojas con necrosis</label>
                <input type="number" value={data.hojas_con_necrosis} onChange={(e) => setData({ ...data, hojas_con_necrosis: Number(e.target.value) })} min={0} required />
              </div>
              <div className={styles.field}>
                <label>Observaciones</label>
                <input value={data.observaciones} onChange={(e) => setData({ ...data, observaciones: e.target.value })} />
              </div>
            </div>
          </>
        )}

        {formType === 'calendario_agricola_semanal' && (
          <>
            <div className={styles.field}>
              <label>Producción semanal (cajas)</label>
              <input type="number" value={data.produccion_semanal} onChange={(e) => setData({ ...data, produccion_semanal: Number(e.target.value) })} min={0} required />
            </div>
            <div className={styles.field}>
              <label>Actividades realizadas</label>
              <textarea value={data.actividades_realizadas} onChange={(e) => setData({ ...data, actividades_realizadas: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>Próximas actividades</label>
              <textarea value={data.proximas_actividades} onChange={(e) => setData({ ...data, proximas_actividades: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label>Fecha del informe</label>
              <input type="date" value={data.fecha_informe} onChange={(e) => setData({ ...data, fecha_informe: e.target.value })} required />
            </div>
          </>
        )}

        {formType === 'control_calidad_caja' && (
          <>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Cajas revisadas</label>
                <input type="number" value={data.cajas_revisadas} onChange={(e) => setData({ ...data, cajas_revisadas: Number(e.target.value) })} min={0} required />
              </div>
              <div className={styles.field}>
                <label>Defectos encontrados</label>
                <input type="number" value={data.defectos_encontrados} onChange={(e) => setData({ ...data, defectos_encontrados: Number(e.target.value) })} min={0} required />
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Calidad general</label>
                <select value={data.calidad_general} onChange={(e) => setData({ ...data, calidad_general: e.target.value })}>
                  <option>Excelente</option>
                  <option>Buena</option>
                  <option>Regular</option>
                </select>
              </div>
              <div className={styles.field}>
                <label>Observaciones</label>
                <input value={data.observaciones} onChange={(e) => setData({ ...data, observaciones: e.target.value })} />
              </div>
            </div>
          </>
        )}

        <div className={styles.meta}>
          <div>Fecha/Hora (auto): {new Date().toLocaleString()}</div>
          <div>GPS (simulado al guardar)</div>
        </div>

        {requiresSignature && (
          <div style={{ marginTop: 8 }}>
            <h4>Firma del productor (obligatoria)</h4>
            <SignaturePad onSave={setSignature} />
          </div>
        )}

        <div className={styles.actions}>
          <button type="submit" disabled={saving}>{saving ? 'Guardando...' : 'Guardar (offline)'}</button>
        </div>
      </form>

      {savedId && (
        <div className={styles.meta}>Guardado localmente con ID: {savedId}. Sincronizará al estar ONLINE.</div>
      )}
    </div>
  );
}



