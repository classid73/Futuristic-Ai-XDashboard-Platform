import React from 'react';
import { Box } from '@mui/material';
import { AutoAwesome } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface AIAvatarProps {
  size?: number;
  animated?: boolean;
}

const AIAvatar: React.FC<AIAvatarProps> = ({ size = 40, animated = true }) => {
  return (
    <motion.div
      animate={animated ? { rotate: [0, 360] } : {}}
      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
    >
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6C63FF, #00D4FF, #00E5A0)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(108,99,255,0.4)',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: -2,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6C63FF, #00D4FF, #00E5A0)',
            zIndex: -1,
            filter: 'blur(8px)',
            opacity: 0.6,
          },
        }}
      >
        <AutoAwesome sx={{ color: '#fff', fontSize: size * 0.5 }} />
      </Box>
    </motion.div>
  );
};

export default AIAvatar;
