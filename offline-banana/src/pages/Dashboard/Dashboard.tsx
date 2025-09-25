import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { ReportService } from '../../services/reports';
import ConnectionStatus from '../../components/ConnectionStatus/ConnectionStatus';
import styles from './Dashboard.module.css';

interface Props {
  goToForm: (producerId: string, formType: 'diagnostico_filtro_sanitario' | 'calendario_agricola_semanal' | 'control_calidad_caja') => void;
  goToHistory: () => void;
  onLogout: () => void;
}

export default function Dashboard({ goToForm, goToHistory, onLogout }: Props) {
  const { user } = useAuth();
  const { producers, submissions } = useAppData();
  const stats = ReportService.getStats();

  return (
    <div className="container">
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.userInfo}>
            <h2 className={styles.userName}>¡Hola, {user?.fullName}!</h2>
            <span className={styles.userRole}>{user?.role}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <ConnectionStatus />
          <button className={styles.logoutBtn} onClick={onLogout}>
            🚪 Salir
          </button>
        </div>
      </div>

      {user?.role === 'technician' && (
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>🌱 Productores</h3>
            <div className={styles.list}>
              {producers.map((p) => (
                <div key={p.id} className={styles.item}>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemName}>{p.name}</div>
                    <div className={styles.itemDetails}>
                      🏡 Finca "{p.farmName}" • 📍 {p.zone}
                    </div>
                  </div>
                  <div className={styles.itemActions}>
                    <button 
                      className={`${styles.actionBtn} primary`}
                      onClick={() => goToForm(p.id, 'diagnostico_filtro_sanitario')}
                    >
                      🔍 Diagnóstico
                    </button>
                    <button 
                      className={`${styles.actionBtn} secondary`}
                      onClick={() => goToForm(p.id, 'calendario_agricola_semanal')}
                    >
                      📅 Calendario
                    </button>
                    <button 
                      className={`${styles.actionBtn} success`}
                      onClick={() => goToForm(p.id, 'control_calidad_caja')}
                    >
                      📦 Control Calidad
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>📊 Mis Envíos</h3>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <div className={styles.statValue}>
                  {submissions.filter((s) => s.createdBy === user?.username).length}
                </div>
                <div className={styles.statLabel}>Formularios</div>
              </div>
            </div>
            <button className="primary" onClick={goToHistory}>
              📋 Ver Historial
            </button>
          </div>
        </div>
      )}

      {user?.role === 'supervisor' && (
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Estadísticas</h3>
            <div>Total formularios: {stats.totalSubmissions}</div>
            <div>Diagnóstico: {stats.byFormType.diagnostico_filtro_sanitario}</div>
            <div>Calendario Semanal: {stats.byFormType.calendario_agricola_semanal}</div>
            <div>Control de Caja: {stats.byFormType.control_calidad_caja}</div>
            <div>Producción semanal (cajas): {stats.weeklyProductionBoxes}</div>
          </div>
          <div className={styles.card}>
            <h3>Alertas</h3>
            <div>Formularios pendientes de revisión: {submissions.filter((s) => s.synced).length}</div>
            <button onClick={goToHistory}>Ver historial</button>
          </div>
        </div>
      )}

      {user?.role === 'admin' && (
        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Panel de configuración</h3>
            <p>Gestión simulada de usuarios, catálogos y sincronización.</p>
            <button onClick={goToHistory}>Ver historial</button>
          </div>
        </div>
      )}
    </div>
  );
}



