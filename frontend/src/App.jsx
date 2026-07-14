import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Employes from './pages/Employes';
import Statistiques from './pages/Statistiques';
import Parametres from './pages/Parametres';
import Aide from './pages/Aide';
import Login from './pages/Login';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider } from './context/SettingsContext';
import { AuthProvider, useAuth } from './context/AuthContext';

// Composant pour protéger les routes
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function App() {
  return (
    <ThemeProvider>
      <SettingsProvider>
        <AuthProvider>
          <Routes>
            {/* Route publique - Login */}
            <Route path="/login" element={<Login />} />
            
            {/* Routes protégées */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/employes" element={
              <ProtectedRoute>
                <Layout>
                  <Employes />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/statistiques" element={
              <ProtectedRoute>
                <Layout>
                  <Statistiques />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/parametres" element={
              <ProtectedRoute>
                <Layout>
                  <Parametres />
                </Layout>
              </ProtectedRoute>
            } />
            <Route path="/aide" element={
              <ProtectedRoute>
                <Layout>
                  <Aide />
                </Layout>
              </ProtectedRoute>
            } />
            
            {/* Redirection par défaut */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </SettingsProvider>
    </ThemeProvider>
  );
}

export default App;