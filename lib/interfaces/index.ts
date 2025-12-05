// ============================================
// FILE 2: lib/interfaces/index.ts (CORRECTED)
// ============================================

// Base API Response Interface
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Dashboard Stats Interface
export interface DashboardStats {
  skillsShared: number;
  skillsLearned: number;
  activeSwaps: number;
  skillsSharedChange: number;
  skillsLearnedChange: number;
  pendingSwaps: number;
  totalConnections?: number;
  newConnectionsThisMonth?: number;
  unreadNotifications?: number;
  unreadMessages?: number;
}

// Recent Activity Interface
export interface RecentActivity {
  id: string;
  type: 'skill_shared' | 'skill_learned' | 'swap_confirmed' | 'message' | 'swap_requested' | 'connection_added';
  message: string;
  timestamp: string;
  metadata?: Record<string, any>;
  link?: string;
}

// Dashboard Data Interface
export interface DashboardData {
  stats: DashboardStats;
  recentActivity: RecentActivity[];
  upcomingSwaps?: Array<{
    id: string;
    title: string;
    date: string;
    time: string;
    partner: string;
  }>;
  recommendedSkills?: Array<{
    id: string;
    title: string;
    category: string;
    interestScore: number;
  }>;
}

// User Interface
export interface User {
  id: string;
  name?: string;
  username?: string;
  email?: string;
  displayName?: string;
  avatar?: string;
  role?: string;
}

// Swap Interface
export interface Swap {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  date: string;
  time: string;
  skillOffered: string;
  skillRequested: string;
  partner: User;
}

// Skill Interface
export interface Skill {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  userId: string;
  createdAt: string;
  updatedAt: string;
}

// Notification Interface
export interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'completed';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  link?: string;
}

// Notifications Data Interface
export interface NotificationsData {
  unreadCount: number;
  notifications: Notification[];
}

// Auth Interfaces
export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}

// Local types for component props
export interface LocalDashboardData {
  user?: User;
  dashboardData?: DashboardData;
  timestamp?: string;
  error?: string;
}