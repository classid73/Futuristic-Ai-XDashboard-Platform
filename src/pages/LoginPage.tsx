import React, { useState } from 'react';
import {
  Box, Typography, TextField, Button, Chip,
  FormControlLabel, Checkbox, Divider, IconButton, InputAdornment,
} from '@mui/material';
import {
  Twitter, AutoAwesome, Visibility, VisibilityOff,
  AdminPanelSettings, Person, SupervisedUserCircle,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { MOCK_USERS as USERS } from '../data/mockData';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';

const LoginPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { setCurrentUser, themeMode, toggleTheme } = useStore();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('alex@xai.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (roleIndex?: number) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const user = USERS[roleIndex ?? 0];
    setCurrentUser(user);
    setLoading(false);
    navigate('/dashboard');
  };

  const roleCards = [
    {
      role: 'Super Admin',
      description: 'Full system control & analytics',
      icon: <AdminPanelSettings />,
      gradient: 'linear-gradient(135deg,#FFB830,#FF4D6D)',
      email: 'alex@xai.com',
      index: 0,
    },
    {
      role: 'Admin',
      description: 'User management & moderation',
      icon: <SupervisedUserCircle />,
      gradient: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
      email: 'jordan@xai.com',
      index: 1,
    },
    {
      role: 'User',
      description: 'Standard platform access',
      icon: <Person />,
      gradient: 'linear-gradient(135deg,#00E5A0,#00D4FF)',
      email: 'sarah@example.com',
      index: 2,
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: isDark
          ? 'radial-gradient(ellipse at 0% 100%, rgba(108,99,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at 100% 0%, rgba(0,212,255,0.1) 0%, transparent 50%), #0A0B1E'
          : 'radial-gradient(ellipse at 0% 100%, rgba(108,99,255,0.08) 0%, transparent 50%), radial-gradient(ellipse at 100% 0%, rgba(0,212,255,0.05) 0%, transparent 50%), #F0F2FF',
        p: 2,
      }}
    >
      {/* Animated Background Orbs */}
      {[
        { left: '-10%', top: '20%', gradient: 'radial-gradient(circle, rgba(108,99,255,0.15), transparent)', size: 400 },
        { right: '-5%', bottom: '20%', gradient: 'radial-gradient(circle, rgba(0,212,255,0.1), transparent)', size: 300 },
        { left: '40%', top: '-10%', gradient: 'radial-gradient(circle, rgba(255,107,157,0.08), transparent)', size: 350 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: orb.left,
            right: (orb as any).right,
            top: orb.top,
            bottom: (orb as any).bottom,
            width: orb.size,
            height: orb.size,
            background: orb.gradient,
            borderRadius: '50%',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Theme Toggle */}
      <Box sx={{ position: 'absolute', top: 24, right: 24 }}>
        <IconButton onClick={toggleTheme} sx={{ color: 'text.secondary' }}>
          {themeMode === 'dark' ? '☀️' : '🌙'}
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', gap: 4, width: '100%', maxWidth: 1100, alignItems: 'center', flexDirection: { xs: 'column', lg: 'row' } }}>
        {/* Left Side - Branding */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ flex: 1, maxWidth: 480 }}
        >
          <Box sx={{ mb: 4 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '20px',
                background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 3,
                boxShadow: '0 8px 30px rgba(108,99,255,0.4)',
              }}
            >
              <Twitter sx={{ color: '#fff', fontSize: 34 }} />
            </Box>
            <GradientText
              variant="h2"
              sx={{ fontWeight: 900, fontSize: { xs: '2rem', md: '2.8rem' }, lineHeight: 1.1, mb: 1 }}
            >
              XAI Platform
            </GradientText>
            <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 400, mb: 3, lineHeight: 1.6 }}>
              The next-generation AI-powered Twitter ecosystem. Intelligent, fast, and enterprise-ready.
            </Typography>

            {/* Feature bullets */}
            {[
              '🤖 AI-driven content moderation at 99.2% accuracy',
              '📊 Real-time analytics across 48M+ users',
              '🛡️ Role-based access control & security',
              '⚡ Sub-100ms response time with edge computing',
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>
                    {feature}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>

          {/* Role Quick Login */}
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, fontWeight: 600 }}>
            Quick Login — Select Role:
          </Typography>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            {roleCards.map((card) => (
              <motion.div
                key={card.role}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Box
                  onClick={() => handleLogin(card.index)}
                  sx={{
                    p: 1.5,
                    borderRadius: '14px',
                    background: isDark ? 'rgba(18,20,42,0.8)' : 'rgba(255,255,255,0.9)',
                    border: '1px solid rgba(108,99,255,0.2)',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    minWidth: 130,
                    '&:hover': {
                      border: '1px solid rgba(108,99,255,0.5)',
                      boxShadow: '0 8px 24px rgba(108,99,255,0.15)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 32, height: 32, borderRadius: '10px',
                      background: card.gradient,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', mb: 1,
                      '& .MuiSvgIcon-root': { fontSize: 18 },
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', mb: 0.25 }}>
                    {card.role}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', lineHeight: 1.3 }}>
                    {card.description}
                  </Typography>
                </Box>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ width: '100%', maxWidth: 440 }}
        >
          <GlassCard sx={{ p: { xs: 3, md: 4 } }} hover={false}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Box
                sx={{
                  px: 1.5, py: 0.5, borderRadius: '20px',
                  background: 'rgba(108,99,255,0.15)',
                  border: '1px solid rgba(108,99,255,0.3)',
                  display: 'flex', alignItems: 'center', gap: 0.5,
                }}
              >
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', background: '#00E5A0' }} />
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.7rem' }}>
                  Secure Authentication
                </Typography>
              </Box>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>
              Welcome back 👋
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Sign in to your XAI Platform account
            </Typography>

            <TextField
              fullWidth
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
              size="small"
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 2 }}
              size="small"
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} size="small">
                        {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <FormControlLabel
                control={<Checkbox size="small" defaultChecked sx={{ color: 'primary.main' }} />}
                label={<Typography variant="caption" sx={{ color: 'text.secondary' }}>Remember me</Typography>}
              />
              <Typography variant="caption" sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }}>
                Forgot password?
              </Typography>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              onClick={() => handleLogin()}
              sx={{
                py: 1.5,
                borderRadius: '14px',
                fontSize: '0.95rem',
                fontWeight: 700,
                mb: 2,
                background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                boxShadow: '0 8px 24px rgba(108,99,255,0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg,#5B53EE,#00BEE6)',
                  boxShadow: '0 12px 32px rgba(108,99,255,0.5)',
                },
              }}
            >
              {loading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                    <AutoAwesome sx={{ fontSize: 18 }} />
                  </motion.div>
                  Authenticating...
                </Box>
              ) : (
                'Sign In to XAI Platform'
              )}
            </Button>

            <Divider sx={{ my: 2 }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', px: 1 }}>or continue with</Typography>
            </Divider>

            <Box sx={{ display: 'flex', gap: 1.5 }}>
              {['🌐 Google', '🐙 GitHub', '🔷 Microsoft'].map((provider) => (
                <Button
                  key={provider}
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={{ borderRadius: '10px', fontSize: '0.75rem', py: 1 }}
                  onClick={() => handleLogin()}
                >
                  {provider}
                </Button>
              ))}
            </Box>

            <Box sx={{ mt: 3, p: 2, borderRadius: '12px', background: 'rgba(108,99,255,0.06)', border: '1px solid rgba(108,99,255,0.1)' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AutoAwesome sx={{ fontSize: 12, color: 'primary.main' }} />
                {' '}XAI Platform uses enterprise-grade encryption and AI-powered threat detection to keep your account secure.
              </Typography>
            </Box>
          </GlassCard>
        </motion.div>
      </Box>
    </Box>
  );
};

export default LoginPage;
