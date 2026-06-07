import React from 'react';
import { Typography, TypographyProps } from '@mui/material';

interface GradientTextProps extends TypographyProps {
  gradient?: string;
  children: React.ReactNode;
}

const GradientText: React.FC<GradientTextProps> = ({
  gradient = 'linear-gradient(135deg, #6C63FF 0%, #00D4FF 100%)',
  children,
  sx,
  ...rest
}) => {
  return (
    <Typography
      sx={{
        background: gradient,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontFamily: '"Space Grotesk", sans-serif',
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Typography>
  );
};

export default GradientText;
