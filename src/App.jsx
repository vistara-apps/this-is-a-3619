import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { Toaster } from './components/ui/toaster'
import AppShell from './components/layout/AppShell'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import IdeationPage from './pages/IdeationPage'
import DraftingPage from './pages/DraftingPage'
import SchedulerPage from './pages/SchedulerPage'
import SettingsPage from './pages/SettingsPage'
import ProtectedRoute from './components/auth/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-background">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          
          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <AppShell>
                <DashboardPage />
              </AppShell>
            </ProtectedRoute>
          } />
          <Route path="/ideation" element={
            <ProtectedRoute>
              <AppShell>
                <IdeationPage />
              </AppShell>
            </ProtectedRoute>
          } />
          <Route path="/drafting" element={
            <ProtectedRoute>
              <AppShell>
                <DraftingPage />
              </AppShell>
            </ProtectedRoute>
          } />
          <Route path="/scheduler" element={
            <ProtectedRoute>
              <AppShell>
                <SchedulerPage />
              </AppShell>
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <AppShell>
                <SettingsPage />
              </AppShell>
            </ProtectedRoute>
          } />
        </Routes>
        <Toaster />
      </div>
    </AuthProvider>
  )
}

export default App