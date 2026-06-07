import React, { useState } from 'react';
import { Box, Typography, Avatar, Chip, Button, IconButton, Tab, Tabs, Divider } from '@mui/material';
import { Favorite, Repeat, PersonAdd, AlternateEmail, CheckCircle, Delete, DoneAll } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { NOTIFICATIONS } from '../data/mockData';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  like: <Favorite sx={{ fontSize: 16, color: '#FF4D6D' }} />,
  retweet: <Repeat sx={{ fontSize: 16, color: '#00E5A0' }} />,
  follow: <PersonAdd sx={{ fontSize: 16, color: '#6C63FF' }} />,
  mention: <AlternateEmail sx={{ fontSize: 16, color: '#FFB830' }} />,
  system: <CheckCircle sx={{ fontSize: 16, color: '#00D4FF' }} />,
};
const TYPE_COLORS: Record<string, string> = {
  like: '#FF4D6D', retweet: '#00E5A0', follow: '#6C63FF', mention: '#FFB830', system: '#00D4FF',
};
const TYPE_BG: Record<string, string> = {
  like: 'rgba(255,77,109,0.1)', retweet: 'rgba(0,229,160,0.1)', follow: 'rgba(108,99,255,0.1)',
  mention: 'rgba(255,184,48,0.1)', system: 'rgba(0,212,255,0.1)',
};

const NotificationsPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [tab, setTab] = useState(0);
  const [notifs, setNotifs] = useState(NOTIFICATIONS);

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })));
  const deleteNotif = (id: string) => setNotifs(n => n.filter(x => x.id !== id));

  const filtered = tab === 0 ? notifs : notifs.filter(n => !n.read);

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Notifications</GradientText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {notifs.filter(n => !n.read).length} unread notifications
          </Typography>
        </Box>
        <Button size="small" startIcon={<DoneAll />} onClick={markAllRead}
          sx={{ borderRadius: '10px', border: '1px solid rgba(108,99,255,0.3)' }}>
          Mark all read
        </Button>
      </Box>

      <Box sx={{
        background: isDark ? 'rgba(18,20,42,0.7)' : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)', borderRadius: '16px',
        border: `1px solid ${isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
        mb: 2, overflow: 'hidden',
      }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}
          sx={{
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.85rem' },
            '& .MuiTabs-indicator': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', height: 3, borderRadius: '3px 3px 0 0' },
          }}>
          <Tab label={`All (${notifs.length})`} />
          <Tab label={`Unread (${notifs.filter(n => !n.read).length})`} />
        </Tabs>
      </Box>

      <GlassCard hover={false} sx={{ overflow: 'hidden' }}>
        <AnimatePresence>
          {filtered.map((notif, i) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.05 }}
            >
              <Box
                sx={{
                  p: 2, display: 'flex', alignItems: 'flex-start', gap: 1.5,
                  background: !notif.read
                    ? isDark ? 'rgba(108,99,255,0.06)' : 'rgba(108,99,255,0.03)'
                    : 'transparent',
                  transition: 'background 0.2s',
                  '&:hover': { background: isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.05)' },
                  cursor: 'pointer',
                }}
              >
                {!notif.read && (
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: '#6C63FF', mt: 1.5, flexShrink: 0, boxShadow: '0 0 6px #6C63FF' }} />
                )}
                <Box sx={{ position: 'relative', flexShrink: 0, ml: notif.read ? 2 : 0 }}>
                  <Avatar sx={{ width: 42, height: 42, background: TYPE_BG[notif.type] || 'rgba(108,99,255,0.1)', color: TYPE_COLORS[notif.type], fontWeight: 700 }}>
                    {notif.avatar}
                  </Avatar>
                  <Box sx={{
                    position: 'absolute', bottom: -2, right: -4,
                    width: 20, height: 20, borderRadius: '50%',
                    background: TYPE_BG[notif.type],
                    border: `2px solid ${isDark ? '#0A0B1E' : '#F0F2FF'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {TYPE_ICONS[notif.type]}
                  </Box>
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: notif.read ? 500 : 700, lineHeight: 1.4, fontSize: '0.85rem' }}>
                    <strong>{notif.user}</strong> {notif.content}
                  </Typography>
                  <Typography variant="caption" sx={{ color: TYPE_COLORS[notif.type], fontWeight: 600, fontSize: '0.72rem' }}>{notif.time}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
                  <Chip
                    label={notif.type.replace('_', ' ')}
                    size="small"
                    sx={{
                      background: TYPE_BG[notif.type], color: TYPE_COLORS[notif.type],
                      fontWeight: 600, fontSize: '0.65rem', height: 20,
                      border: `1px solid ${TYPE_COLORS[notif.type]}30`,
                      textTransform: 'capitalize',
                    }}
                  />
                  <IconButton size="small" onClick={() => deleteNotif(notif.id)} sx={{ color: 'text.secondary', opacity: 0.6, '&:hover': { color: '#FF4D6D', opacity: 1 } }}>
                    <Delete sx={{ fontSize: 16 }} />
                  </IconButton>
                </Box>
              </Box>
              {i < filtered.length - 1 && <Divider sx={{ opacity: 0.3 }} />}
            </motion.div>
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <Box sx={{ p: 6, textAlign: 'center' }}>
            <Typography sx={{ fontSize: '3rem', mb: 2 }}>🔔</Typography>
            <Typography variant="body1" sx={{ fontWeight: 700, mb: 1 }}>All caught up!</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>No notifications to display</Typography>
          </Box>
        )}
      </GlassCard>
    </Box>
  );
};

export default NotificationsPage;
