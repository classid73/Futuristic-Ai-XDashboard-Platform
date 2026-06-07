import React from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from './GlassCard';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ReactNode;
  gradient: string;
  loading?: boolean;
  delay?: number;
  suffix?: string;
  prefix?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeLabel,
  icon,
  gradient,
  loading = false,
  delay = 0,
  suffix = '',
  prefix = '',
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const isPositive = change !== undefined && change >= 0;

  if (loading) {
    return (
      <GlassCard sx={{ p: 3 }} animate={false}>
        <Skeleton variant="rectangular" height={100} sx={{ borderRadius: 2 }} />
      </GlassCard>
    );
  }

  return (
    <GlassCard sx={{ p: 3, position: 'relative', overflow: 'hidden' }} delay={delay}>
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: gradient,
          opacity: 0.08,
          filter: 'blur(20px)',
        }}
      />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
        <Box
          sx={{
            p: 1.5,
            borderRadius: '14px',
            background: gradient,
            boxShadow: '0 4px 15px rgba(108,99,255,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}
        >
          {icon}
        </Box>

        {change !== undefined && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              px: 1.5,
              py: 0.5,
              borderRadius: '20px',
              background: isPositive ? 'rgba(0,229,160,0.12)' : 'rgba(255,77,109,0.12)',
              border: `1px solid ${isPositive ? 'rgba(0,229,160,0.3)' : 'rgba(255,77,109,0.3)'}`,
            }}
          >
            {isPositive ? (
              <TrendingUp sx={{ fontSize: 14, color: '#00E5A0' }} />
            ) : (
              <TrendingDown sx={{ fontSize: 14, color: '#FF4D6D' }} />
            )}
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                color: isPositive ? '#00E5A0' : '#FF4D6D',
                fontFamily: '"Inter", sans-serif',
              }}
            >
              {Math.abs(change)}%
            </Typography>
          </Box>
        )}
      </Box>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            background: gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1,
            mb: 0.5,
            fontFamily: '"Space Grotesk", sans-serif',
          }}
        >
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </Typography>
      </motion.div>

      <Typography
        variant="body2"
        sx={{
          color: 'text.secondary',
          fontWeight: 500,
          fontSize: '0.8rem',
        }}
      >
        {title}
      </Typography>

      {changeLabel && (
        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', fontSize: '0.7rem', display: 'block', mt: 0.5 }}
        >
          {changeLabel}
        </Typography>
      )}
    </GlassCard>
  );
};

export default StatCard;
