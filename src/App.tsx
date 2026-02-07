import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useStore } from './store';

// Pages
import { LoginPage, SignupPage } from './pages/Auth';
import { OnboardingPage } from './pages/Onboarding';
import { DashboardPage } from './pages/Dashboard';
import { ChatPage } from './pages/Chat';
import { LandingPage } from './pages/LandingPage';
import { Layout } from './components/Layout';

const SettingsPage = () => (
  <div className="glass p-8 rounded-3xl border border-border">
    <h1 className="text-2xl font-bold mb-4">Settings</h1>
    <p className="text-text-secondary">Configure your platform preferences here.</p>
  </div>
);

const ProfilePage = () => (
  <div className="glass p-8 rounded-3xl border border-border">
    <h1 className="text-2xl font-bold mb-4">User Profile</h1>
    <p className="text-text-secondary">Manage your personal account information.</p>
  </div>
);

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useStore(state => state.isAuthenticated);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function App() {
  return (
    <Router>
      <Toaster position="top-right" theme="dark" richColors />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route path="/onboarding" element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        } />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout>
              <DashboardPage />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/chat" element={
          <ProtectedRoute>
            <Layout>
              <ChatPage />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/settings" element={
          <ProtectedRoute>
            <Layout>
              <SettingsPage />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute>
            <Layout>
              <ProfilePage />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="/" element={<LandingPage />} />
      </Routes>
    </Router>
  );
}
