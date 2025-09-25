import { FormEvent, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';

export default function LoginPage({ onLoggedIn }: { onLoggedIn: () => void }) {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const ok = await login(username.trim(), password);
    if (!ok) setError('Usuario o clave incorrectos');
    else onLoggedIn();
  };

  const demoUsers = [
    { username: 'tec1', password: '123', name: 'Ana Campos', role: 'Técnico' },
    { username: 'tec2', password: '123', name: 'Luis Rodríguez', role: 'Técnico' },
    { username: 'super1', password: '123', name: 'María González', role: 'Supervisor' },
    { username: 'admin', password: '123', name: 'Carlos Admin', role: 'Administrador' },
  ];

  const handleDemoLogin = (user: typeof demoUsers[0]) => {
    setUsername(user.username);
    setPassword(user.password);
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logo}>🍌</div>
          <h2 className={styles.title}>BananaApp</h2>
          <p className={styles.subtitle}>Sistema de Gestión Agrícola</p>
        </div>
        
        {error && <div className={styles.error}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>👤 Usuario</label>
            <input 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              placeholder="Ingresa tu usuario"
              required 
            />
          </div>
          <div className={styles.field}>
            <label>🔒 Contraseña</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Ingresa tu contraseña"
              required 
            />
          </div>
          <div className={styles.actions}>
            <button type="submit" className={styles.loginBtn}>
              🚀 Iniciar Sesión
            </button>
          </div>
        </form>
        
        <div className={styles.demoUsers}>
          <h4>👥 Usuarios de Prueba</h4>
          <div className={styles.userList}>
            {demoUsers.map((user) => (
              <div 
                key={user.username}
                className={styles.userItem}
                onClick={() => handleDemoLogin(user)}
              >
                <div className={styles.userInfo}>
                  <div className={styles.userName}>{user.name}</div>
                  <div className={styles.userRole}>{user.role}</div>
                </div>
                <div className={styles.userCredentials}>
                  {user.username}/{user.password}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}



