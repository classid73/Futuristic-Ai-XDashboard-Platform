import React, { useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { useStore } from '../../store/useStore';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import AIChatbot from '../ai/AIChatbot';
import RightPanel from './RightPanel';

const MainLayout: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { sidebarOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = sidebarOpen ? 280 : 72;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        background: isDark
          ? 'radial-gradient(ellipse at 20% 50%, rgba(108,99,255,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0,212,255,0.04) 0%, transparent 50%), #0A0B1E'
          : 'radial-gradient(ellipse at 20% 50%, rgba(108,99,255,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(0,212,255,0.03) 0%, transparent 50%), #F0F2FF',
      }}
    >
      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          ml: { md: `${sidebarWidth}px` },
          transition: 'margin-left 0.3s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* Topbar */}
        <Topbar onMobileMenuOpen={() => setMobileOpen(true)} />

        <Toolbar sx={{ minHeight: '64px !important' }} />

        {/* Content */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              flex: 1,
              overflowY: 'auto',
              overflowX: 'hidden',
              p: { xs: 2, md: 3 },
              minWidth: 0,
            }}
          >
            <Outlet />
          </Box>

          {/* Right Panel - hidden on small screens */}
          <RightPanel />
        </Box>
      </Box>

      {/* AI Chatbot */}
      <AIChatbot />
    </Box>
  );
};

export default MainLayout;
