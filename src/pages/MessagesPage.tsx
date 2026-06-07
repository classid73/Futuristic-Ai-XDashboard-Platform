import React, { useState, useRef, useEffect } from 'react';
import { Box, Typography, Avatar, TextField, IconButton, Badge, Divider } from '@mui/material';
import { Send, Search, AutoAwesome } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { MESSAGES } from '../data/mockData';
import { useStore } from '../store/useStore';

const MessagesPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { currentUser } = useStore();
  const [activeChat, setActiveChat] = useState(MESSAGES[0]);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, from: 'them', text: 'The new dashboard looks incredible! 🔥', time: '2m' },
    { id: 2, from: 'me', text: 'Thanks! We spent weeks on the UI. Really happy with the glassmorphism effects', time: '1m' },
    { id: 3, from: 'them', text: 'The AI integration is next level. Can you show me the moderation panel?', time: '30s' },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { id: Date.now(), from: 'me', text: input, time: 'now' }]);
    setInput('');
    setTimeout(() => {
      setMessages(m => [...m, { id: Date.now() + 1, from: 'them', text: 'That sounds amazing! ✨', time: 'now' }]);
    }, 1200);
  };

  return (
    <Box sx={{ height: 'calc(100vh - 130px)', display: 'flex', gap: 2 }}>
      {/* Conversations */}
      <GlassCard hover={false} sx={{ width: 300, flexShrink: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Box sx={{ p: 2, borderBottom: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}` }}>
          <GradientText variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>Messages</GradientText>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.75, borderRadius: '10px', background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.05)', border: '1px solid rgba(108,99,255,0.15)' }}>
            <Search sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>Search messages...</Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {MESSAGES.map((msg) => (
            <Box
              key={msg.id}
              onClick={() => setActiveChat(msg)}
              sx={{
                p: 1.5, display: 'flex', gap: 1.5, cursor: 'pointer', transition: 'background 0.2s',
                background: activeChat.id === msg.id ? (isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.07)') : 'transparent',
                '&:hover': { background: isDark ? 'rgba(108,99,255,0.07)' : 'rgba(108,99,255,0.05)' },
              }}
            >
              <Badge badgeContent={msg.unread || undefined} color="error" max={9}>
                <Box sx={{ position: 'relative' }}>
                  <Avatar sx={{ width: 40, height: 40, background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', fontWeight: 700, fontSize: '0.85rem' }}>
                    {msg.user.name[0]}
                  </Avatar>
                  {msg.online && (
                    <Box sx={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', background: '#00E5A0', border: '2px solid', borderColor: isDark ? '#0A0B1E' : '#fff' }} />
                  )}
                </Box>
              </Badge>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ fontWeight: msg.unread ? 700 : 500, fontSize: '0.82rem' }} noWrap>{msg.user.name}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', flexShrink: 0 }}>{msg.time}</Typography>
                </Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem', display: 'block', fontWeight: msg.unread ? 600 : 400 }} noWrap>
                  {msg.lastMessage}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </GlassCard>

      {/* Chat Area */}
      <GlassCard hover={false} sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, borderBottom: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}` }}>
          <Box sx={{ position: 'relative' }}>
            <Avatar sx={{ width: 40, height: 40, background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', fontWeight: 700 }}>
              {activeChat.user.name[0]}
            </Avatar>
            {activeChat.online && <Box sx={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderRadius: '50%', background: '#00E5A0', border: '2px solid', borderColor: isDark ? '#0A0B1E' : '#fff' }} />}
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{activeChat.user.name}</Typography>
            <Typography variant="caption" sx={{ color: activeChat.online ? '#00E5A0' : 'text.secondary', fontSize: '0.7rem' }}>
              {activeChat.online ? '● Online' : '○ Offline'}
            </Typography>
          </Box>
          <Box sx={{ ml: 'auto', display: 'flex', gap: 0.5 }}>
            <IconButton size="small" sx={{ color: 'primary.main' }}><AutoAwesome sx={{ fontSize: 18 }} /></IconButton>
          </Box>
        </Box>

        {/* Messages */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Box sx={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start', gap: 1 }}>
                {msg.from === 'them' && (
                  <Avatar sx={{ width: 28, height: 28, background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', fontSize: '0.65rem', flexShrink: 0 }}>
                    {activeChat.user.name[0]}
                  </Avatar>
                )}
                <Box sx={{
                  maxWidth: '70%', px: 2, py: 1,
                  borderRadius: msg.from === 'me' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  background: msg.from === 'me'
                    ? 'linear-gradient(135deg,#6C63FF,#00D4FF)'
                    : isDark ? 'rgba(108,99,255,0.12)' : 'rgba(108,99,255,0.08)',
                  border: msg.from === 'them' ? '1px solid rgba(108,99,255,0.15)' : 'none',
                }}>
                  <Typography variant="body2" sx={{ fontSize: '0.85rem', color: msg.from === 'me' ? '#fff' : 'text.primary', lineHeight: 1.5 }}>
                    {msg.text}
                  </Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.65rem', color: msg.from === 'me' ? 'rgba(255,255,255,0.7)' : 'text.secondary', display: 'block', mt: 0.25 }}>
                    {msg.time}
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          ))}
          <div ref={endRef} />
        </Box>

        {/* Input */}
        <Box sx={{ p: 2, borderTop: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}`, display: 'flex', gap: 1, alignItems: 'flex-end' }}>
          <TextField
            fullWidth multiline maxRows={4}
            placeholder="Type a message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            size="small"
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '14px', fontSize: '0.875rem' } }}
          />
          <IconButton
            onClick={send}
            disabled={!input.trim()}
            sx={{
              background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
              color: '#fff', width: 42, height: 42, borderRadius: '12px', flexShrink: 0,
              boxShadow: '0 4px 15px rgba(108,99,255,0.4)',
              '&:hover': { transform: 'scale(1.05)' },
              '&.Mui-disabled': { background: 'rgba(108,99,255,0.2)', color: 'rgba(255,255,255,0.4)' },
            }}
          >
            <Send sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </GlassCard>
    </Box>
  );
};

export default MessagesPage;
