import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import {
  AuthGuard,
  AuthProvider,
  LoginPage,
  RegisterPage,
} from '@/features/auth';
import { AppLayout } from './components/AppLayout';
import { HomePage } from './pages/HomePage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AuthGuard requireAuth={false} />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          <Route element={<AuthGuard requireAuth />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;