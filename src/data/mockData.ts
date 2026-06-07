import { User } from '../store/useStore';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    username: 'alexrivera',
    email: 'alex@xai.com',
    role: 'super_admin',
    bio: 'Super Admin & AI Architect. Building the future of social intelligence. 🚀',
    location: 'San Francisco, CA',
    website: 'https://xai.com',
    followers: 125430,
    following: 342,
    tweets: 8920,
    verified: true,
    joinDate: '2019-01-15',
  },
  {
    id: '2',
    name: 'Jordan Chen',
    username: 'jordanchen',
    email: 'jordan@xai.com',
    role: 'admin',
    bio: 'Platform Admin | Data Science enthusiast | Coffee aficionado ☕',
    location: 'New York, NY',
    website: 'https://jordanchen.dev',
    followers: 45200,
    following: 1200,
    tweets: 3450,
    verified: true,
    joinDate: '2020-03-22',
  },
  {
    id: '3',
    name: 'Sarah Mitchell',
    username: 'sarahmitch',
    email: 'sarah@example.com',
    role: 'user',
    bio: 'Designer | Creator | Dreamer. Crafting beautiful digital experiences ✨',
    location: 'Austin, TX',
    website: 'https://sarahmitch.design',
    followers: 8920,
    following: 654,
    tweets: 1240,
    verified: false,
    joinDate: '2022-07-10',
  },
];

export const TRENDING_TOPICS = [
  { id: 1, category: 'Technology', topic: '#ArtificialIntelligence', tweets: 245000, trend: 'up', percent: 23 },
  { id: 2, category: 'Science', topic: '#QuantumComputing', tweets: 89300, trend: 'up', percent: 15 },
  { id: 3, category: 'Business', topic: '#FutureOfWork', tweets: 67500, trend: 'up', percent: 8 },
  { id: 4, category: 'Technology', topic: '#Web3', tweets: 54200, trend: 'down', percent: 3 },
  { id: 5, category: 'Entertainment', topic: '#MetaVerse', tweets: 43100, trend: 'up', percent: 12 },
  { id: 6, category: 'Politics', topic: '#ClimateAction', tweets: 38900, trend: 'up', percent: 5 },
  { id: 7, category: 'Sports', topic: '#WorldCup2026', tweets: 320000, trend: 'up', percent: 45 },
  { id: 8, category: 'Technology', topic: '#ChatGPT', tweets: 189000, trend: 'up', percent: 18 },
];

export const MOCK_TWEETS = [
  {
    id: 't1',
    userId: '1',
    user: { name: 'Alex Rivera', username: 'alexrivera', verified: true },
    content: 'Just launched our new AI-powered analytics dashboard. The insights are incredible — real-time sentiment analysis across 50M+ posts 🚀 #AITwitter #Innovation',
    media: [],
    likes: 4521,
    retweets: 892,
    replies: 234,
    views: 89000,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    bookmarked: false,
    liked: false,
    retweeted: false,
  },
  {
    id: 't2',
    userId: '2',
    user: { name: 'Jordan Chen', username: 'jordanchen', verified: true },
    content: 'The future of social media is intelligent, personalized, and AI-driven. Here\'s what we\'re building at XAI Platform 🧵 (thread)',
    media: [],
    likes: 2103,
    retweets: 445,
    replies: 89,
    views: 45200,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    bookmarked: true,
    liked: true,
    retweeted: false,
  },
  {
    id: 't3',
    userId: '3',
    user: { name: 'Sarah Mitchell', username: 'sarahmitch', verified: false },
    content: 'Design thinking is not just about aesthetics. It\'s about solving real problems with empathy and creativity. What\'s your approach to UX design? 🎨',
    media: [],
    likes: 891,
    retweets: 123,
    replies: 67,
    views: 12300,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    bookmarked: false,
    liked: false,
    retweeted: true,
  },
  {
    id: 't4',
    userId: '1',
    user: { name: 'Alex Rivera', username: 'alexrivera', verified: true },
    content: 'AI content moderation accuracy is now at 99.2% 🎯 False positive rate dropped by 87%. This is what responsible AI looks like. #SafetyFirst #MachineLearning',
    media: [],
    likes: 7823,
    retweets: 1654,
    replies: 432,
    views: 234000,
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    bookmarked: true,
    liked: true,
    retweeted: false,
  },
];

