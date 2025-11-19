// types/api.ts
export interface User {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends User {
  description: string;
  skills: string[];
  location: string;
  availability: string[];
}

// Skill Types
export type SkillType = 'offer' | 'request';
export type SkillMode = 'online' | 'in-person' | 'either';
export type SkillCategory = 
  | 'Music'
  | 'Technology'
  | 'Art & Design'
  | 'Language'
  | 'Cooking & Culinary'
  | 'Sports & Fitness'
  | 'Business & Finance'
  | 'Photography & Video'
  | 'Writing & Literature'
  | 'Health & Wellness'
  | 'Crafts & DIY'
  | 'Dance & Performance'
  | 'Science & Math'
  | 'Gaming & Esports'
  | 'Other';

export interface Skill {
  id: string;
  userId: string;
  type: SkillType;
  title: string;
  category: SkillCategory;
  description: string;
  mode: SkillMode;
  location?: string;
  availability: string;
  exchange?: string;
  contactPreference: 'in-app' | 'email';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SkillWithUser extends Skill {
  user: {
    uid: string;
    displayName: string;
    avatar: string;
    avatarBg: string;
  };
}

// Swap Request Types
export type SwapStatus = 'pending' | 'accepted' | 'declined' | 'completed';

export interface SwapRequest {
  id: string;
  skillId: string;
  requesterId: string;
  recipientId: string;
  message: string;
  preferredTime: string;
  mode: SkillMode;
  location?: string;
  offerSkill?: string;
  status: SwapStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SwapRequestWithDetails extends SwapRequest {
  skill: Skill;
  requester: UserProfile;
  recipient: UserProfile;
}

// Active Swap Types
export interface ActiveSwap {
  id: string;
  requestId: string;
  partnerId: string;
  skillLearning: string;
  skillTeaching: string;
  scheduledTime: string;
  mode: SkillMode;
  location?: string;
  status: 'confirmed' | 'in-progress' | 'completed';
  createdAt: string;
  completedAt?: string;
}

export interface ActiveSwapWithDetails extends ActiveSwap {
  partner: UserProfile;
}

// Message Types
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  createdAt: string;
}

export interface ConversationWithDetails extends Conversation {
  participant: UserProfile;
  messages: Message[];
}

// Notification Types
export type NotificationType = 'success' | 'info' | 'warning' | 'completed';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// Transaction Types
export interface Transaction {
  id: string;
  userId: string;
  skillName: string;
  type: 'Learned' | 'Shared';
  partnerId: string;
  date: string;
  status: 'Completed' | 'Scheduled' | 'Cancelled';
  createdAt: string;
}

export interface TransactionWithDetails extends Transaction {
  partner: UserProfile;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

// Form Data Types
export interface SkillFormData {
  skillName: string;
  category: SkillCategory | '';
  description: string;
  mode: SkillMode | '';
  location: string;
  availability: string;
  exchange: string;
  contact: 'in-app' | 'email' | '';
  notes: string;
}

export interface SwapRequestFormData {
  message: string;
  preferredTime: string;
  mode: SkillMode | '';
  location?: string;
  offerSkill?: string;
}

export interface ProfileFormData {
  name: string;
  email: string;
  description: string;
  photoURL: string;
}