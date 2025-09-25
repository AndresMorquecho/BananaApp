import { useSync } from '../../context/SyncContext';
import styles from './ConnectionStatus.module.css';

export default function ConnectionStatus() {
  const { online, pendingCount, syncing, toggleOnline, forceSync } = useSync();
  return (
    <div className={styles.status}>
      <div className={`${styles.dot} ${online ? styles.online : styles.offline}`} />
      <span>{online ? 'ONLINE' : 'OFFLINE'}</span>
      <span>| Pendientes: {pendingCount}</span>
      {syncing && <span> | Sincronizando...</span>}
      <div className={styles.actions}>
        <button onClick={toggleOnline}>{online ? 'Ir OFFLINE' : 'Ir ONLINE'}</button>
        <button onClick={forceSync}>Forzar sync</button>
      </div>
    </div>
  );
}



