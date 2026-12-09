import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppRoutes } from './routes/AppRoutes';
import { checkBackendHealth } from './services/apiClient';

export function App() {
  useEffect(() => {
    const controller = new AbortController();

    checkBackendHealth(controller.signal)
      .then((data) => {
        console.info('[SkillBridge API] Backend connected:', data);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('[SkillBridge API] Backend connection failed:', error);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
