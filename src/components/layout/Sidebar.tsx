import React, { useState } from 'react';
import {
  Box, List, ListItemButton, ListItemIcon, ListItemText,
  Drawer, Typography, Avatar, Chip, Tooltip, Divider, Badge,
} from '@mui/material';
import {
  Dashboard, Twitter, People, Analytics, Notifications,
  Settings, Security, TrendingUp, AutoAwesome, Chat,
  ManageAccounts, ContentPaste, Bookmark, Explore, Mail,
  Logout, ChevronLeft, ChevronRight, Schedule, BarChart,
  AdminPanelSettings, Hub, MonetizationOn, WorkspacePremium,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import GradientText from '../common/GradientText';

const SIDEBAR_WIDTH = 280;
const SIDEBAR_COLLAPSED = 72;

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  gradient?: string;
  roles?: string[];
  section?: string;
}

const NAV_ITEMS: NavItem[] = [
  // Main
  { label: 'Dashboard', icon: <Dashboard />, path: '/dashboard', gradient: 'linear-gradient(135deg,#6C63FF,#00D4FF)', section: 'main' },
  { label: 'Feed', icon: <Twitter />, path: '/feed', gradient: 'linear-gradient(135deg,#00D4FF,#00E5A0)', section: 'main' },
  { label: 'Explore', icon: <Explore />, path: '/explore', gradient: 'linear-gradient(135deg,#FF6B9D,#FFB830)', section: 'main' },
  { label: 'Notifications', icon: <Notifications />, path: '/notifications', badge: 7, gradient: 'linear-gradient(135deg,#FFB830,#FF4D6D)', section: 'main' },
  { label: 'Messages', icon: <Mail />, path: '/messages', badge: 4, gradient: 'linear-gradient(135deg,#6C63FF,#FF6B9D)', section: 'main' },
  { label: 'Bookmarks', icon: <Bookmark />, path: '/bookmarks', gradient: 'linear-gradient(135deg,#9B59B6,#6C63FF)', section: 'main' },
  { label: 'Analytics', icon: <Analytics />, path: '/analytics', gradient: 'linear-gradient(135deg,#00E5A0,#6C63FF)', section: 'analytics' },
  { label: 'Trending', icon: <TrendingUp />, path: '/trending', gradient: 'linear-gradient(135deg,#FF4D6D,#FFB830)', section: 'analytics' },
  { label: 'Scheduled', icon: <Schedule />, path: '/scheduled', gradient: 'linear-gradient(135deg,#00D4FF,#6C63FF)', section: 'analytics' },
  // Admin
  { label: 'User Management', icon: <ManageAccounts />, path: '/users', gradient: 'linear-gradient(135deg,#6C63FF,#9B59B6)', section: 'admin', roles: ['admin', 'super_admin'] },
  { label: 'Content Moderation', icon: <ContentPaste />, path: '/moderation', gradient: 'linear-gradient(135deg,#FF4D6D,#6C63FF)', section: 'admin', roles: ['admin', 'super_admin'] },
  { label: 'Reports', icon: <BarChart />, path: '/reports', gradient: 'linear-gradient(135deg,#FFB830,#00E5A0)', section: 'admin', roles: ['admin', 'super_admin'] },
  { label: 'Revenue', icon: <MonetizationOn />, path: '/revenue', gradient: 'linear-gradient(135deg,#00E5A0,#00D4FF)', section: 'admin', roles: ['admin', 'super_admin'] },
  // Super Admin
  { label: 'System Control', icon: <Hub />, path: '/system', gradient: 'linear-gradient(135deg,#9B59B6,#FF4D6D)', section: 'super', roles: ['super_admin'] },
  { label: 'Security Center', icon: <Security />, path: '/security', gradient: 'linear-gradient(135deg,#FF4D6D,#FFB830)', section: 'super', roles: ['super_admin'] },
  { label: 'Role Management', icon: <AdminPanelSettings />, path: '/roles', gradient: 'linear-gradient(135deg,#6C63FF,#00D4FF)', section: 'super', roles: ['super_admin'] },
  // AI
  { label: 'AI Assistant', icon: <AutoAwesome />, path: '/ai-assistant', gradient: 'linear-gradient(135deg,#6C63FF,#00D4FF,#00E5A0)', section: 'ai' },
  { label: 'AI Insights', icon: <Chat />, path: '/ai-insights', gradient: 'linear-gradient(135deg,#00D4FF,#6C63FF)', section: 'ai' },
  // Bottom
  { label: 'Settings', icon: <Settings />, path: '/settings', gradient: 'linear-gradient(135deg,#8B8FBB,#6C63FF)', section: 'bottom' },
];