export const ANALYTICS_DATA = {
  totalUsers: 48290431,
  activeUsers: 12045892,
  totalTweets: 892034521,
  dailyTweets: 4503291,
  engagementRate: 8.7,
  aiModeratedContent: 99.2,
  revenueMonthly: 2450000,
  growthRate: 23.5,
};

export const CHART_DATA_WEEKLY = [
  { day: 'Mon', tweets: 4200, users: 12400, engagement: 7.2, revenue: 320000 },
  { day: 'Tue', tweets: 5800, users: 14200, engagement: 8.1, revenue: 380000 },
  { day: 'Wed', tweets: 4900, users: 13100, engagement: 7.8, revenue: 350000 },
  { day: 'Thu', tweets: 6200, users: 15800, engagement: 9.2, revenue: 420000 },
  { day: 'Fri', tweets: 7100, users: 18200, engagement: 10.5, revenue: 490000 },
  { day: 'Sat', tweets: 8900, users: 22000, engagement: 12.1, revenue: 580000 },
  { day: 'Sun', tweets: 7600, users: 19500, engagement: 11.3, revenue: 510000 },
];

export const CHART_DATA_MONTHLY = [
  { month: 'Jan', tweets: 890000, users: 3200000, engagement: 7.1, revenue: 1800000 },
  { month: 'Feb', tweets: 920000, users: 3500000, engagement: 7.5, revenue: 1950000 },
  { month: 'Mar', tweets: 1050000, users: 3800000, engagement: 8.0, revenue: 2100000 },
  { month: 'Apr', tweets: 980000, users: 3600000, engagement: 7.8, revenue: 2050000 },
  { month: 'May', tweets: 1120000, users: 4100000, engagement: 8.4, revenue: 2300000 },
  { month: 'Jun', tweets: 1340000, users: 4800000, engagement: 9.1, revenue: 2650000 },
  { month: 'Jul', tweets: 1560000, users: 5400000, engagement: 9.8, revenue: 3100000 },
  { month: 'Aug', tweets: 1480000, users: 5200000, engagement: 9.5, revenue: 2980000 },
  { month: 'Sep', tweets: 1620000, users: 5800000, engagement: 10.2, revenue: 3250000 },
  { month: 'Oct', tweets: 1790000, users: 6200000, engagement: 10.8, revenue: 3500000 },
  { month: 'Nov', tweets: 1950000, users: 6800000, engagement: 11.4, revenue: 3800000 },
  { month: 'Dec', tweets: 2100000, users: 7200000, engagement: 12.0, revenue: 4100000 },
];

export const SENTIMENT_DATA = [
  { name: 'Positive', value: 52, color: '#00E5A0' },
  { name: 'Neutral', value: 31, color: '#6C63FF' },
  { name: 'Negative', value: 17, color: '#FF4D6D' },
];

export const USER_GROWTH_DATA = [
  { name: 'Super Admin', value: 12, color: '#6C63FF' },
  { name: 'Admin', value: 234, color: '#00D4FF' },
  { name: 'Users', value: 48290185, color: '#00E5A0' },
];

export const NOTIFICATIONS = [
  { id: 'n1', type: 'like', user: 'Elon M.', content: 'liked your tweet', time: '2m ago', read: false, avatar: 'EM' },
  { id: 'n2', type: 'follow', user: 'Sam Altman', content: 'started following you', time: '15m ago', read: false, avatar: 'SA' },
  { id: 'n3', type: 'retweet', user: 'Bill Gates', content: 'retweeted your post', time: '1h ago', read: false, avatar: 'BG' },
  { id: 'n4', type: 'mention', user: 'Tim Cook', content: 'mentioned you in a tweet', time: '2h ago', read: true, avatar: 'TC' },
  { id: 'n5', type: 'system', user: 'XAI System', content: 'AI moderation flagged 3 posts for review', time: '3h ago', read: false, avatar: 'AI' },
  { id: 'n6', type: 'like', user: 'Satya Nadella', content: 'liked your thread', time: '5h ago', read: true, avatar: 'SN' },
  { id: 'n7', type: 'follow', user: 'Jeff Bezos', content: 'started following you', time: '1d ago', read: true, avatar: 'JB' },
];

