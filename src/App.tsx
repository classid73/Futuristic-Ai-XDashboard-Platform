import React, { useMemo, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { getTheme } from './theme/theme';
import { useStore } from './store/useStore';
import MainLayout from './components/layout/MainLayout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import FeedPage from './pages/FeedPage';
import AnalyticsPage from './pages/AnalyticsPage';
import NotificationsPage from './pages/NotificationsPage';
import MessagesPage from './pages/MessagesPage';
import UsersPage from './pages/UsersPage';
import ModerationPage from './pages/ModerationPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import {
  ExplorePage, TrendingPage, BookmarksPage, ScheduledPage,
  ReportsPage, RevenuePage, SystemPage, SecurityPage, RolesPage, AIInsightsPage,
} from './pages/GenericPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

function AppWithTheme() {
  const { themeMode, currentUser } = useStore();
  const theme = useMemo(() => getTheme(themeMode), [themeMode]);

  const isAuthenticated = !!currentUser;

  const router = createBrowserRouter([
    {
      path: '/login',
      element: <LoginPage />,
    },
    {
      path: '/',
      element: isAuthenticated ? <MainLayout /> : <Navigate to="/login" replace />,
      children: [
        { index: true, element: <Navigate to="/dashboard" replace /> },
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'feed', element: <FeedPage /> },
        { path: 'explore', element: <ExplorePage /> },
        { path: 'notifications', element: <NotificationsPage /> },
        { path: 'messages', element: <MessagesPage /> },
        { path: 'bookmarks', element: <BookmarksPage /> },
        { path: 'analytics', element: <AnalyticsPage /> },
        { path: 'trending', element: <TrendingPage /> },
        { path: 'scheduled', element: <ScheduledPage /> },
        { path: 'users', element: <UsersPage /> },
        { path: 'moderation', element: <ModerationPage /> },
        { path: 'reports', element: <ReportsPage /> },
        { path: 'revenue', element: <RevenuePage /> },
        { path: 'system', element: <SystemPage /> },
        { path: 'security', element: <SecurityPage /> },
        { path: 'roles', element: <RolesPage /> },
        { path: 'ai-insights', element: <AIInsightsPage /> },
        { path: 'profile', element: <ProfilePage /> },
        { path: 'settings', element: <SettingsPage /> },
        { path: '*', element: <Navigate to="/dashboard" replace /> },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/login" replace />,
    },
  ]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={router} />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: themeMode === 'dark' ? 'rgba(18,20,42,0.95)' : 'rgba(255,255,255,0.95)',
            color: themeMode === 'dark' ? '#E8EAFF' : '#1A1B3E',
            border: '1px solid rgba(108,99,255,0.3)',
            borderRadius: '12px',
            backdropFilter: 'blur(20px)',
            fontFamily: '"Inter", sans-serif',
          },
          success: { iconTheme: { primary: '#00E5A0', secondary: '#fff' } },
          error: { iconTheme: { primary: '#FF4D6D', secondary: '#fff' } },
        }}
      />
    </ThemeProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppWithTheme />
    </QueryClientProvider>
  );
}

export default App;
