import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import enUS from 'antd/locale/en_US';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/auth/AuthProvider';
import { ProgrammeProvider } from '@/contexts/ProgrammeContext';
import App from '@/App';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider locale={enUS}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ProgrammeProvider>
            <App />
          </ProgrammeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