export const ADMIN_USERS_TABLE = [
  { id: 'u1', name: 'Elena Petrova', username: '@elena_p', email: 'elena@example.com', role: 'user', status: 'active', followers: 12400, tweets: 890, joinDate: '2023-01-15', verified: true, suspended: false },
  { id: 'u2', name: 'Marcus Johnson', username: '@marcusj', email: 'marcus@example.com', role: 'admin', status: 'active', followers: 34200, tweets: 2340, joinDate: '2022-06-22', verified: true, suspended: false },
  { id: 'u3', name: 'Yuki Tanaka', username: '@yukitanaka', email: 'yuki@example.com', role: 'user', status: 'suspended', followers: 5600, tweets: 340, joinDate: '2023-08-10', verified: false, suspended: true },
  { id: 'u4', name: 'Omar Hassan', username: '@omarh', email: 'omar@example.com', role: 'user', status: 'active', followers: 8900, tweets: 1230, joinDate: '2022-11-30', verified: false, suspended: false },
  { id: 'u5', name: 'Priya Sharma', username: '@priyasharma', email: 'priya@example.com', role: 'admin', status: 'active', followers: 67800, tweets: 4560, joinDate: '2021-03-15', verified: true, suspended: false },
  { id: 'u6', name: 'Carlos Rivera', username: '@carlosr', email: 'carlos@example.com', role: 'user', status: 'active', followers: 3400, tweets: 567, joinDate: '2024-02-01', verified: false, suspended: false },
  { id: 'u7', name: 'Aisha Nkosi', username: '@aishanko', email: 'aisha@example.com', role: 'user', status: 'active', followers: 23100, tweets: 1890, joinDate: '2022-09-18', verified: true, suspended: false },
  { id: 'u8', name: 'David Kim', username: '@davidkim', email: 'david@example.com', role: 'user', status: 'inactive', followers: 1200, tweets: 89, joinDate: '2024-01-20', verified: false, suspended: false },
  { id: 'u9', name: 'Sophia Laurent', username: '@sophial', email: 'sophia@example.com', role: 'admin', status: 'active', followers: 45600, tweets: 3450, joinDate: '2021-07-05', verified: true, suspended: false },
  { id: 'u10', name: 'Raj Patel', username: '@rajpatel', email: 'raj@example.com', role: 'user', status: 'active', followers: 6780, tweets: 890, joinDate: '2023-04-12', verified: false, suspended: false },
];

export const CONTENT_MODERATION_DATA = [
  { id: 'm1', content: 'Suspicious link detected in post about crypto gains', type: 'spam', severity: 'high', user: '@cryptobro99', timestamp: '2024-01-15 14:32', status: 'pending', aiConfidence: 97.3 },
  { id: 'm2', content: 'Hate speech pattern detected in political discourse', type: 'hate_speech', severity: 'critical', user: '@anon_user', timestamp: '2024-01-15 13:45', status: 'reviewed', aiConfidence: 94.8 },
  { id: 'm3', content: 'Coordinated inauthentic behavior detected', type: 'bot_activity', severity: 'medium', user: '@news_bot_42', timestamp: '2024-01-15 12:20', status: 'removed', aiConfidence: 99.1 },
  { id: 'm4', content: 'Misinformation about health topics', type: 'misinformation', severity: 'high', user: '@health_guru', timestamp: '2024-01-15 11:05', status: 'pending', aiConfidence: 88.6 },
  { id: 'm5', content: 'NSFW content detected in public post', type: 'nsfw', severity: 'medium', user: '@creator_xyz', timestamp: '2024-01-15 10:30', status: 'reviewed', aiConfidence: 96.2 },
];

