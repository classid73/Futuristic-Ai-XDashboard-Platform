import React, { useState } from 'react';
import {
  Box, Typography, Button, Avatar, Chip, Grid, Tab, Tabs,
  TextField, Divider, IconButton, Switch, FormControlLabel,
  LinearProgress,
} from '@mui/material';
import {
  Edit, Link, LocationOn, CalendarToday, WorkspacePremium,
  Twitter, People, AutoAwesome, Camera, Save, Cancel,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { useStore } from '../store/useStore';
import { MOCK_TWEETS } from '../data/mockData';

const ProfilePage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { currentUser, setCurrentUser } = useStore();
  const [activeTab, setActiveTab] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    name: currentUser?.name || '',
    bio: currentUser?.bio || '',
    location: currentUser?.location || '',
    website: currentUser?.website || '',
  });

  const getRoleGradient = (role: string) => {
    if (role === 'super_admin') return 'linear-gradient(135deg,#FFB830,#FF4D6D)';
    if (role === 'admin') return 'linear-gradient(135deg,#6C63FF,#00D4FF)';
    return 'linear-gradient(135deg,#00E5A0,#00D4FF)';
  };

  const handleSave = () => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, ...editData });
    }
    setEditMode(false);
  };

  const stats = [
    { label: 'Tweets', value: currentUser?.tweets?.toLocaleString() || '0' },
    { label: 'Following', value: currentUser?.following?.toLocaleString() || '0' },
    { label: 'Followers', value: currentUser?.followers ? `${(currentUser.followers / 1000).toFixed(1)}K` : '0' },
  ];

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      {/* Cover & Avatar */}
      <GlassCard sx={{ overflow: 'hidden', mb: 2 }} hover={false}>
        {/* Cover */}
        <Box sx={{
          height: 180,
          background: `linear-gradient(135deg, ${getRoleGradient(currentUser?.role || 'user').replace('linear-gradient(135deg,', '').replace(')', '')})`,
          position: 'relative',
          overflow: 'hidden',
        }}>
          <Box sx={{
            position: 'absolute', inset: 0,
            background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
          <IconButton
            sx={{
              position: 'absolute', bottom: 12, right: 12,
              background: 'rgba(0,0,0,0.4)', color: '#fff',
              '&:hover': { background: 'rgba(0,0,0,0.6)' },
            }}
            size="small"
          >
            <Camera sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>

        <Box sx={{ px: 3, pb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: -5, mb: 2 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                sx={{
                  width: 90, height: 90,
                  background: getRoleGradient(currentUser?.role || 'user'),
                  fontSize: '2rem', fontWeight: 800,
                  border: `4px solid ${isDark ? '#0A0B1E' : '#F0F2FF'}`,
                  boxShadow: '0 8px 24px rgba(108,99,255,0.3)',
                }}
              >
                {currentUser?.name?.[0]}
              </Avatar>
              <IconButton
                size="small"
                sx={{
                  position: 'absolute', bottom: 2, right: -4,
                  width: 28, height: 28,
                  background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                  color: '#fff', boxShadow: '0 2px 8px rgba(108,99,255,0.4)',
                  '&:hover': { transform: 'scale(1.1)' },
                }}
              >
                <Camera sx={{ fontSize: 14 }} />
              </IconButton>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {!editMode ? (
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Edit />}
                  onClick={() => setEditMode(true)}
                  sx={{ borderRadius: '20px', borderColor: 'rgba(108,99,255,0.4)' }}
                >
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button size="small" startIcon={<Cancel />} onClick={() => setEditMode(false)}
                    sx={{ borderRadius: '20px' }}>Cancel</Button>
                  <Button variant="contained" size="small" startIcon={<Save />} onClick={handleSave}
                    sx={{ borderRadius: '20px', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)' }}>
                    Save
                  </Button>
                </>
              )}
            </Box>
          </Box>

          <AnimatePresence mode="wait">
            {!editMode ? (
              <motion.div key="view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>{currentUser?.name}</Typography>
                  {currentUser?.verified && <WorkspacePremium sx={{ fontSize: 22, color: '#6C63FF' }} />}
                  <Chip
                    label={currentUser?.role?.replace('_', ' ')}
                    size="small"
                    sx={{
                      background: getRoleGradient(currentUser?.role || 'user'),
                      color: '#fff', fontWeight: 700, fontSize: '0.68rem',
                      textTransform: 'capitalize',
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5 }}>@{currentUser?.username}</Typography>
                {currentUser?.bio && (
                  <Typography variant="body2" sx={{ mb: 1.5, lineHeight: 1.6, color: 'text.primary' }}>{currentUser.bio}</Typography>
                )}
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                  {[
                    { icon: <LocationOn sx={{ fontSize: 16 }} />, text: currentUser?.location },
                    { icon: <Link sx={{ fontSize: 16 }} />, text: currentUser?.website },
                    { icon: <CalendarToday sx={{ fontSize: 16 }} />, text: `Joined ${currentUser?.joinDate ? new Date(currentUser.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : ''}` },
                  ].filter(i => i.text).map((item, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                      {item.icon}
                      <Typography variant="caption" sx={{ color: item.icon.type === Link ? 'primary.main' : 'text.secondary' }}>{item.text}</Typography>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  {stats.map(s => (
                    <Box key={s.label}>
                      <Typography variant="body1" sx={{ fontWeight: 800, lineHeight: 1 }}>{s.value}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{s.label}</Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            ) : (
              <motion.div key="edit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <TextField fullWidth label="Display Name" size="small" value={editData.name}
                      onChange={e => setEditData(d => ({ ...d, name: e.target.value }))} />
                  </Grid>
                  <Grid size={6}>
                    <TextField fullWidth label="Username" size="small" defaultValue={currentUser?.username}
                      slotProps={{ input: { startAdornment: <Typography sx={{ color: 'text.secondary', mr: 0.5 }}>@</Typography> } }} />
                  </Grid>
                  <Grid size={12}>
                    <TextField fullWidth label="Bio" size="small" multiline rows={3}
                      value={editData.bio} onChange={e => setEditData(d => ({ ...d, bio: e.target.value }))} />
                  </Grid>
                  <Grid size={6}>
                    <TextField fullWidth label="Location" size="small" value={editData.location}
                      onChange={e => setEditData(d => ({ ...d, location: e.target.value }))} />
                  </Grid>
                  <Grid size={6}>
                    <TextField fullWidth label="Website" size="small" value={editData.website}
                      onChange={e => setEditData(d => ({ ...d, website: e.target.value }))} />
                  </Grid>
                </Grid>
              </motion.div>
            )}
          </AnimatePresence>
        </Box>
      </GlassCard>

      {/* AI Insights Card */}
      <GlassCard sx={{ p: 2.5, mb: 2, background: 'linear-gradient(135deg,rgba(108,99,255,0.12),rgba(0,212,255,0.08))' }} hover={false}>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
          <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AutoAwesome sx={{ color: '#fff', fontSize: 18 }} />
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>AI Profile Insights</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.6, display: 'block' }}>
              Your profile reaches <strong style={{ color: '#00E5A0' }}>3.2x more users</strong> than average.
              Best posting time: <strong style={{ color: '#6C63FF' }}>Tuesday 2-4 PM</strong>.
              Top content category: <strong style={{ color: '#00D4FF' }}>Technology</strong>.
            </Typography>
          </Box>
        </Box>
      </GlassCard>

      {/* Profile Strength */}
      <GlassCard sx={{ p: 2.5, mb: 2 }} hover={false}>
        <Typography variant="body2" sx={{ fontWeight: 700, mb: 2 }}>Profile Completeness</Typography>
        {[
          { label: 'Profile Photo', done: true },
          { label: 'Bio', done: !!currentUser?.bio },
          { label: 'Location', done: !!currentUser?.location },
          { label: 'Website', done: !!currentUser?.website },
          { label: 'Verified Badge', done: currentUser?.verified || false },
        ].map((item, i) => (
          <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>{item.label}</Typography>
            <Typography variant="caption" sx={{ color: item.done ? '#00E5A0' : '#FFB830', fontWeight: 700 }}>
              {item.done ? '✅ Complete' : '⚠️ Missing'}
            </Typography>
          </Box>
        ))}
        <LinearProgress
          variant="determinate"
          value={80}
          sx={{
            mt: 1, height: 6, borderRadius: 10,
            background: 'rgba(108,99,255,0.1)',
            '& .MuiLinearProgress-bar': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', borderRadius: 10 },
          }}
        />
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>80% complete</Typography>
      </GlassCard>

      {/* Tabs */}
      <Box sx={{
        background: isDark ? 'rgba(18,20,42,0.7)' : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)', borderRadius: '16px',
        border: `1px solid ${isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
        mb: 2, overflow: 'hidden',
      }}>
        <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}
          sx={{
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.85rem' },
            '& .MuiTabs-indicator': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', height: 3, borderRadius: '3px 3px 0 0' },
          }}>
          <Tab label={`Tweets (${currentUser?.tweets || 0})`} />
          <Tab label="Liked" />
          <Tab label="Bookmarks" />
        </Tabs>
      </Box>

      {/* Tweets */}
      {activeTab === 0 && MOCK_TWEETS.slice(0, 3).map((tweet, i) => (
        <motion.div key={tweet.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
          <GlassCard sx={{ p: 2.5, mb: 1.5 }} hover={false}>
            <Typography variant="body2" sx={{ lineHeight: 1.6, mb: 1.5, color: 'text.primary', fontFamily: '"Inter", sans-serif' }}>
              {tweet.content}
            </Typography>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Typography variant="caption" sx={{ color: '#FF4D6D', fontWeight: 700 }}>❤️ {tweet.likes.toLocaleString()}</Typography>
              <Typography variant="caption" sx={{ color: '#00E5A0', fontWeight: 700 }}>🔁 {tweet.retweets}</Typography>
              <Typography variant="caption" sx={{ color: '#6C63FF', fontWeight: 700 }}>💬 {tweet.replies}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', ml: 'auto' }}>
                {new Date(tweet.timestamp).toLocaleDateString()}
              </Typography>
            </Box>
          </GlassCard>
        </motion.div>
      ))}
    </Box>
  );
};

export default ProfilePage;
