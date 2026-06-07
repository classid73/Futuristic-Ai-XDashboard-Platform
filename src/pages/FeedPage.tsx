import React, { useState } from 'react';
import {
  Box, Typography, Avatar, IconButton, Button, TextField,
  Divider, Chip, Tooltip, Tab, Tabs,
} from '@mui/material';
import {
  FavoriteBorder, Favorite, Repeat, ChatBubbleOutlined as ChatBubbleOutline,
  BookmarkBorder, Bookmark, Share, MoreHoriz, AutoAwesome,
  Image, EmojiEmotions, Poll, Schedule, WorkspacePremium,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/common/GlassCard';
import GradientText from '../components/common/GradientText';
import { MOCK_TWEETS } from '../data/mockData';
import { useStore } from '../store/useStore';

interface Tweet {
  id: string;
  userId: string;
  user: { name: string; username: string; verified: boolean };
  content: string;
  media: string[];
  likes: number;
  retweets: number;
  replies: number;
  views: number;
  timestamp: string;
  bookmarked: boolean;
  liked: boolean;
  retweeted: boolean;
}

const TweetCard: React.FC<{ tweet: Tweet; onInteract: (id: string, type: string) => void }> = ({ tweet, onInteract }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const timeAgo = (ts: string) => {
    const diff = Date.now() - new Date(ts).getTime();
    const h = Math.floor(diff / 3600000);
    if (h < 1) return `${Math.floor(diff / 60000)}m`;
    if (h < 24) return `${h}h`;
    return `${Math.floor(h / 24)}d`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Box
        sx={{
          p: 2.5,
          borderRadius: '16px',
          background: isDark ? 'rgba(18,20,42,0.7)' : 'rgba(255,255,255,0.85)',
          border: `1px solid ${isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
          backdropFilter: 'blur(20px)',
          mb: 1.5,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          '&:hover': {
            border: `1px solid ${isDark ? 'rgba(108,99,255,0.3)' : 'rgba(108,99,255,0.2)'}`,
            boxShadow: isDark ? '0 8px 24px rgba(108,99,255,0.1)' : '0 8px 24px rgba(108,99,255,0.08)',
          },
        }}
      >
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Avatar
            sx={{
              width: 44,
              height: 44,
              background: `linear-gradient(135deg, ${['#6C63FF,#00D4FF', '#FF6B9D,#FFB830', '#00E5A0,#6C63FF'][Math.floor(Math.random() * 3)]})`,
              fontWeight: 700,
              fontSize: '0.9rem',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(108,99,255,0.2)',
            }}
          >
            {tweet.user.name[0]}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {/* User Info */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  {tweet.user.name}
                </Typography>
                {tweet.user.verified && (
                  <WorkspacePremium sx={{ fontSize: 16, color: '#6C63FF' }} />
                )}
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  @{tweet.user.username}
                </Typography>
                <Box sx={{ width: 3, height: 3, borderRadius: '50%', background: 'text.secondary', bgcolor: 'text.secondary' }} />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {timeAgo(tweet.timestamp)}
                </Typography>
              </Box>
              <IconButton size="small" sx={{ color: 'text.secondary', ml: 'auto' }}>
                <MoreHoriz sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {/* Content */}
            <Typography
              variant="body2"
              sx={{ lineHeight: 1.6, mb: 1.5, color: 'text.primary', fontFamily: '"Inter", sans-serif', fontSize: '0.92rem' }}
            >
              {tweet.content}
            </Typography>

            {/* Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {[
                {
                  icon: tweet.liked ? <Favorite sx={{ fontSize: 18, color: '#FF4D6D' }} /> : <FavoriteBorder sx={{ fontSize: 18 }} />,
                  count: tweet.liked ? tweet.likes + 1 : tweet.likes,
                  color: '#FF4D6D',
                  action: 'like',
                  active: tweet.liked,
                },
                {
                  icon: tweet.retweeted ? <Repeat sx={{ fontSize: 18, color: '#00E5A0' }} /> : <Repeat sx={{ fontSize: 18 }} />,
                  count: tweet.retweets,
                  color: '#00E5A0',
                  action: 'retweet',
                  active: tweet.retweeted,
                },
                {
                  icon: <ChatBubbleOutline sx={{ fontSize: 18 }} />,
                  count: tweet.replies,
                  color: '#6C63FF',
                  action: 'reply',
                  active: false,
                },
                {
                  icon: tweet.bookmarked ? <Bookmark sx={{ fontSize: 18, color: '#6C63FF' }} /> : <BookmarkBorder sx={{ fontSize: 18 }} />,
                  count: null,
                  color: '#6C63FF',
                  action: 'bookmark',
                  active: tweet.bookmarked,
                },
              ].map((btn, i) => (
                <Tooltip key={i} title={btn.action} arrow>
                  <Box
                    onClick={(e) => { e.stopPropagation(); onInteract(tweet.id, btn.action); }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      cursor: 'pointer',
                      p: 0.75,
                      borderRadius: '8px',
                      transition: 'all 0.2s',
                      color: btn.active ? btn.color : 'text.secondary',
                      '&:hover': { background: `${btn.color}15`, color: btn.color },
                    }}
                  >
                    {btn.icon}
                    {btn.count !== null && (
                      <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem', color: 'inherit' }}>
                        {btn.count >= 1000 ? `${(btn.count / 1000).toFixed(1)}K` : btn.count}
                      </Typography>
                    )}
                  </Box>
                </Tooltip>
              ))}
              <Tooltip title="Share">
                <Box
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 0.5,
                    cursor: 'pointer', p: 0.75, borderRadius: '8px',
                    color: 'text.secondary', transition: 'all 0.2s',
                    '&:hover': { background: 'rgba(108,99,255,0.1)', color: 'primary.main' },
                  }}
                >
                  <Share sx={{ fontSize: 18 }} />
                  <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
                    {(tweet.views / 1000).toFixed(0)}K
                  </Typography>
                </Box>
              </Tooltip>
            </Box>
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
};

const FeedPage: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { currentUser } = useStore();
  const [tweets, setTweets] = useState<Tweet[]>(MOCK_TWEETS as Tweet[]);
  const [tweetContent, setTweetContent] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [composing, setComposing] = useState(false);

  const handleInteract = (id: string, type: string) => {
    setTweets(prev => prev.map(t => {
      if (t.id !== id) return t;
      switch (type) {
        case 'like': return { ...t, liked: !t.liked, likes: t.liked ? t.likes - 1 : t.likes + 1 };
        case 'retweet': return { ...t, retweeted: !t.retweeted };
        case 'bookmark': return { ...t, bookmarked: !t.bookmarked };
        default: return t;
      }
    }));
  };

  const handleTweet = () => {
    if (!tweetContent.trim()) return;
    const newTweet: Tweet = {
      id: `t${Date.now()}`,
      userId: currentUser?.id || '1',
      user: { name: currentUser?.name || 'User', username: currentUser?.username || 'user', verified: currentUser?.verified || false },
      content: tweetContent,
      media: [],
      likes: 0,
      retweets: 0,
      replies: 0,
      views: 0,
      timestamp: new Date().toISOString(),
      bookmarked: false,
      liked: false,
      retweeted: false,
    };
    setTweets(prev => [newTweet, ...prev]);
    setTweetContent('');
    setComposing(false);
  };

  const charCount = tweetContent.length;
  const maxChars = 280;

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <GradientText variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>Your Feed</GradientText>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Stay up to date with the latest from your network
        </Typography>
      </Box>

      {/* Compose Tweet */}
      <GlassCard sx={{ p: 2.5, mb: 2.5 }} hover={false}>
        <Box sx={{ display: 'flex', gap: 1.5, mb: composing ? 2 : 0 }}>
          <Avatar
            sx={{
              width: 44, height: 44, flexShrink: 0,
              background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
              fontWeight: 700,
            }}
          >
            {currentUser?.name?.[0]}
          </Avatar>
          <TextField
            fullWidth
            multiline
            minRows={composing ? 3 : 1}
            placeholder="What's happening? Share your thoughts with AI enhancement... ✨"
            value={tweetContent}
            onChange={(e) => setTweetContent(e.target.value)}
            onFocus={() => setComposing(true)}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                background: 'transparent',
                '& fieldset': { border: 'none' },
                fontSize: '1rem',
              },
            }}
          />
        </Box>

        <AnimatePresence>
          {composing && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Divider sx={{ my: 1.5, opacity: 0.3 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  {[
                    { icon: <Image sx={{ fontSize: 18 }} />, label: 'Image' },
                    { icon: <EmojiEmotions sx={{ fontSize: 18 }} />, label: 'Emoji' },
                    { icon: <Poll sx={{ fontSize: 18 }} />, label: 'Poll' },
                    { icon: <Schedule sx={{ fontSize: 18 }} />, label: 'Schedule' },
                    { icon: <AutoAwesome sx={{ fontSize: 18 }} />, label: 'AI Write' },
                  ].map((action) => (
                    <Tooltip key={action.label} title={action.label} arrow>
                      <IconButton
                        size="small"
                        sx={{
                          color: 'primary.main',
                          '&:hover': { background: 'rgba(108,99,255,0.1)' },
                        }}
                      >
                        {action.icon}
                      </IconButton>
                    </Tooltip>
                  ))}
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: charCount > maxChars * 0.8 ? (charCount >= maxChars ? '#FF4D6D' : '#FFB830') : 'text.secondary',
                      fontWeight: 600,
                    }}
                  >
                    {maxChars - charCount}
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    disabled={!tweetContent.trim() || charCount > maxChars}
                    onClick={handleTweet}
                    sx={{
                      borderRadius: '20px',
                      px: 2.5,
                      background: 'linear-gradient(135deg,#6C63FF,#00D4FF)',
                      boxShadow: '0 4px 15px rgba(108,99,255,0.4)',
                    }}
                  >
                    Post
                  </Button>
                </Box>
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>

      {/* Feed Tabs */}
      <Box
        sx={{
          mb: 2,
          background: isDark ? 'rgba(18,20,42,0.7)' : 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          border: `1px solid ${isDark ? 'rgba(108,99,255,0.15)' : 'rgba(108,99,255,0.1)'}`,
          overflow: 'hidden',
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          sx={{
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 600, fontSize: '0.875rem' },
            '& .MuiTabs-indicator': { background: 'linear-gradient(135deg,#6C63FF,#00D4FF)', height: 3, borderRadius: '3px 3px 0 0' },
          }}
        >
          <Tab label="For You" />
          <Tab label="Following" />
          <Tab label="AI Curated ✨" />
          <Tab label="Trending" />
        </Tabs>
      </Box>

      {/* AI Banner */}
      {activeTab === 2 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Box sx={{
            mb: 2, p: 2, borderRadius: '12px',
            background: 'linear-gradient(135deg,rgba(108,99,255,0.15),rgba(0,212,255,0.1))',
            border: '1px solid rgba(108,99,255,0.3)',
            display: 'flex', alignItems: 'center', gap: 1.5,
          }}>
            <AutoAwesome sx={{ color: '#6C63FF', fontSize: 20 }} />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
                AI-Curated Feed Active
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Content personalized based on your interests, behavior patterns, and trending topics
              </Typography>
            </Box>
          </Box>
        </motion.div>
      )}

      {/* Tweet List */}
      <AnimatePresence>
        {tweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} onInteract={handleInteract} />
        ))}
      </AnimatePresence>

      {/* Load More */}
      <Box sx={{ textAlign: 'center', py: 3 }}>
        <Button
          variant="outlined"
          sx={{ borderRadius: '20px', px: 4, borderColor: 'rgba(108,99,255,0.3)' }}
        >
          Load more tweets
        </Button>
      </Box>
    </Box>
  );
};

export default FeedPage;