export const ACTIVITY_TIMELINE = [
  { id: 1, action: 'New user milestone reached', detail: '48 Million users registered on platform', time: '2 hours ago', type: 'milestone', icon: 'celebration' },
  { id: 2, action: 'AI model updated', detail: 'Sentiment analysis model v3.2 deployed', time: '5 hours ago', type: 'system', icon: 'ai' },
  { id: 3, action: 'Content policy updated', detail: 'New guidelines for AI-generated content', time: '1 day ago', type: 'policy', icon: 'policy' },
  { id: 4, action: 'Security audit completed', detail: 'Zero critical vulnerabilities found', time: '2 days ago', type: 'security', icon: 'security' },
  { id: 5, action: 'Revenue milestone', detail: '$2.45M monthly recurring revenue achieved', time: '3 days ago', type: 'revenue', icon: 'money' },
  { id: 6, action: 'API v4.0 launched', detail: 'New developer API with AI endpoints', time: '1 week ago', type: 'launch', icon: 'api' },
];

export const MESSAGES = [
  { id: 'msg1', user: { name: 'Jordan Chen', username: 'jordanchen', verified: true }, lastMessage: 'The new dashboard looks incredible!', time: '2m', unread: 3, online: true },
  { id: 'msg2', user: { name: 'Sarah Mitchell', username: 'sarahmitch', verified: false }, lastMessage: 'Can you review my latest design?', time: '15m', unread: 1, online: true },
  { id: 'msg3', user: { name: 'Priya Sharma', username: 'priyasharma', verified: true }, lastMessage: 'Meeting at 3pm tomorrow?', time: '1h', unread: 0, online: false },
  { id: 'msg4', user: { name: 'Marcus Johnson', username: 'marcusj', verified: true }, lastMessage: 'Great work on the AI integration!', time: '3h', unread: 0, online: false },
  { id: 'msg5', user: { name: 'Aisha Nkosi', username: 'aishanko', verified: true }, lastMessage: 'The analytics data is ready', time: '1d', unread: 0, online: false },
];

export const SCHEDULED_TWEETS = [
  { id: 'st1', content: 'Excited to announce our new AI features dropping next week! Stay tuned 🚀 #AITwitter', scheduledFor: '2024-01-16 09:00', status: 'scheduled', platform: 'all' },
  { id: 'st2', content: 'Monthly analytics report is now live. Check out the incredible growth metrics!', scheduledFor: '2024-01-17 14:00', status: 'scheduled', platform: 'all' },
  { id: 'st3', content: 'Join our live Q&A session on AI and the future of social media', scheduledFor: '2024-01-18 18:00', status: 'draft', platform: 'all' },
];

export const TOP_HASHTAGS = [
  { tag: '#AIRevolution', count: 892000, growth: 45 },
  { tag: '#FutureOfWork', count: 654000, growth: 23 },
  { tag: '#TechInnovation', count: 543000, growth: 18 },
  { tag: '#DataScience', count: 432000, growth: 12 },
  { tag: '#MachineLearning', count: 389000, growth: 34 },
  { tag: '#Blockchain', count: 234000, growth: -5 },
  { tag: '#Sustainability', count: 198000, growth: 28 },
  { tag: '#StartupLife', count: 176000, growth: 9 },
];

export const AI_CHAT_RESPONSES: Record<string, string> = {
  default: "I'm your AI assistant powered by XAI's advanced language model. I can help you analyze trends, generate content, moderate posts, and provide platform insights. How can I assist you today?",
  analytics: "📊 Current Analytics Summary:\n• 48.2M total users (↑23.5% MoM)\n• 4.5M daily active tweets\n• 8.7% average engagement rate\n• 99.2% AI moderation accuracy\n\nWould you like a deeper dive into any specific metric?",
  trending: "🔥 Today's Top Trends:\n1. #ArtificialIntelligence — 245K tweets\n2. #WorldCup2026 — 320K tweets\n3. #ChatGPT — 189K tweets\n\nSentiment is predominantly positive (52%) across all trending topics.",
  users: "👥 User Insights:\n• 48.2M total registered users\n• 12M currently active\n• 234 admin accounts\n• 12 super admin accounts\n• Daily signup rate: 45,000 new users",
  content: "🛡️ Content Moderation Today:\n• 1,234 posts flagged for review\n• 892 automatically resolved (72%)\n• 342 require human review\n• Top categories: spam (45%), misinformation (28%), hate speech (27%)",
};
