import React, { useState } from 'react';
import {
  AppBar, Toolbar, Box, IconButton, Typography, Avatar,
  InputBase, Badge, Tooltip, Menu, MenuItem, ListItemIcon,
  Divider, Switch, useMediaQuery,
} from '@mui/material';
import {
  Search, Notifications, AutoAwesome, Menu as MenuIcon,
  LightMode, DarkMode, Person, Settings, Logout,
  KeyboardArrowDown, NotificationsActive, WorkspacePremium,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

interface TopbarProps {
  onMobileMenuOpen?: () => void;
}

const Topbar: React.FC<TopbarProps> = ({ onMobileMenuOpen }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { currentUser, themeMode, toggleTheme, notificationCount, toggleAiChat, sidebarOpen } = useStore();
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notifAnchor, setNotifAnchor] = useState<null | HTMLElement>(null);

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase();
  const getRoleColor = (role: string) => {
    if (role === 'super_admin') return 'linear-gradient(135deg,#FFB830,#FF4D6D)';
    if (role === 'admin') return 'linear-gradient(135deg,#6C63FF,#00D4FF)';
    return 'linear-gradient(135deg,#00E5A0,#00D4FF)';
  };

  const sidebarWidth = isMobile ? 0 : (sidebarOpen ? 280 : 72);

  return (
    <AppBar
      position="fixed"
      sx={{
        left: { md: `${sidebarWidth}px` },
        width: { md: `calc(100% - ${sidebarWidth}px)` },
        transition: 'left 0.3s cubic-bezier(0.4,0,0.2,1), width 0.3s cubic-bezier(0.4,0,0.2,1)',
        zIndex: theme.zIndex.drawer - 1,
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 3 }, gap: 2, minHeight: '64px !important' }}>
        {/* Mobile Menu */}
        {isMobile && (
          <IconButton onClick={onMobileMenuOpen} sx={{ color: 'text.primary' }}>
            <MenuIcon />
          </IconButton>
        )}

        {/* Search Bar */}
        <Box
          sx={{
            flex: 1,
            maxWidth: 500,
            position: 'relative',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: '14px',
              background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)',
              border: `1px solid ${searchFocused
                ? 'rgba(108,99,255,0.5)'
                : isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'
                }`,
              transition: 'all 0.2s ease',
              boxShadow: searchFocused ? '0 0 0 3px rgba(108,99,255,0.1)' : 'none',
            }}
          >
            <Search sx={{ color: searchFocused ? 'primary.main' : 'text.secondary', fontSize: 20, transition: 'color 0.2s' }} />
            <InputBase
              placeholder="Search tweets, users, topics..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              sx={{
                flex: 1,
                fontSize: '0.875rem',
                fontFamily: '"Inter", sans-serif',
                '& input': { p: 0 },
              }}
            />
            <AnimatePresence>
              {searchValue && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <Box
                    sx={{
                      px: 1,
                      py: 0.25,
                      borderRadius: '6px',
                      background: 'rgba(108,99,255,0.15)',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      color: 'primary.main',
                      cursor: 'pointer',
                    }}
                  >
                    ⌘K
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
          </Box>
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Action Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          {/* AI Chat Toggle */}
          <Tooltip title="AI Assistant" arrow>
            <IconButton
              onClick={toggleAiChat}
              sx={{
                background: 'linear-gradient(135deg,rgba(108,99,255,0.15),rgba(0,212,255,0.1))',
                border: '1px solid rgba(108,99,255,0.2)',
                color: 'primary.main',
                '&:hover': {
                  background: 'linear-gradient(135deg,rgba(108,99,255,0.25),rgba(0,212,255,0.15))',
                },
              }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <AutoAwesome sx={{ fontSize: 18 }} />
              </motion.div>
            </IconButton>
          </Tooltip>

          {/* Theme Toggle */}
          <Tooltip title={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`} arrow>
            <IconButton onClick={toggleTheme} sx={{ color: 'text.secondary' }}>
              <motion.div
                key={themeMode}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                {themeMode === 'dark' ? (
                  <LightMode sx={{ fontSize: 20, color: '#FFB830' }} />
                ) : (
                  <DarkMode sx={{ fontSize: 20, color: '#6C63FF' }} />
                )}
              </motion.div>
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications" arrow>
            <IconButton
              onClick={(e) => setNotifAnchor(e.currentTarget)}
              sx={{ color: 'text.secondary' }}
            >
              <Badge badgeContent={notificationCount} color="error" max={99}>
                <motion.div
                  animate={notificationCount > 0 ? { rotate: [0, 15, -15, 0] } : {}}
                  transition={{ duration: 0.5, delay: 2, repeat: Infinity, repeatDelay: 5 }}
                  style={{ display: 'flex', alignItems: 'center' }}
                >
                  <NotificationsActive sx={{ fontSize: 22 }} />
                </motion.div>
              </Badge>
            </IconButton>
          </Tooltip>

          {/* User Menu */}
          <Box
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              cursor: 'pointer',
              px: 1.5,
              py: 0.75,
              borderRadius: '12px',
              border: `1px solid ${isDark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)'}`,
              transition: 'all 0.2s',
              ml: 0.5,
              '&:hover': {
                background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.05)',
                borderColor: 'rgba(108,99,255,0.4)',
              },
            }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                background: getRoleColor(currentUser?.role || 'user'),
                fontSize: '0.75rem',
                fontWeight: 700,
                boxShadow: '0 2px 8px rgba(108,99,255,0.3)',
              }}
            >
              {getInitials(currentUser?.name || 'U')}
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2, fontSize: '0.8rem' }}>
                  {currentUser?.name?.split(' ')[0]}
                </Typography>
                {currentUser?.verified && (
                  <WorkspacePremium sx={{ fontSize: 13, color: '#6C63FF' }} />
                )}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', lineHeight: 1 }}>
                {currentUser?.role === 'super_admin' ? '👑 Super Admin' : currentUser?.role === 'admin' ? '⚡ Admin' : '👤 User'}
              </Typography>
            </Box>
            <KeyboardArrowDown sx={{ fontSize: 16, color: 'text.secondary' }} />
          </Box>
        </Box>

        {/* User Dropdown Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{
            paper: {
              sx: {
                mt: 1,
                background: isDark ? 'rgba(18,20,42,0.95)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${isDark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)'}`,
                borderRadius: '16px',
                minWidth: 200,
                boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 32px rgba(108,99,255,0.15)',
              },
            },
          }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{currentUser?.name}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>@{currentUser?.username}</Typography>
          </Box>
          <Divider sx={{ opacity: 0.3 }} />
          <MenuItem onClick={() => { navigate('/profile'); setAnchorEl(null); }}>
            <ListItemIcon><Person sx={{ fontSize: 18, color: 'primary.main' }} /></ListItemIcon>
            <Typography variant="body2">My Profile</Typography>
          </MenuItem>
          <MenuItem onClick={() => { navigate('/settings'); setAnchorEl(null); }}>
            <ListItemIcon><Settings sx={{ fontSize: 18, color: 'text.secondary' }} /></ListItemIcon>
            <Typography variant="body2">Settings</Typography>
          </MenuItem>
          <Box sx={{ px: 2, py: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="body2">Dark Mode</Typography>
            <Switch size="small" checked={themeMode === 'dark'} onChange={toggleTheme} />
          </Box>
          <Divider sx={{ opacity: 0.3 }} />
          <MenuItem onClick={() => { navigate('/login'); setAnchorEl(null); }} sx={{ color: '#FF4D6D' }}>
            <ListItemIcon><Logout sx={{ fontSize: 18, color: '#FF4D6D' }} /></ListItemIcon>
            <Typography variant="body2" color="error">Sign Out</Typography>
          </MenuItem>
        </Menu>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notifAnchor}
          open={Boolean(notifAnchor)}
          onClose={() => setNotifAnchor(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{
            paper: {
              sx: {
                mt: 1,
                background: isDark ? 'rgba(18,20,42,0.95)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                border: `1px solid ${isDark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)'}`,
                borderRadius: '16px',
                minWidth: 320,
                boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.4)' : '0 8px 32px rgba(108,99,255,0.15)',
              },
            },
          }}
        >
          <Box sx={{ px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body1" sx={{ fontWeight: 700 }}>Notifications</Typography>
            <Typography variant="caption" sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }}
              onClick={() => { navigate('/notifications'); setNotifAnchor(null); }}>
              View all
            </Typography>
          </Box>
          <Divider sx={{ opacity: 0.3 }} />
          {[
            { text: 'Elon M. liked your tweet', time: '2m ago', dot: true },
            { text: 'Sam Altman started following you', time: '15m ago', dot: true },
            { text: 'Bill Gates retweeted your post', time: '1h ago', dot: true },
            { text: 'AI flagged 3 posts for review', time: '3h ago', dot: false },
          ].map((n, i) => (
            <MenuItem key={i} sx={{ py: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, width: '100%' }}>
                <Box sx={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: n.dot ? '#6C63FF' : 'transparent',
                  mt: 0.75, flexShrink: 0,
                }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: n.dot ? 600 : 400, lineHeight: 1.3 }}>{n.text}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>{n.time}</Typography>
                </Box>
              </Box>
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