const SECTIONS = [
  { key: 'main', label: 'Navigation' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'admin', label: 'Administration', roles: ['admin', 'super_admin'] },
  { key: 'super', label: 'Super Control', roles: ['super_admin'] },
  { key: 'ai', label: 'AI Features' },
  { key: 'bottom', label: '' },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onMobileClose }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, sidebarOpen, toggleSidebar, toggleAiChat } = useStore();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const isCollapsed = !sidebarOpen;

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase();
  const getRoleColor = (role: string) => {
    if (role === 'super_admin') return 'linear-gradient(135deg,#FFB830,#FF4D6D)';
    if (role === 'admin') return 'linear-gradient(135deg,#6C63FF,#00D4FF)';
    return 'linear-gradient(135deg,#00E5A0,#00D4FF)';
  };
  const getRoleLabel = (role: string) => {
    if (role === 'super_admin') return 'Super Admin';
    if (role === 'admin') return 'Admin';
    return 'User';
  };

  const canView = (item: NavItem) => {
    if (!item.roles) return true;
    return item.roles.includes(currentUser?.role || 'user');
  };

  const isActive = (path: string) => location.pathname === path;

  const sidebarContent = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: isCollapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH,
        transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          p: isCollapsed ? 1.5 : 2.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          borderBottom: `1px solid ${isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
          minHeight: 70,
          justifyContent: isCollapsed ? 'center' : 'flex-start',
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '12px',
            background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(108,99,255,0.4)',
            flexShrink: 0,
            cursor: 'pointer',
          }}
          onClick={() => navigate('/dashboard')}
        >
          <Twitter sx={{ color: '#fff', fontSize: 22 }} />
        </Box>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <GradientText
                variant="h6"
                sx={{ fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.2, whiteSpace: 'nowrap' }}
              >
                XAI Platform
              </GradientText>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1, fontSize: '0.65rem' }}>
                AI-Powered Twitter Ecosystem
              </Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* User Profile Mini */}
      <Box
        sx={{
          p: isCollapsed ? 1 : 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          cursor: 'pointer',
          borderBottom: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}`,
          transition: 'background 0.2s',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
          '&:hover': { background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.04)' },
        }}
        onClick={() => navigate('/profile')}
      >
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          badgeContent={
            <Box sx={{
              width: 10, height: 10, borderRadius: '50%', background: '#00E5A0',
              border: '2px solid', borderColor: isDark ? '#0A0B1E' : '#F0F2FF',
            }} />
          }
        >
          <Avatar
            sx={{
              width: 38,
              height: 38,
              background: getRoleColor(currentUser?.role || 'user'),
              fontSize: '0.85rem',
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: '0 2px 10px rgba(108,99,255,0.3)',
            }}
          >
            {getInitials(currentUser?.name || 'U')}
          </Avatar>
        </Badge>
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ minWidth: 0, flex: 1 }}
            >
              <Typography variant="body2" noWrap sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                {currentUser?.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                {currentUser?.verified && <WorkspacePremium sx={{ fontSize: 12, color: '#6C63FF' }} />}
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                  @{currentUser?.username}
                </Typography>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* Nav Items */}
      <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', py: 1 }}>
        {SECTIONS.map((section) => {
          if (section.roles && !section.roles.includes(currentUser?.role || 'user')) return null;
          const items = NAV_ITEMS.filter(item => item.section === section.key && canView(item));
          if (items.length === 0) return null;

          return (
            <Box key={section.key}>
              {section.label && !isCollapsed && (
                <Typography
                  variant="caption"
                  sx={{
                    px: 2.5,
                    py: 1,
                    display: 'block',
                    color: 'text.secondary',
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {section.label}
                </Typography>
              )}
              <List dense disablePadding>
                {items.map((item) => {
                  const active = isActive(item.path);
                  const hovered = hoveredItem === item.path;

                  return (
                    <Tooltip
                      key={item.path}
                      title={isCollapsed ? item.label : ''}
                      placement="right"
                      arrow
                    >
                      <ListItemButton
                        selected={active}
                        onClick={() => {
                          if (item.path === '/ai-assistant') {
                            toggleAiChat();
                          } else {
                            navigate(item.path);
                          }
                          onMobileClose?.();
                        }}
                        onMouseEnter={() => setHoveredItem(item.path)}
                        onMouseLeave={() => setHoveredItem(null)}
                        sx={{
                          mx: 1,
                          mb: 0.25,
                          borderRadius: '12px',
                          px: isCollapsed ? 1.5 : 2,
                          py: 1,
                          justifyContent: isCollapsed ? 'center' : 'flex-start',
                          position: 'relative',
                          overflow: 'hidden',
                          '&.Mui-selected': {
                            background: isDark
                              ? 'rgba(108,99,255,0.15)'
                              : 'rgba(108,99,255,0.1)',
                            borderLeft: 'none',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              left: 0,
                              top: '15%',
                              height: '70%',
                              width: 3,
                              background: item.gradient || 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                              borderRadius: '0 3px 3px 0',
                            },
                          },
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: isCollapsed ? 0 : 36,
                            justifyContent: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              p: 0.75,
                              borderRadius: '10px',
                              background: (active || hovered) ? (item.gradient || 'linear-gradient(135deg,#6C63FF,#00D4FF)') : 'transparent',
                              transition: 'all 0.2s ease',
                              boxShadow: (active || hovered) ? '0 4px 12px rgba(108,99,255,0.3)' : 'none',
                              color: (active || hovered) ? '#fff' : 'text.secondary',
                              '& .MuiSvgIcon-root': {
                                fontSize: 18,
                                transition: 'color 0.2s',
                              },
                            }}
                          >
                            {item.badge ? (
                              <Badge badgeContent={item.badge} color="error" sx={{ '& .MuiBadge-badge': { fontSize: '0.6rem', minWidth: 16, height: 16 } }}>
                                {item.icon}
                              </Badge>
                            ) : item.icon}
                          </Box>
                        </ListItemIcon>
                        <AnimatePresence>
                          {!isCollapsed && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              style={{ flex: 1, overflow: 'hidden' }}
                            >
                              <Typography
                                variant="body2"
                                noWrap
                                sx={{
                                  fontWeight: active ? 700 : 500,
                                  fontSize: '0.875rem',
                                  fontFamily: '"Inter", sans-serif',
                                  color: active ? 'primary.main' : 'text.primary',
                                }}
                              >
                                {item.label}
                              </Typography>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </ListItemButton>
                    </Tooltip>
                  );
                })}
              </List>
              {section.key !== 'bottom' && <Divider sx={{ mx: 2, my: 0.5, opacity: 0.3 }} />}
            </Box>
          );
        })}
      </Box>

      {/* Collapse Toggle & Logout */}
      <Box
        sx={{
          borderTop: `1px solid ${isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
          p: 1,
          display: 'flex',
          flexDirection: isCollapsed ? 'column' : 'row',
          alignItems: 'center',
          gap: 1,
          justifyContent: isCollapsed ? 'center' : 'space-between',
        }}
      >
        <Tooltip title={isCollapsed ? 'Expand' : 'Collapse'} placement="right">
          <Box
            onClick={toggleSidebar}
            sx={{
              cursor: 'pointer',
              p: 1,
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)',
              transition: 'all 0.2s',
              '&:hover': { background: 'rgba(108,99,255,0.15)' },
            }}
          >
            {isCollapsed ? (
              <ChevronRight sx={{ color: 'primary.main', fontSize: 20 }} />
            ) : (
              <ChevronLeft sx={{ color: 'primary.main', fontSize: 20 }} />
            )}
          </Box>
        </Tooltip>
        <Tooltip title="Logout" placement={isCollapsed ? 'right' : 'top'}>
          <Box
            onClick={() => navigate('/login')}
            sx={{
              cursor: 'pointer',
              p: 1,
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isDark ? 'rgba(255,77,109,0.08)' : 'rgba(255,77,109,0.06)',
              transition: 'all 0.2s',
              '&:hover': { background: 'rgba(255,77,109,0.2)' },
            }}
          >
            <Logout sx={{ color: '#FF4D6D', fontSize: 18 }} />
          </Box>
        </Tooltip>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            background: isDark ? 'rgba(10,11,30,0.98)' : 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(30px)',
            borderRight: `1px solid ${isDark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.12)'}`,
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: isCollapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH,
            transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
            background: isDark ? 'rgba(10,11,30,0.95)' : 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(30px)',
            borderRight: `1px solid ${isDark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.12)'}`,
            overflowX: 'hidden',
            boxSizing: 'border-box',
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
