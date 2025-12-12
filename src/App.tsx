import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth';
import { Layout } from '@/components/Layout';
import { Login } from '@/pages/Login';
import { Dashboard } from '@/pages/Dashboard';
import { Avaliacoes } from '@/pages/Avaliacoes';
import { Analytics } from '@/pages/Analytics';
import { Plans } from '@/pages/Plans';

function App() {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  // Verificar se é admin tentando acessar analytics
  const isAdminRoute = location.pathname === '/analytics';
  const isAdmin = user?.email === 'eng.marcelo@cwbcivil.com.br';

  // Proteger rotas admin
  if (isAdminRoute && (!isAuthenticated || !isAdmin)) {
    return <Navigate to="/dashboard" replace />;
  }

  // Redirecionar para login se não autenticado
  if (!isAuthenticated && location.pathname !== '/login') {
    return <Navigate to="/login" replace />;
  }

  // Redirecionar para dashboard se já autenticado e tentar acessar login
  if (isAuthenticated && location.pathname === '/login') {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/avaliacoes" element={<Avaliacoes />} />
              <Route path="/cenarios" element={<Avaliacoes />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/configuracoes" element={<div>Configurações - Em desenvolvimento</div>} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </div>
  );
}

export default App;
