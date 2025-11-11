import { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  User
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { COLLECTIONS } from '../constants';

interface AuthError {
  code: string;
  message: string;
}

interface UseAuthResult {
  user: User | null;
  loading: boolean;
  error: string | null;
  register: (email: string, password: string, displayName: string) => Promise<User | null>;
  login: (email: string, password: string) => Promise<User | null>;
  loginWithGoogle: () => Promise<User | null>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  clearError: () => void;
}

export function useAuth(): UseAuthResult {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Helper function to handle Firebase auth errors
   */
  const handleAuthError = (error: any): string => {
    const authError = error as AuthError;
    
    switch (authError.code) {
      case 'auth/email-already-in-use':
        return 'This email is already registered. Please login instead.';
      case 'auth/invalid-email':
        return 'Invalid email address.';
      case 'auth/operation-not-allowed':
        return 'Operation not allowed. Please contact support.';
      case 'auth/weak-password':
        return 'Password is too weak. Use at least 6 characters.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/wrong-password':
        return 'Incorrect password.';
      case 'auth/invalid-credential':
        return 'Invalid email or password.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';
      case 'auth/popup-closed-by-user':
        return 'Sign-in popup was closed. Please try again.';
      default:
        return authError.message || 'An error occurred. Please try again.';
    }
  };

  /**
   * Create user profile in Firestore
   */
  const createUserProfile = async (user: User, displayName: string) => {
    try {
      await setDoc(doc(db, COLLECTIONS.USERS, user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: displayName || user.displayName || 'User',
        photoURL: user.photoURL || null,
        bio: '',
        skills: [],
        location: '',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  };

  /**
   * Register new user with email and password
   */
  const register = async (
    email: string,
    password: string,
    displayName: string
  ): Promise<User | null> => {
    try {
      setLoading(true);
      setError(null);

      // Create auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const newUser = userCredential.user;

      // Update profile with display name
      await updateProfile(newUser, {
        displayName: displayName,
      });

      // Create user profile in Firestore
      await createUserProfile(newUser, displayName);

      setUser(newUser);
      return newUser;
    } catch (err: any) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login with email and password
   */
  const login = async (
    email: string,
    password: string
  ): Promise<User | null> => {
    try {
      setLoading(true);
      setError(null);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const loggedInUser = userCredential.user;

      // Check if user profile exists, create if not
      const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, loggedInUser.uid));
      if (!userDoc.exists()) {
        await createUserProfile(loggedInUser, loggedInUser.displayName || 'User');
      }

      setUser(loggedInUser);
      return loggedInUser;
    } catch (err: any) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login with Google
   */
  const loginWithGoogle = async (): Promise<User | null> => {
    try {
      setLoading(true);
      setError(null);

      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const loggedInUser = userCredential.user;

      // Check if user profile exists, create if not
      const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, loggedInUser.uid));
      if (!userDoc.exists()) {
        await createUserProfile(
          loggedInUser,
          loggedInUser.displayName || 'User'
        );
      }

      setUser(loggedInUser);
      return loggedInUser;
    } catch (err: any) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout current user
   */
  const logout = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      await signOut(auth);
      setUser(null);
    } catch (err: any) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Send password reset email
   */
  const resetPassword = async (email: string): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Clear error message
   */
  const clearError = () => {
    setError(null);
  };

  return {
    user,
    loading,
    error,
    register,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    clearError,
  };
}