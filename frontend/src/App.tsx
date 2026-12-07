/**
 * ============================================================================
 * ARCHIVO: App.tsx
 * PROPÓSITO: Configuración central de Rutas del Sistema de Reservas
 * ============================================================================
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RutasProtegidas from './components/RutasProtegidas';
import Home from './pages/Home';
import Login from './pages/Login';
import Registro from './pages/Registro';
import PanelAdmin from './pages/PanelAdmin';
import Perfil from './pages/Perfil';
import Dashboard from './pages/Dashboard';
import SolicitarRecuperacion from './pages/SolicitarRecuperacion';
import ResetPassword from './pages/ResetPassword';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Página Principal Pública (Landing Page con Hero, Canchas y Servicios) */}
        <Route path="/" element={<Home />} />

        {/* 2. Rutas Públicas de Autenticación */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/solicitar-recuperacion" element={<SolicitarRecuperacion />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* 3. Rutas Privadas (Protegidas por AuthContext y envueltas con el Sidebar del Panel) */}
        <Route element={<RutasProtegidas />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/panel-admin" element={<PanelAdmin />} />
          <Route path="/perfil" element={<Perfil />} />
        </Route>

        {/* 4. Redirección por defecto ante rutas desconocidas */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
