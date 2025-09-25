import { useState } from 'react'
import './App.css'
import { AuthProvider, useAuth } from './context/AuthContext'
import { SyncProvider } from './context/SyncContext'
import { AppDataProvider } from './context/AppDataContext'
import LoginPage from './pages/Login/Login'
import Dashboard from './pages/Dashboard/Dashboard'
import FormRenderer from './pages/Forms/FormRenderer'
import HistoryPage from './pages/History/History'

type Route =
  | { name: 'login' }
  | { name: 'home' }
  | { name: 'form', producerId: string, formType: 'diagnostico_filtro_sanitario' | 'calendario_agricola_semanal' | 'control_calidad_caja' }
  | { name: 'history' };

function InnerApp() {
  const { user, logout } = useAuth();
  const [route, setRoute] = useState<Route>(() => (user ? { name: 'home' } : { name: 'login' }));

  const goHome = () => setRoute({ name: 'home' });

  if (!user) {
    return <LoginPage onLoggedIn={goHome} />
  }

  if (route.name === 'form') {
    return (
      <FormRenderer
        producerId={route.producerId}
        formType={route.formType}
        onBack={goHome}
      />
    )
  }

  if (route.name === 'history') {
    return <HistoryPage onBack={goHome} />
  }

  return (
    <Dashboard
      goToForm={(producerId, formType) => setRoute({ name: 'form', producerId, formType })}
      goToHistory={() => setRoute({ name: 'history' })}
      onLogout={async () => { await logout(); setRoute({ name: 'login' }); }}
    />
  )
}

export default function App() {
  return (
    <AuthProvider>
      <SyncProvider>
        <AppDataProvider>
          <InnerApp />
        </AppDataProvider>
      </SyncProvider>
    </AuthProvider>
  )
}
