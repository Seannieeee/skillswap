// User interfaces
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Swap interfaces
export interface Swap {
  id: string;
  userId: string;
  fromSkill: string;
  toSkill: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

// Message interfaces
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

// API Response interfaces
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

// Query params
export interface QueryParams {
  limit?: number;
  orderBy?: string;
  where?: Array<{
    field: string;
    operator: '==' | '!=' | '<' | '<=' | '>' | '>=';
    value: any;
  }>;
}