import { create } from 'zustand';

export type UserRole = 'super_admin' | 'admin' | 'user';
export type ThemeMode = 'light' | 'dark';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
  followers: number;
  following: number;
  tweets: number;
  verified: boolean;
  joinDate: string;
  coverImage?: string;
}

interface AppState {
  themeMode: ThemeMode;
  currentUser: User | null;
  sidebarOpen: boolean;
  notificationCount: number;
  aiChatOpen: boolean;
  toggleTheme: () => void;
  setCurrentUser: (user: User | null) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setNotificationCount: (count: number) => void;
  toggleAiChat: () => void;
  setAiChatOpen: (open: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  themeMode: 'dark',
  currentUser: null,
  sidebarOpen: true,
  notificationCount: 7,
  aiChatOpen: false,
  toggleTheme: () => set((state) => ({ themeMode: state.themeMode === 'dark' ? 'light' : 'dark' })),
  setCurrentUser: (user) => set({ currentUser: user }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setNotificationCount: (count) => set({ notificationCount: count }),
  toggleAiChat: () => set((state) => ({ aiChatOpen: !state.aiChatOpen })),
  setAiChatOpen: (open) => set({ aiChatOpen: open }),
}));
