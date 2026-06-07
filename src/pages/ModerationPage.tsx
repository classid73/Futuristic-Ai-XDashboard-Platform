import React, { useState } from 'react';
import { Box, Typography, Chip, Button, IconButton, Tooltip, Grid, LinearProgress } from '@mui/material';
import { CheckCircle, Cancel, Flag, AutoAwesome, Refresh, Shield } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { CONTENT_MODERATION_DATA } from '../data/mockData';

const SEVERITY_COLORS: Record<string, string> = { critical: '#FF4D6D', high: '#FFB830', medium: '#6C63FF', low: '#00E5A0' };
const STATUS_COLORS: Record<string, string> = { pending: '#FFB830', reviewed: '#6C63FF', removed: '#FF4D6D' };

const ModerationPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [items, setItems] = useState(CONTENT_MODERATION_DATA);

  const handle = (id: string, status: string) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status } : i));
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Content Moderation</GradientText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>AI-powered content review and moderation center</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton sx={{ border: '1px solid rgba(108,99,255,0.2)', borderRadius: '10px' }} size="small"><Refresh sx={{ fontSize: 18 }} /></IconButton>
          <Button variant="contained" size="small" startIcon={<AutoAwesome />}
            sx={{ borderRadius: '10px', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)' }}>
            Auto-Moderate
          </Button>
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Pending Review', value: items.filter(i => i.status === 'pending').length, color: '#FFB830', icon: '⏳' },
          { label: 'Reviewed', value: items.filter(i => i.status === 'reviewed').length, color: '#6C63FF', icon: '✅' },
          { label: 'Removed', value: items.filter(i => i.status === 'removed').length, color: '#FF4D6D', icon: '🚫' },
          { label: 'AI Confidence', value: '96.5%', color: '#00E5A0', icon: '🤖' },
        ].map(s => (
          <Grid size={{ xs: 6, md: 3 }} key={s.label}>
            <GlassCard sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }} hover={false}>
              <Typography sx={{ fontSize: '1.5rem' }}>{s.icon}</Typography>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>{s.label}</Typography>
              </Box>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* AI Banner */}
      <GlassCard sx={{ p: 2, mb: 3, background: 'linear-gradient(135deg,rgba(108,99,255,0.12),rgba(0,212,255,0.08))' }} hover={false}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Shield sx={{ color: '#6C63FF', fontSize: 28 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>AI Moderation Engine Active</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Processing 1,234 flagged posts · 99.2% accuracy · Auto-resolving spam and obvious violations
            </Typography>
            <LinearProgress
              variant="determinate"
              value={72}
              sx={{
                mt: 1, height: 6, borderRadius: 10,
                background: 'rgba(108,99,255,0.1)',
                '& .MuiLinearProgress-bar': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', borderRadius: 10 },
              }}
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem' }}>72% auto-resolved, 28% require human review</Typography>
          </Box>
        </Box>
      </GlassCard>

      {/* Moderation Items */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {items.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <GlassCard sx={{ p: 2.5 }} hover={false}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Box sx={{
                  width: 36, height: 36, borderRadius: '10px', flexShrink: 0,
                  background: `${SEVERITY_COLORS[item.severity]}20`,
                  border: `1px solid ${SEVERITY_COLORS[item.severity]}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Flag sx={{ fontSize: 18, color: SEVERITY_COLORS[item.severity] }} />
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 0.75 }}>
                    <Chip label={item.type.replace('_', ' ')} size="small"
                      sx={{ background: `${SEVERITY_COLORS[item.severity]}20`, color: SEVERITY_COLORS[item.severity], fontWeight: 700, fontSize: '0.68rem', height: 22, textTransform: 'capitalize', border: `1px solid ${SEVERITY_COLORS[item.severity]}40` }} />
                    <Chip label={item.severity} size="small"
                      sx={{ background: `${SEVERITY_COLORS[item.severity]}15`, color: SEVERITY_COLORS[item.severity], fontWeight: 700, fontSize: '0.68rem', height: 22, textTransform: 'capitalize' }} />
                    <Chip label={item.status} size="small"
                      sx={{ background: `${STATUS_COLORS[item.status]}15`, color: STATUS_COLORS[item.status], fontWeight: 700, fontSize: '0.68rem', height: 22, textTransform: 'capitalize' }} />
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5, fontSize: '0.85rem' }}>{item.content}</Typography>
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>User: <strong>{item.user}</strong></Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>{item.timestamp}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <AutoAwesome sx={{ fontSize: 12, color: '#00E5A0' }} />
                      <Typography variant="caption" sx={{ color: '#00E5A0', fontWeight: 700, fontSize: '0.72rem' }}>
                        AI: {item.aiConfidence}%
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.75, flexShrink: 0 }}>
                  <Tooltip title="Approve">
                    <IconButton size="small" onClick={() => handle(item.id, 'reviewed')}
                      sx={{ color: '#00E5A0', background: 'rgba(0,229,160,0.1)', '&:hover': { background: 'rgba(0,229,160,0.2)' } }}>
                      <CheckCircle sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Remove">
                    <IconButton size="small" onClick={() => handle(item.id, 'removed')}
                      sx={{ color: '#FF4D6D', background: 'rgba(255,77,109,0.1)', '&:hover': { background: 'rgba(255,77,109,0.2)' } }}>
                      <Cancel sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
            </GlassCard>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
};

export default ModerationPage;
