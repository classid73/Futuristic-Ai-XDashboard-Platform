import React from 'react';
import {
  Box, Typography, Chip, Avatar, LinearProgress,
  Divider, IconButton, Tooltip,
} from '@mui/material';
import { TrendingUp, AutoAwesome, Refresh, ArrowUpward } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../common/GlassCard';
import { TRENDING_TOPICS, TOP_HASHTAGS } from '../../data/mockData';

const RightPanel: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const suggestedUsers = [
    { name: 'Sundar Pichai', username: 'sundar', followers: '2.1M', verified: true, initials: 'SP' },
    { name: 'Yann LeCun', username: 'ylecun', followers: '890K', verified: true, initials: 'YL' },
    { name: 'Fei-Fei Li', username: 'drfeifei', followers: '543K', verified: true, initials: 'FL' },
  ];

  return (
    <Box
      sx={{
        width: 300,
        flexShrink: 0,
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        gap: 2,
        p: 2,
        overflowY: 'auto',
        borderLeft: `1px solid ${isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)'}`,
      }}
    >
      {/* AI Insight */}
      <GlassCard
        sx={{ p: 2 }}
        delay={0.1}
        glow
        glowColor="#6C63FF"
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '10px',
              background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AutoAwesome sx={{ color: '#fff', fontSize: 16 }} />
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem' }}>
            AI Daily Insight
          </Typography>
        </Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.6, display: 'block' }}>
          📊 Engagement is <strong style={{ color: '#00E5A0' }}>↑23% higher</strong> today. 
          AI suggests posting between <strong style={{ color: '#6C63FF' }}>2–4 PM</strong> for maximum reach.
          Your audience is most active on <strong style={{ color: '#00D4FF' }}>tech topics</strong>.
        </Typography>
        <Box sx={{ mt: 1.5, display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
          {['#AI', '#Innovation', '#Future'].map(tag => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                background: 'rgba(108,99,255,0.15)',
                color: 'primary.main',
                fontSize: '0.65rem',
                height: 22,
                fontWeight: 600,
              }}
            />
          ))}
        </Box>
      </GlassCard>

      {/* Trending */}
      <GlassCard sx={{ p: 2 }} delay={0.2}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TrendingUp sx={{ fontSize: 18, color: '#FF4D6D' }} />
            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
              Trending Now
            </Typography>
          </Box>
          <Tooltip title="Refresh trends">
            <IconButton size="small" sx={{ color: 'text.secondary' }}>
              <Refresh sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Box>
        {TRENDING_TOPICS.slice(0, 5).map((topic, i) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
          >
            <Box
              sx={{
                py: 1,
                cursor: 'pointer',
                borderRadius: '8px',
                px: 1,
                mx: -1,
                transition: 'background 0.2s',
                '&:hover': { background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.05)' },
              }}
            >
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                {topic.category} · Trending
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', color: 'text.primary' }}>
                {topic.topic}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                  {(topic.tweets / 1000).toFixed(0)}K tweets
                </Typography>
                <ArrowUpward sx={{ fontSize: 10, color: '#00E5A0' }} />
                <Typography variant="caption" sx={{ color: '#00E5A0', fontSize: '0.65rem', fontWeight: 700 }}>
                  {topic.percent}%
                </Typography>
              </Box>
            </Box>
            {i < 4 && <Divider sx={{ opacity: 0.3 }} />}
          </motion.div>
        ))}
      </GlassCard>

      {/* Top Hashtags */}
      <GlassCard sx={{ p: 2 }} delay={0.3}>
        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 1.5 }}>
          🔥 Hot Hashtags
        </Typography>
        {TOP_HASHTAGS.slice(0, 5).map((hashtag, i) => (
          <Box key={hashtag.tag} sx={{ mb: 1.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.75rem' }}>
                {hashtag.tag}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                {hashtag.growth > 0 ? (
                  <ArrowUpward sx={{ fontSize: 10, color: '#00E5A0' }} />
                ) : null}
                <Typography variant="caption" sx={{
                  fontSize: '0.65rem', fontWeight: 700,
                  color: hashtag.growth > 0 ? '#00E5A0' : '#FF4D6D',
                }}>
                  {hashtag.growth > 0 ? '+' : ''}{hashtag.growth}%
                </Typography>
              </Box>
            </Box>
            <LinearProgress
              variant="determinate"
              value={(hashtag.count / 900000) * 100}
              sx={{
                height: 4,
                borderRadius: 10,
                background: isDark ? 'rgba(108,99,255,0.1)' : 'rgba(108,99,255,0.08)',
                '& .MuiLinearProgress-bar': {
                  background: [
                    'linear-gradient(90deg,#6C63FF,#00D4FF)',
                    'linear-gradient(90deg,#FF6B9D,#FFB830)',
                    'linear-gradient(90deg,#00E5A0,#6C63FF)',
                    'linear-gradient(90deg,#FF4D6D,#FFB830)',
                    'linear-gradient(90deg,#9B59B6,#6C63FF)',
                  ][i % 5],
                  borderRadius: 10,
                },
              }}
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
              {(hashtag.count / 1000).toFixed(0)}K tweets
            </Typography>
          </Box>
        ))}
      </GlassCard>

      {/* Suggested Users */}
      <GlassCard sx={{ p: 2 }} delay={0.4}>
        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 1.5 }}>
          👥 Who to Follow
        </Typography>
        {suggestedUsers.map((user, i) => (
          <Box
            key={user.username}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              py: 1,
              cursor: 'pointer',
              borderRadius: '8px',
              px: 1,
              mx: -1,
              transition: 'background 0.2s',
              '&:hover': { background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.05)' },
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                fontSize: '0.75rem',
                fontWeight: 700,
                background: ['linear-gradient(135deg,#6C63FF,#00D4FF)', 'linear-gradient(135deg,#FF6B9D,#FFB830)', 'linear-gradient(135deg,#00E5A0,#6C63FF)'][i],
              }}
            >
              {user.initials}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.78rem' }} noWrap>
                {user.name}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                {user.followers} followers
              </Typography>
            </Box>
            <Box
              sx={{
                px: 1.5,
                py: 0.5,
                borderRadius: '20px',
                border: '1px solid rgba(108,99,255,0.4)',
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': { background: 'rgba(108,99,255,0.15)' },
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.7rem' }}>
                Follow
              </Typography>
            </Box>
          </Box>
        ))}
      </GlassCard>

      {/* Platform Stats */}
      <GlassCard sx={{ p: 2 }} delay={0.5}>
        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem', mb: 1.5 }}>
          🚀 Platform Live Stats
        </Typography>
        {[
          { label: 'Active Users', value: '12.04M', color: '#6C63FF' },
          { label: 'Tweets Today', value: '4.5M', color: '#00D4FF' },
          { label: 'AI Moderated', value: '99.2%', color: '#00E5A0' },
          { label: 'Uptime', value: '99.99%', color: '#FFB830' },
        ].map((stat) => (
          <Box key={stat.label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
              {stat.label}
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 800, color: stat.color, fontSize: '0.8rem' }}>
              {stat.value}
            </Typography>
          </Box>
        ))}
      </GlassCard>
    </Box>
  );
};

export default RightPanel;
