import React from 'react';
import { Box, BoxProps } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';

interface GlassCardProps extends BoxProps {
  children: React.ReactNode;
  hover?: boolean;
  gradient?: boolean;
  gradientColors?: string[];
  animate?: boolean;
  delay?: number;
  glow?: boolean;
  glowColor?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  hover = true,
  gradient = false,
  gradientColors,
  animate = true,
  delay = 0,
  glow = false,
  glowColor = '#6C63FF',
  sx,
  ...rest
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const baseStyles = {
    background: isDark ? 'rgba(18,20,42,0.75)' : 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: `1px solid ${isDark ? 'rgba(108,99,255,0.2)' : 'rgba(108,99,255,0.15)'}`,
    borderRadius: '20px',
    boxShadow: glow
      ? `0 8px 32px rgba(0,0,0,0.2), 0 0 20px ${glowColor}30`
      : isDark ? '0 8px 32px rgba(0,0,0,0.3)' : '0 4px 24px rgba(108,99,255,0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    ...(gradient && gradientColors && {
      background: `linear-gradient(135deg, ${gradientColors.join(', ')})`,
    }),
    ...(hover && {
      '&:hover': {
        transform: 'translateY(-3px)',
        boxShadow: glow
          ? `0 16px 48px rgba(0,0,0,0.25), 0 0 40px ${glowColor}40`
          : isDark ? '0 16px 48px rgba(108,99,255,0.2)' : '0 8px 40px rgba(108,99,255,0.15)',
        border: `1px solid ${isDark ? 'rgba(108,99,255,0.4)' : 'rgba(108,99,255,0.3)'}`,
      },
    }),
    ...sx,
  };

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay, ease: [0.4, 0, 0.2, 1] }}
        style={{ height: '100%' }}
      >
        <Box sx={baseStyles} {...rest}>
          {children}
        </Box>
      </motion.div>
    );
  }

  return (
    <Box sx={baseStyles} {...rest}>
      {children}
    </Box>
  );
};

export default GlassCard;
