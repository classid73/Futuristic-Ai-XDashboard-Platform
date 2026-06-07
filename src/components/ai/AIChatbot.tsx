import React, { useState, useRef, useEffect } from 'react';
import {
  Box, Typography, TextField, IconButton, Avatar,
  Chip, Slide,
} from '@mui/material';
import {
  Close, Send, AutoAwesome, Person,
  Analytics, TrendingUp, People, Security,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { AI_CHAT_RESPONSES } from '../../data/mockData';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const QUICK_ACTIONS = [
  { label: 'Analytics', icon: <Analytics sx={{ fontSize: 14 }} />, key: 'analytics' },
  { label: 'Trending', icon: <TrendingUp sx={{ fontSize: 14 }} />, key: 'trending' },
  { label: 'Users', icon: <People sx={{ fontSize: 14 }} />, key: 'users' },
  { label: 'Content', icon: <Security sx={{ fontSize: 14 }} />, key: 'content' },
];

const AIChatbot: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { aiChatOpen, setAiChatOpen } = useStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'ai',
      content: AI_CHAT_RESPONSES.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    if (lower.includes('analytic') || lower.includes('stats') || lower.includes('data')) return AI_CHAT_RESPONSES.analytics;
    if (lower.includes('trend') || lower.includes('popular') || lower.includes('hot')) return AI_CHAT_RESPONSES.trending;
    if (lower.includes('user') || lower.includes('account') || lower.includes('people')) return AI_CHAT_RESPONSES.users;
    if (lower.includes('content') || lower.includes('moderat') || lower.includes('spam')) return AI_CHAT_RESPONSES.content;
    return `Great question! I'm analyzing your query about "${userMessage}"...\n\n🤖 Based on current platform data:\n• Engagement is trending upward\n• AI systems are operating at 99.2% accuracy\n• Your content is performing above average\n\nWould you like me to generate a detailed report or provide specific recommendations?`;
  };

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 800));

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'ai',
      content: getAIResponse(messageText),
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiMsg]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <AnimatePresence>
      {aiChatOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20, originX: 1, originY: 1 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1400,
            width: 380,
            maxHeight: '75vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              maxHeight: '75vh',
              borderRadius: '24px',
              overflow: 'hidden',
              background: isDark ? 'rgba(10,11,30,0.97)' : 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(108,99,255,0.3)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(108,99,255,0.2)',
            }}
          >
            {/* Header */}
            <Box
              sx={{
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                background: 'linear-gradient(135deg,rgba(108,99,255,0.2),rgba(0,212,255,0.1))',
                borderBottom: '1px solid rgba(108,99,255,0.2)',
              }}
            >
              <Box sx={{ position: 'relative' }}>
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
                  }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    style={{ display: 'flex', alignItems: 'center' }}
                  >
                    <AutoAwesome sx={{ color: '#fff', fontSize: 20 }} />
                  </motion.div>
                </Box>
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -2,
                    right: -2,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: '#00E5A0',
                    border: '2px solid',
                    borderColor: isDark ? '#0A0B1E' : '#fff',
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  XAI Assistant
                </Typography>
                <Typography variant="caption" sx={{ color: '#00E5A0', fontSize: '0.65rem' }}>
                  ● Online · Powered by XAI Model v4.0
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={() => setAiChatOpen(false)}
                sx={{ color: 'text.secondary' }}
              >
                <Close sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {/* Quick Actions */}
            <Box sx={{ px: 2, py: 1, display: 'flex', gap: 0.75, flexWrap: 'wrap', borderBottom: '1px solid rgba(108,99,255,0.1)' }}>
              {QUICK_ACTIONS.map((action) => (
                <Chip
                  key={action.key}
                  label={action.label}
                  icon={action.icon}
                  size="small"
                  onClick={() => sendMessage(action.label)}
                  sx={{
                    background: 'rgba(108,99,255,0.1)',
                    border: '1px solid rgba(108,99,255,0.2)',
                    color: 'primary.main',
                    fontSize: '0.7rem',
                    height: 26,
                    fontWeight: 600,
                    cursor: 'pointer',
                    '&:hover': { background: 'rgba(108,99,255,0.2)' },
                    '& .MuiChip-icon': { color: 'primary.main' },
                  }}
                />
              ))}
            </Box>

            {/* Messages */}
            <Box
              sx={{
                flex: 1,
                overflowY: 'auto',
                p: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
              }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 1,
                      flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                      alignItems: 'flex-end',
                    }}
                  >
                    {msg.role === 'ai' ? (
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <AutoAwesome sx={{ color: '#fff', fontSize: 14 }} />
                      </Box>
                    ) : (
                      <Avatar sx={{ width: 28, height: 28, fontSize: '0.65rem', background: 'linear-gradient(135deg,#FF6B9D,#FFB830)' }}>
                        <Person sx={{ fontSize: 16 }} />
                      </Avatar>
                    )}
                    <Box
                      sx={{
                        maxWidth: '80%',
                        px: 1.5,
                        py: 1,
                        borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        background: msg.role === 'user'
                          ? 'linear-gradient(135deg,#6C63FF,#00D4FF)'
                          : isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.06)',
                        border: msg.role === 'ai' ? '1px solid rgba(108,99,255,0.15)' : 'none',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          fontSize: '0.8rem',
                          lineHeight: 1.5,
                          color: msg.role === 'user' ? '#fff' : 'text.primary',
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {msg.content}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
                      <Box
                        sx={{
                          width: 28, height: 28, borderRadius: '8px',
                          background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        <AutoAwesome sx={{ color: '#fff', fontSize: 14 }} />
                      </Box>
                      <Box
                        sx={{
                          px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px',
                          background: isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.06)',
                          border: '1px solid rgba(108,99,255,0.15)',
                          display: 'flex', gap: 0.5, alignItems: 'center',
                        }}
                      >
                        {[0, 1, 2].map(i => (
                          <motion.div
                            key={i}
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 0.6, delay: i * 0.15, repeat: Infinity }}
                          >
                            <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: '#6C63FF' }} />
                          </motion.div>
                        ))}
                      </Box>
                    </Box>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </Box>

            {/* Input */}
            <Box
              sx={{
                p: 2,
                borderTop: '1px solid rgba(108,99,255,0.15)',
                background: isDark ? 'rgba(108,99,255,0.04)' : 'rgba(108,99,255,0.02)',
              }}
            >
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-end' }}>
                <TextField
                  fullWidth
                  multiline
                  maxRows={3}
                  placeholder="Ask me anything about XAI..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '12px',
                      fontSize: '0.85rem',
                      fontFamily: '"Inter", sans-serif',
                    },
                  }}
                />
                <IconButton
                  onClick={() => sendMessage()}
                  disabled={!input.trim()}
                  sx={{
                    background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                    color: '#fff',
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    flexShrink: 0,
                    boxShadow: '0 4px 15px rgba(108,99,255,0.4)',
                    transition: 'all 0.2s',
                    '&:hover': {
                      background: 'linear-gradient(135deg,#5B53EE,#00BEE6)',
                      transform: 'scale(1.05)',
                    },
                    '&.Mui-disabled': { background: 'rgba(108,99,255,0.2)', color: 'rgba(255,255,255,0.4)' },
                  }}
                >
                  <Send sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', mt: 0.5, display: 'block', textAlign: 'center' }}>
                XAI Model v4.0 · Press Enter to send
              </Typography>
            </Box>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AIChatbot;
