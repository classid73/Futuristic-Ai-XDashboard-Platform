import React, { useState } from 'react';
import {
  Box, Grid, Typography, Chip, LinearProgress,
  Tab, Tabs, Avatar, IconButton, Tooltip, Button,
} from '@mui/material';
import {
  People, Twitter, Analytics, TrendingUp, AutoAwesome,
  Refresh, Download, FilterList, MoreVert,
  Security, MonetizationOn, Visibility, ArrowUpward,
} from '@mui/icons-material';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend,
} from 'recharts';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import StatCard from '../components/common/StatCard';
import GradientText from '../components/common/GradientText';
import {
  ANALYTICS_DATA, CHART_DATA_WEEKLY, CHART_DATA_MONTHLY,
  SENTIMENT_DATA, ACTIVITY_TIMELINE, MOCK_TWEETS,
} from '../data/mockData';
import { useStore } from '../store/useStore';

const COLORS = ['#6C63FF', '#00D4FF', '#00E5A0', '#FFB830', '#FF4D6D', '#FF6B9D'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <Box sx={{
        background: 'rgba(10,11,30,0.9)',
        border: '1px solid rgba(108,99,255,0.3)',
        borderRadius: '12px',
        p: 1.5,
        backdropFilter: 'blur(20px)',
      }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>{label}</Typography>
        {payload.map((entry: any, i: number) => (
          <Typography key={i} variant="caption" sx={{ display: 'block', color: entry.color, fontWeight: 700 }}>
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
          </Typography>
        ))}
      </Box>
    );
  }
  return null;
};

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { currentUser } = useStore();
  const [chartTab, setChartTab] = useState(0);
  const [loading] = useState(false);

  const chartData: any[] = chartTab === 0 ? CHART_DATA_WEEKLY : CHART_DATA_MONTHLY;
  const xKey = chartTab === 0 ? 'day' : 'month';

  const statCards = [
    {
      title: 'Total Users',
      value: '48.2M',
      change: 23.5,
      changeLabel: 'vs last month',
      icon: <People sx={{ fontSize: 22 }} />,
      gradient: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
      delay: 0,
    },
    {
      title: 'Daily Tweets',
      value: '4.5M',
      change: 12.3,
      changeLabel: 'vs yesterday',
      icon: <Twitter sx={{ fontSize: 22 }} />,
      gradient: 'linear-gradient(135deg,#00D4FF,#00E5A0)',
      delay: 0.1,
    },
    {
      title: 'Engagement Rate',
      value: '8.7%',
      change: 5.2,
      changeLabel: 'vs last week',
      icon: <Analytics sx={{ fontSize: 22 }} />,
      gradient: 'linear-gradient(135deg,#FF6B9D,#FFB830)',
      delay: 0.2,
    },
    {
      title: 'Monthly Revenue',
      value: '$2.45M',
      change: 18.9,
      changeLabel: 'vs last month',
      icon: <MonetizationOn sx={{ fontSize: 22 }} />,
      gradient: 'linear-gradient(135deg,#00E5A0,#6C63FF)',
      delay: 0.3,
    },
  ];

  const secondaryStats = [
    { label: 'AI Accuracy', value: '99.2%', color: '#00E5A0', icon: <AutoAwesome sx={{ fontSize: 16 }} /> },
    { label: 'Active Sessions', value: '12.04M', color: '#6C63FF', icon: <Visibility sx={{ fontSize: 16 }} /> },
    { label: 'Content Flagged', value: '1,234', color: '#FFB830', icon: <Security sx={{ fontSize: 16 }} /> },
    { label: 'Growth Rate', value: '+23.5%', color: '#FF6B9D', icon: <TrendingUp sx={{ fontSize: 16 }} /> },
  ];

  return (
    <Box>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: '#00E5A0', boxShadow: '0 0 8px #00E5A0' }} />
              <Typography variant="caption" sx={{ color: '#00E5A0', fontWeight: 700, letterSpacing: '0.05em' }}>
                LIVE DASHBOARD
              </Typography>
            </Box>
            <GradientText variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
              Welcome back, {currentUser?.name?.split(' ')[0]} 👋
            </GradientText>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Here's what's happening on XAI Platform today, {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Refresh data">
              <IconButton sx={{ border: '1px solid rgba(108,99,255,0.2)', borderRadius: '12px' }}>
                <Refresh sx={{ fontSize: 18, color: 'text.secondary' }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Export report">
              <IconButton sx={{ border: '1px solid rgba(108,99,255,0.2)', borderRadius: '12px' }}>
                <Download sx={{ fontSize: 18, color: 'text.secondary' }} />
              </IconButton>
            </Tooltip>
            <Button
              variant="contained"
              size="small"
              startIcon={<AutoAwesome />}
              sx={{ borderRadius: '12px', fontSize: '0.8rem' }}
            >
              AI Report
            </Button>
          </Box>
        </Box>
      </motion.div>

      {/* Main Stats */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {statCards.map((card) => (
          <Grid size={{ xs: 12, sm: 6, xl: 3 }} key={card.title}>
            <StatCard {...card} loading={loading} />
          </Grid>
        ))}
      </Grid>

      {/* Secondary Stats Row */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {secondaryStats.map((stat, i) => (
          <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.05 }}>
              <GlassCard sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }} hover={false}>
                <Box sx={{
                  p: 1, borderRadius: '10px', background: `${stat.color}20`,
                  border: `1px solid ${stat.color}40`, color: stat.color,
                }}>
                  {stat.icon}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: stat.color, lineHeight: 1 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                    {stat.label}
                  </Typography>
                </Box>
              </GlassCard>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Charts Row */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Main Chart */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <GlassCard sx={{ p: 3 }} delay={0.3}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.25 }}>Platform Analytics</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Users, Tweets & Engagement Overview</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Tabs
                  value={chartTab}
                  onChange={(_, v) => setChartTab(v)}
                  sx={{
                    minHeight: 'unset',
                    background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.05)',
                    borderRadius: '10px',
                    p: 0.5,
                    '& .MuiTab-root': { minHeight: 30, py: 0.5, px: 1.5, fontSize: '0.75rem', borderRadius: '8px', minWidth: 70 },
                    '& .Mui-selected': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', color: '#fff !important', borderRadius: '8px' },
                    '& .MuiTabs-indicator': { display: 'none' },
                  }}
                >
                  <Tab label="Weekly" />
                  <Tab label="Monthly" />
                </Tabs>
                <IconButton size="small"><FilterList sx={{ fontSize: 18 }} /></IconButton>
              </Box>
            </Box>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorTweets" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)'} />
                <XAxis dataKey={xKey} tick={{ fontSize: 12, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <ReTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="users" name="Users" stroke="#6C63FF" strokeWidth={2} fill="url(#colorUsers)" dot={false} />
                <Area type="monotone" dataKey="tweets" name="Tweets" stroke="#00D4FF" strokeWidth={2} fill="url(#colorTweets)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        {/* Sentiment Pie */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <GlassCard sx={{ p: 3 }} delay={0.35}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.25 }}>Sentiment Analysis</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>AI-powered emotion detection</Typography>
              </Box>
              <Box sx={{
                px: 1, py: 0.5, borderRadius: '20px',
                background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
              }}>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.65rem' }}>
                  Live
                </Typography>
              </Box>
            </Box>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={SENTIMENT_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {SENTIMENT_DATA.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <ReTooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {SENTIMENT_DATA.map((item) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '3px', background: item.color, flexShrink: 0 }} />
                  <Typography variant="caption" sx={{ flex: 1, color: 'text.secondary' }}>{item.name}</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: item.color }}>{item.value}%</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={item.value}
                    sx={{
                      width: 60, height: 4, borderRadius: 10, flexShrink: 0,
                      background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                      '& .MuiLinearProgress-bar': { background: item.color, borderRadius: 10 },
                    }}
                  />
                </Box>
              ))}
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Bar Chart + Activity */}
      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        {/* Revenue Chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <GlassCard sx={{ p: 3 }} delay={0.4}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.25 }}>Revenue Trend</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>Monthly revenue performance</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={CHART_DATA_WEEKLY} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)'} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
                <ReTooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" name="Revenue" radius={[6, 6, 0, 0]} fill="url(#barGradient)">
                  {CHART_DATA_WEEKLY.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>
        </Grid>

        {/* Activity Timeline */}
        <Grid size={{ xs: 12, md: 6 }}>
          <GlassCard sx={{ p: 3 }} delay={0.45}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.25 }}>Activity Timeline</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Recent platform events</Typography>
              </Box>
              <IconButton size="small"><MoreVert sx={{ fontSize: 18 }} /></IconButton>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {ACTIVITY_TIMELINE.slice(0, 5).map((item, i) => (
                <Box
                  key={item.id}
                  sx={{ display: 'flex', gap: 2, pb: i < 4 ? 2 : 0, position: 'relative' }}
                >
                  {i < 4 && (
                    <Box sx={{
                      position: 'absolute',
                      left: 16,
                      top: 34,
                      bottom: 0,
                      width: 1,
                      background: isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)',
                    }} />
                  )}
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '10px',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: [
                        'linear-gradient(135deg,#6C63FF,#00D4FF)',
                        'linear-gradient(135deg,#00D4FF,#00E5A0)',
                        'linear-gradient(135deg,#FF6B9D,#FFB830)',
                        'linear-gradient(135deg,#FFB830,#FF4D6D)',
                        'linear-gradient(135deg,#00E5A0,#6C63FF)',
                      ][i],
                      fontSize: '0.9rem',
                      zIndex: 1,
                    }}
                  >
                    {['🎉', '🤖', '📋', '🔒', '💰'][i]}
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.82rem' }} noWrap>
                      {item.action}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem', display: 'block' }} noWrap>
                      {item.detail}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                      {item.time}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      {/* Role-based sections */}
      {(currentUser?.role === 'admin' || currentUser?.role === 'super_admin') && (
        <Grid container spacing={2.5}>
          {/* Top Tweets */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <GlassCard sx={{ p: 3 }} delay={0.5}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>Top Performing Tweets</Typography>
                <Chip label="Today" size="small" sx={{ background: 'rgba(108,99,255,0.15)', color: 'primary.main', fontWeight: 600 }} />
              </Box>
              {MOCK_TWEETS.slice(0, 3).map((tweet, i) => (
                <Box
                  key={tweet.id}
                  sx={{
                    p: 2, borderRadius: '12px',
                    background: isDark ? 'rgba(108,99,255,0.05)' : 'rgba(108,99,255,0.03)',
                    border: '1px solid rgba(108,99,255,0.1)',
                    mb: i < 2 ? 1.5 : 0,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': { border: '1px solid rgba(108,99,255,0.3)', background: isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)' },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                    <Avatar sx={{ width: 28, height: 28, fontSize: '0.65rem', background: COLORS[i] }}>
                      {tweet.user.name[0]}
                    </Avatar>
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>{tweet.user.name}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>@{tweet.user.username}</Typography>
                  </Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {tweet.content}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                    {[
                      { label: `❤️ ${(tweet.likes / 1000).toFixed(1)}K`, color: '#FF4D6D' },
                      { label: `🔁 ${tweet.retweets}`, color: '#00E5A0' },
                      { label: `👁️ ${(tweet.views / 1000).toFixed(0)}K`, color: '#6C63FF' },
                    ].map(m => (
                      <Typography key={m.label} variant="caption" sx={{ color: m.color, fontSize: '0.7rem', fontWeight: 700 }}>
                        {m.label}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              ))}
            </GlassCard>
          </Grid>

          {/* Quick Stats */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <GlassCard sx={{ p: 3 }} delay={0.55}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Platform Health</Typography>
              {[
                { label: 'API Response Time', value: '98ms', percent: 92, color: '#00E5A0' },
                { label: 'Content Delivery', value: '99.9%', percent: 99, color: '#6C63FF' },
                { label: 'AI Model Accuracy', value: '99.2%', percent: 99, color: '#00D4FF' },
                { label: 'Security Score', value: 'A+', percent: 97, color: '#FFB830' },
                { label: 'User Satisfaction', value: '4.8/5', percent: 96, color: '#FF6B9D' },
              ].map((item) => (
                <Box key={item.label} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.78rem' }}>{item.label}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <ArrowUpward sx={{ fontSize: 10, color: '#00E5A0' }} />
                      <Typography variant="caption" sx={{ fontWeight: 700, color: item.color, fontSize: '0.78rem' }}>
                        {item.value}
                      </Typography>
                    </Box>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={item.percent}
                    sx={{
                      height: 6, borderRadius: 10,
                      background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
                      '& .MuiLinearProgress-bar': { background: item.color, borderRadius: 10 },
                    }}
                  />
                </Box>
              ))}
            </GlassCard>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default Dashboard;
