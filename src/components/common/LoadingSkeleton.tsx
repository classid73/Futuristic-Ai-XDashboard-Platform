import React from 'react';
import { Box, Skeleton, Grid } from '@mui/material';

interface LoadingSkeletonProps {
  type?: 'cards' | 'table' | 'feed' | 'profile' | 'chart';
  count?: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ type = 'cards', count = 4 }) => {
  if (type === 'cards') {
    return (
      <Grid container spacing={3}>
        {Array.from({ length: count }).map((_, i) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
            <Box sx={{ p: 3, borderRadius: '20px', background: 'rgba(108,99,255,0.05)', border: '1px solid rgba(108,99,255,0.1)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Skeleton variant="rounded" width={48} height={48} sx={{ borderRadius: '14px' }} />
                <Skeleton variant="rounded" width={60} height={24} sx={{ borderRadius: '20px' }} />
              </Box>
              <Skeleton variant="text" width="60%" height={40} />
              <Skeleton variant="text" width="80%" height={20} />
            </Box>
          </Grid>
        ))}
      </Grid>
    );
  }

  if (type === 'feed') {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {Array.from({ length: count }).map((_, i) => (
          <Box key={i} sx={{ p: 3, borderRadius: '20px', background: 'rgba(108,99,255,0.05)', border: '1px solid rgba(108,99,255,0.1)' }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Skeleton variant="circular" width={48} height={48} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="30%" />
                <Skeleton variant="text" width="20%" />
              </Box>
            </Box>
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="90%" />
            <Skeleton variant="text" width="70%" />
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Skeleton variant="rounded" width={60} height={30} sx={{ borderRadius: '20px' }} />
              <Skeleton variant="rounded" width={60} height={30} sx={{ borderRadius: '20px' }} />
              <Skeleton variant="rounded" width={60} height={30} sx={{ borderRadius: '20px' }} />
            </Box>
          </Box>
        ))}
      </Box>
    );
  }

  if (type === 'table') {
    return (
      <Box sx={{ borderRadius: '20px', background: 'rgba(108,99,255,0.05)', border: '1px solid rgba(108,99,255,0.1)', overflow: 'hidden' }}>
        <Box sx={{ p: 2, borderBottom: '1px solid rgba(108,99,255,0.1)', display: 'flex', gap: 2 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="text" width={`${Math.random() * 10 + 10}%`} height={24} />
          ))}
        </Box>
        {Array.from({ length: count }).map((_, i) => (
          <Box key={i} sx={{ p: 2, borderBottom: '1px solid rgba(108,99,255,0.08)', display: 'flex', gap: 2, alignItems: 'center' }}>
            <Skeleton variant="circular" width={36} height={36} />
            {Array.from({ length: 4 }).map((_, j) => (
              <Skeleton key={j} variant="text" width={`${Math.random() * 10 + 10}%`} height={20} />
            ))}
          </Box>
        ))}
      </Box>
    );
  }

  if (type === 'profile') {
    return (
      <Box>
        <Skeleton variant="rectangular" height={200} sx={{ borderRadius: '20px 20px 0 0' }} />
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <Skeleton variant="circular" width={80} height={80} />
            <Box sx={{ flex: 1 }}>
              <Skeleton variant="text" width="40%" height={32} />
              <Skeleton variant="text" width="25%" height={24} />
            </Box>
            <Skeleton variant="rounded" width={120} height={40} sx={{ borderRadius: '12px' }} />
          </Box>
          <Skeleton variant="text" width="90%" />
          <Skeleton variant="text" width="70%" />
        </Box>
      </Box>
    );
  }

  if (type === 'chart') {
    return (
      <Box sx={{ p: 3 }}>
        <Skeleton variant="text" width="40%" height={32} sx={{ mb: 2 }} />
        <Skeleton variant="rectangular" height={300} sx={{ borderRadius: '12px' }} />
      </Box>
    );
  }

  return null;
};

export default LoadingSkeleton;
