import React from 'react';
import { Box, Typography, Grid, Chip } from '@mui/material';
import { AutoAwesome, TrendingUp, BarChart, Schedule, Bookmark, Explore, Security, Hub, AdminPanelSettings, MonetizationOn } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CHART_DATA_WEEKLY } from '../data/mockData';

interface GenericPageProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
  features?: string[];
  showChart?: boolean;
}

const GenericPage: React.FC<GenericPageProps> = ({ title, subtitle, icon, gradient, features = [], showChart = true }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Box sx={{ p: 1.5, borderRadius: '16px', background: gradient, color: '#fff', boxShadow: '0 4px 20px rgba(108,99,255,0.3)', '& svg': { fontSize: 28 } }}>
            {icon}
          </Box>
          <Box>
            <GradientText variant="h5" gradient={gradient} sx={{ fontWeight: 800, mb: 0.25 }}>{title}</GradientText>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>{subtitle}</Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
            <Chip
              label="Live"
              size="small"
              icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', background: '#00E5A0', ml: '4px !important' }} />}
              sx={{ background: 'rgba(0,229,160,0.1)', color: '#00E5A0', fontWeight: 700, border: '1px solid rgba(0,229,160,0.3)', fontSize: '0.72rem' }}
            />
          </Box>
        </Box>
      </motion.div>

      {/* Stats row */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {['Active', 'Pending', 'Completed', 'Analytics'].map((stat, i) => (
          <Grid size={{ xs: 6, md: 3 }} key={stat}>
            <GlassCard sx={{ p: 2 }} delay={i * 0.08} hover={false}>
              <Typography variant="h5" sx={{ fontWeight: 800, background: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, mb: 0.5 }}>
                {[1234, 56, 890, '98.5%'][i]}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>{stat}</Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* Chart */}
      {showChart && (
        <GlassCard sx={{ p: 3, mb: 3 }} delay={0.2} hover={false}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>{title} Trend</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 2 }}>7-day performance overview</Typography>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={CHART_DATA_WEEKLY} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(108,99,255,0.08)' : 'rgba(108,99,255,0.06)'} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: isDark ? '#8B8FBB' : '#5A5E8A' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="tweets" stroke="#6C63FF" strokeWidth={2.5} fill="url(#areaGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      )}

      {/* Features / Content */}
      <Grid container spacing={2}>
        {(features.length > 0 ? features : [
          '🚀 Real-time data processing and visualization',
          '🤖 AI-powered insights and recommendations',
          '📊 Interactive charts and exportable reports',
          '🔔 Smart alerts and notification system',
          '🔒 Enterprise-grade security and compliance',
          '⚡ Sub-100ms response time with edge caching',
        ]).map((feature, i) => (
          <Grid size={{ xs: 12, md: 6 }} key={i}>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }}>
              <GlassCard sx={{ p: 2.5 }} hover={false}>
                <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: 1.6 }}>{feature}</Typography>
              </GlassCard>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* AI Banner */}
      <GlassCard
        sx={{ mt: 3, p: 2.5, background: `linear-gradient(135deg,rgba(108,99,255,0.12),rgba(0,212,255,0.08))` }}
        delay={0.5} hover={false}
      >
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <AutoAwesome sx={{ color: '#6C63FF', fontSize: 24 }} />
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.25 }}>AI Enhancement Active</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              XAI Model v4.0 is actively analyzing and optimizing {title.toLowerCase()} data in real-time with 99.2% accuracy.
            </Typography>
          </Box>
        </Box>
      </GlassCard>
    </Box>
  );
};

export const ExplorePage: React.FC = () => (
  <GenericPage title="Explore" subtitle="Discover trending content and emerging topics" icon={<Explore />} gradient="linear-gradient(135deg,#FF6B9D,#FFB830)" />
);

export const TrendingPage: React.FC = () => (
  <GenericPage title="Trending" subtitle="Real-time trending topics and viral content" icon={<TrendingUp />} gradient="linear-gradient(135deg,#FF4D6D,#FFB830)" />
);

export const BookmarksPage: React.FC = () => (
  <GenericPage title="Bookmarks" subtitle="Your saved tweets and collections" icon={<Bookmark />} gradient="linear-gradient(135deg,#9B59B6,#6C63FF)" showChart={false} />
);

export const ScheduledPage: React.FC = () => (
  <GenericPage title="Scheduled Tweets" subtitle="Manage and schedule your future posts" icon={<Schedule />} gradient="linear-gradient(135deg,#00D4FF,#6C63FF)" />
);

export const ReportsPage: React.FC = () => (
  <GenericPage title="Reports" subtitle="Comprehensive platform reports and audit logs" icon={<BarChart />} gradient="linear-gradient(135deg,#FFB830,#00E5A0)" />
);

export const RevenuePage: React.FC = () => (
  <GenericPage title="Revenue Dashboard" subtitle="Financial analytics and monetization metrics" icon={<MonetizationOn />} gradient="linear-gradient(135deg,#00E5A0,#00D4FF)" />
);

export const SystemPage: React.FC = () => (
  <GenericPage title="System Control" subtitle="Platform infrastructure and system management" icon={<Hub />} gradient="linear-gradient(135deg,#9B59B6,#FF4D6D)" />
);

export const SecurityPage: React.FC = () => (
  <GenericPage title="Security Center" subtitle="Threat detection, audit logs and security policies" icon={<Security />} gradient="linear-gradient(135deg,#FF4D6D,#FFB830)" />
);

export const RolesPage: React.FC = () => (
  <GenericPage title="Role Management" subtitle="Define and manage user roles and permissions" icon={<AdminPanelSettings />} gradient="linear-gradient(135deg,#6C63FF,#00D4FF)" showChart={false} />
);

export const AIInsightsPage: React.FC = () => (
  <GenericPage title="AI Insights" subtitle="Deep machine learning analytics and predictions" icon={<AutoAwesome />} gradient="linear-gradient(135deg,#00D4FF,#6C63FF)" />
);

export default GenericPage;
