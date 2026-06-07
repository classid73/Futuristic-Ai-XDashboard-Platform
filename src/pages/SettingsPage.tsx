import React, { useState } from 'react';
import {
  Box, Typography, Switch, FormControlLabel, Button, TextField,
  Divider, Grid, Chip, Slider, Select, MenuItem, FormControl, InputLabel,
} from '@mui/material';
import {
  Security, Notifications, Palette, Language, Lock,
  AccountCircle, AutoAwesome, Save,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { useStore } from '../store/useStore';

const Section: React.FC<{ title: string; icon: React.ReactNode; gradient: string; children: React.ReactNode; delay?: number }> = ({ title, icon, gradient, children, delay = 0 }) => (
  <GlassCard sx={{ p: 3, mb: 2.5 }} delay={delay} hover={false}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
      <Box sx={{ p: 1, borderRadius: '10px', background: gradient, color: '#fff', display: 'flex', '& svg': { fontSize: 20 } }}>{icon}</Box>
      <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1rem' }}>{title}</Typography>
    </Box>
    {children}
  </GlassCard>
);

const Row: React.FC<{ label: string; description?: string; children: React.ReactNode }> = ({ label, description, children }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, borderBottom: '1px solid rgba(108,99,255,0.08)' }}>
    <Box>
      <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.88rem' }}>{label}</Typography>
      {description && <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>{description}</Typography>}
    </Box>
    {children}
  </Box>
);

const SettingsPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { themeMode, toggleTheme, currentUser } = useStore();
  const [saved, setSaved] = useState(false);

  const [notifs, setNotifs] = useState({ likes: true, retweets: true, follows: true, mentions: true, dm: true, aiSummary: true });
  const [privacy, setPrivacy] = useState({ privateAccount: false, sensitiveContent: false, aiPersonalization: true, dataSharing: false });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <GradientText variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Settings</GradientText>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>Manage your account preferences and privacy</Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={saved ? '✅' : <Save />}
          onClick={handleSave}
          sx={{
            borderRadius: '12px',
            background: saved ? 'linear-gradient(135deg,#00E5A0,#6C63FF)' : 'linear-gradient(135deg,#6C63FF,#00D4FF)',
            boxShadow: '0 4px 15px rgba(108,99,255,0.3)',
          }}
        >
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
      </Box>

      {/* Appearance */}
      <Section title="Appearance" icon={<Palette />} gradient="linear-gradient(135deg,#9B59B6,#6C63FF)" delay={0}>
        <Row label="Dark Mode" description="Switch between light and dark theme">
          <Switch checked={themeMode === 'dark'} onChange={toggleTheme} />
        </Row>
        <Row label="Language" description="Platform display language">
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <Select defaultValue="en" sx={{ borderRadius: '10px', fontSize: '0.85rem' }}>
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="es">Español</MenuItem>
              <MenuItem value="fr">Français</MenuItem>
              <MenuItem value="de">Deutsch</MenuItem>
              <MenuItem value="ja">日本語</MenuItem>
            </Select>
          </FormControl>
        </Row>
        <Row label="Font Size" description="Adjust text size across the platform">
          <Box sx={{ width: 140 }}>
            <Slider defaultValue={16} min={12} max={20} step={2} size="small"
              sx={{ color: '#6C63FF', '& .MuiSlider-thumb': { boxShadow: '0 0 0 6px rgba(108,99,255,0.2)' } }} />
          </Box>
        </Row>
        <Row label="Compact Mode" description="Reduce spacing for more content">
          <Switch defaultChecked={false} />
        </Row>
        <Row label="Animations" description="Enable smooth transitions and animations">
          <Switch defaultChecked />
        </Row>
      </Section>

      {/* Notifications */}
      <Section title="Notifications" icon={<Notifications />} gradient="linear-gradient(135deg,#FFB830,#FF4D6D)" delay={0.1}>
        {Object.entries(notifs).map(([key, val]) => (
          <Row key={key} label={key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
            description={`Receive notifications for ${key.toLowerCase()}`}>
            <Switch checked={val} onChange={() => setNotifs(n => ({ ...n, [key]: !val }))} />
          </Row>
        ))}
      </Section>

      {/* Privacy */}
      <Section title="Privacy & Safety" icon={<Security />} gradient="linear-gradient(135deg,#FF4D6D,#FFB830)" delay={0.2}>
        {Object.entries(privacy).map(([key, val]) => (
          <Row key={key} label={key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
            description="Control your privacy settings">
            <Switch checked={val} onChange={() => setPrivacy(p => ({ ...p, [key]: !val }))} />
          </Row>
        ))}
      </Section>

      {/* AI Settings */}
      <Section title="AI Features" icon={<AutoAwesome />} gradient="linear-gradient(135deg,#6C63FF,#00D4FF)" delay={0.3}>
        <Row label="AI Content Suggestions" description="Get AI-powered tweet suggestions">
          <Switch defaultChecked />
        </Row>
        <Row label="AI Sentiment Analysis" description="Analyze your content sentiment before posting">
          <Switch defaultChecked />
        </Row>
        <Row label="Smart Reply" description="AI-suggested replies to DMs">
          <Switch defaultChecked />
        </Row>
        <Row label="Auto-translate" description="Translate foreign language tweets automatically">
          <Switch defaultChecked />
        </Row>
        <Row label="AI Model Version" description="Select AI model for content analysis">
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <Select defaultValue="v4" sx={{ borderRadius: '10px', fontSize: '0.85rem' }}>
              <MenuItem value="v4">XAI v4.0 (Latest)</MenuItem>
              <MenuItem value="v3">XAI v3.2</MenuItem>
              <MenuItem value="v2">XAI v2.5</MenuItem>
            </Select>
          </FormControl>
        </Row>
      </Section>

      {/* Security */}
      <Section title="Security" icon={<Lock />} gradient="linear-gradient(135deg,#FF6B9D,#FFB830)" delay={0.4}>
        <Row label="Two-Factor Authentication" description="Add extra security to your account">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Chip label="Enabled" size="small" sx={{ background: 'rgba(0,229,160,0.15)', color: '#00E5A0', fontWeight: 700, fontSize: '0.68rem', border: '1px solid rgba(0,229,160,0.3)' }} />
            <Switch defaultChecked />
          </Box>
        </Row>
        <Row label="Login Notifications" description="Get notified of new login attempts">
          <Switch defaultChecked />
        </Row>
        <Row label="Active Sessions" description="Manage your active login sessions">
          <Button size="small" sx={{ borderRadius: '10px', border: '1px solid rgba(108,99,255,0.3)' }}>Manage (3)</Button>
        </Row>
        <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(108,99,255,0.08)' }}>
          <Typography variant="body2" sx={{ fontWeight: 700, mb: 1.5, color: '#FF4D6D' }}>Danger Zone</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button size="small" variant="outlined" color="error" sx={{ borderRadius: '10px' }}>Deactivate Account</Button>
            <Button size="small" variant="outlined" color="error" sx={{ borderRadius: '10px' }}>Delete Account</Button>
          </Box>
        </Box>
      </Section>
    </Box>
  );
};

export default SettingsPage;
