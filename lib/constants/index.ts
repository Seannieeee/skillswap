// Firebase Collections
export const COLLECTIONS = {
  USERS: 'users',
  SWAPS: 'swaps',
  MESSAGES: 'messages',
  PROFILES: 'profiles',
  NOTIFICATIONS: 'notifications',
} as const;

// API Endpoints
export const API_ENDPOINTS = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  USERS: '/users',
  SWAPS: '/swaps',
  MESSAGES: '/messages',
  AUTH: '/auth',
} as const;

// Query Keys for React Query
export const QUERY_KEYS = {
  USERS: 'users',
  USER: 'user',
  SWAPS: 'swaps',
  SWAP: 'swap',
  MESSAGES: 'messages',
  PROFILE: 'profile',
  NOTIFICATIONS: 'notifications',
} as const;

// Status Constants
export const SWAP_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  GENERIC: 'Something went wrong. Please try again.',
  AUTH_FAILED: 'Authentication failed.',
  NOT_FOUND: 'Resource not found.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  SWAP_CREATED: 'Swap request created successfully!',
  SWAP_ACCEPTED: 'Swap accepted!',
  MESSAGE_SENT: 'Message sent successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
} as const;

