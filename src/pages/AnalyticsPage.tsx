import React, { useState } from 'react';
import { Box, Typography, Grid, Tab, Tabs, Chip, Button, IconButton } from '@mui/material';
import { Download, Refresh, AutoAwesome } from '@mui/icons-material';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, Radar, Cell,
} from 'recharts';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { CHART_DATA_WEEKLY, CHART_DATA_MONTHLY, SENTIMENT_DATA } from '../data/mockData';

const RADAR_DATA = [
  { subject: 'Engagement', A: 85, fullMark: 100 },
  { subject: 'Reach', A: 92, fullMark: 100 },
  { subject: 'Growth', A: 78, fullMark: 100 },
  { subject: 'Retention', A: 88, fullMark: 100 },
  { subject: 'Sentiment', A: 95, fullMark: 100 },
  { subject: 'Virality', A: 72, fullMark: 100 },
];

const AnalyticsPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [period, setPeriod] = useState(0);
  const data = period === 0 ? CHART_DATA_WEEKLY : CHART_DATA_MONTHLY;
  const xKey = period === 0 ? 'day' : 'month';

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <Box sx={{ background: isDark ? 'rgba(10,11,30,0.95)' : 'rgba(255,255,255,0.95)', border: '1px solid rgba(108,99,255,0.3)', borderRadius: '12px', p: 1.5, backdropFilter: 'blur(20px)' }}>
        <Typography variant="caption" sx={{ display: 'block', mb: 0.5, color: 'text.secondary' }}>{label}</Typography>
        {payload.map((p: any, i: number) => (
          <Typography key={i} variant="caption" sx={{ display: 'block', color: p.color, fontWeight: 700 }}>
            {p.name}: {p.value?.toLocaleString()}
          </Typography>
        ))}
      </Box>
    );
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Analytics Center</GradientText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>Deep dive into platform performance metrics</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Tabs value={period} onChange={(_, v) => setPeriod(v)} sx={{
            background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.05)',
            borderRadius: '10px', p: 0.5, minHeight: 'unset',
            '& .MuiTab-root': { minHeight: 30, py: 0.5, px: 2, fontSize: '0.78rem', borderRadius: '8px', minWidth: 80 },
            '& .Mui-selected': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', color: '#fff !important' },
            '& .MuiTabs-indicator': { display: 'none' },
          }}>
            <Tab label="Weekly" />
            <Tab label="Monthly" />
          </Tabs>
          <IconButton size="small" sx={{ border: '1px solid rgba(108,99,255,0.2)', borderRadius: '10px' }}>
            <Refresh sx={{ fontSize: 18 }} />
          </IconButton>
          <Button variant="outlined" size="small" startIcon={<Download />} sx={{ borderRadius: '10px', fontSize: '0.78rem' }}>Export</Button>
          <Button variant="contained" size="small" startIcon={<AutoAwesome />} sx={{ borderRadius: '10px', fontSize: '0.78rem', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)' }}>
            AI Insights
          </Button>
        </Box>
      </Box>

      {/* KPI Row */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Impressions', value: '2.1B', change: '+18%', gradient: 'linear-gradient(135deg,#6C63FF,#00D4FF)', icon: '👁️' },
          { label: 'Click-Through Rate', value: '4.2%', change: '+0.8%', gradient: 'linear-gradient(135deg,#00D4FF,#00E5A0)', icon: '🎯' },
          { label: 'Avg. Watch Time', value: '3m 42s', change: '+12s', gradient: 'linear-gradient(135deg,#FF6B9D,#FFB830)', icon: '⏱️' },
          { label: 'Share Rate', value: '2.8%', change: '+0.4%', gradient: 'linear-gradient(135deg,#00E5A0,#6C63FF)', icon: '📤' },
        ].map((kpi, i) => (
          <Grid size={{ xs: 6, md: 3 }} key={kpi.label}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <GlassCard sx={{ p: 2.5 }} delay={i * 0.08} hover={false}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography sx={{ fontSize: '1.5rem' }}>{kpi.icon}</Typography>
                  <Chip label={kpi.change} size="small" sx={{ background: 'rgba(0,229,160,0.12)', color: '#00E5A0', fontWeight: 700, fontSize: '0.7rem', height: 22, border: '1px solid rgba(0,229,160,0.3)' }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, background: kpi.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, mb: 0.5 }}>
                  {kpi.value}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>{kpi.label}</Typography>
              </GlassCard>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Main Charts */}
      <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <GlassCard sx={{ p: 3 }} delay={0.3}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Growth Overview</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>Users & Tweet volume trend</Typography>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={data as any[]} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E5A0" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00E5A0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)'} />
                <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <ReTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="users" name="Users" stroke="#6C63FF" strokeWidth={2.5} fill="url(#grad1)" dot={false} activeDot={{ r: 5 }} />
                <Area type="monotone" dataKey="engagement" name="Engagement%" stroke="#00E5A0" strokeWidth={2.5} fill="url(#grad2)" dot={false} activeDot={{ r: 5 }} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <GlassCard sx={{ p: 3 }} delay={0.35}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Performance Radar</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>AI-scored platform metrics</Typography>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke={isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'} />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} />
                <Radar name="Score" dataKey="A" stroke="#6C63FF" fill="#6C63FF" fillOpacity={0.25} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Engagement & Sentiment Row */}
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <GlassCard sx={{ p: 3 }} delay={0.4}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Engagement by Day</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>Tweet & engagement comparison</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={CHART_DATA_WEEKLY} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)'} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <ReTooltip content={<CustomTooltip />} />
                <Bar dataKey="tweets" name="Tweets" radius={[4, 4, 0, 0]} fill="#6C63FF" opacity={0.8} />
                <Bar dataKey="users" name="Users" radius={[4, 4, 0, 0]} fill="#00D4FF" opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <GlassCard sx={{ p: 3 }} delay={0.45}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>Sentiment Trend</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>Emotional tone of content over time</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={CHART_DATA_WEEKLY} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)'} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <ReTooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="engagement" name="Sentiment Score" stroke="#00E5A0" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="tweets" name="Content Volume" stroke="#FF6B9D" strokeWidth={2.5} dot={false} strokeDasharray="5 5" activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>

            {/* Legend */}
            <Box sx={{ display: 'flex', gap: 2, mt: 1.5 }}>
              {SENTIMENT_DATA.map(s => (
                <Box key={s.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>{s.name}</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: s.color, fontSize: '0.72rem' }}>{s.value}%</Typography>
                </Box>
              ))}
            </Box>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalyticsPage;
