import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SituationProvider } from './context/SituationContext';
import { StorageProvider } from './context/StorageContext';
import { BlackHoleProvider } from './context/BlackHoleContext';

import MainLayout from './layouts/MainLayout';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DocumentsVault from './pages/DocumentsVault';
import ChatHub from './pages/ChatHub';
import Settings from './pages/Settings';
import Team from './pages/Team';

function App() {
  return (
    <StorageProvider>
      <SituationProvider>
        <BlackHoleProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Splash />} />
              <Route path="/auth/login" element={<Login />} />

              {/* Protected Routes wrapped in MainLayout */}
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/documents" element={<DocumentsVault />} />
                <Route path="/chat" element={<ChatHub />} />
                <Route path="/team" element={<Team />} />
                <Route path="/settings" element={<Settings />} />
              </Route>

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </BlackHoleProvider>
      </SituationProvider>
    </StorageProvider>
  );
}

export default App;
