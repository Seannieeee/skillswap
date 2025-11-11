import { firestoreService } from './firestore.service';
import { COLLECTIONS } from '../constants';
import { Swap } from '../interfaces';

class SwapService {
  /**
   * Create a new swap request
   */
  async createSwap(swapData: Omit<Swap, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    try {
      const id = await firestoreService.create<Swap>(COLLECTIONS.SWAPS, {
        ...swapData,
        status: 'pending',
      });
      return id;
    } catch (error) {
      console.error('Error creating swap:', error);
      throw error;
    }
  }

  /**
   * Get swaps by user ID
   */
  async getSwapsByUserId(userId: string): Promise<Swap[]> {
    try {
      return await firestoreService.getAll<Swap>(COLLECTIONS.SWAPS, {
        where: [{ field: 'userId', operator: '==', value: userId }],
        orderBy: 'createdAt',
      });
    } catch (error) {
      console.error('Error getting user swaps:', error);
      throw error;
    }
  }

  /**
   * Get a single swap by ID
   */
  async getSwapById(swapId: string): Promise<Swap | null> {
    try {
      return await firestoreService.getById<Swap>(COLLECTIONS.SWAPS, swapId);
    } catch (error) {
      console.error('Error getting swap:', error);
      throw error;
    }
  }

  /**
   * Update swap status
   */
  async updateSwapStatus(
    swapId: string,
    status: Swap['status']
  ): Promise<void> {
    try {
      await firestoreService.update<Swap>(COLLECTIONS.SWAPS, swapId, {
        status,
      });
    } catch (error) {
      console.error('Error updating swap status:', error);
      throw error;
    }
  }

  /**
   * Delete a swap
   */
  async deleteSwap(swapId: string): Promise<void> {
    try {
      await firestoreService.delete(COLLECTIONS.SWAPS, swapId);
    } catch (error) {
      console.error('Error deleting swap:', error);
      throw error;
    }
  }

  /**
   * Get pending swaps
   */
  async getPendingSwaps(): Promise<Swap[]> {
    try {
      return await firestoreService.getAll<Swap>(COLLECTIONS.SWAPS, {
        where: [{ field: 'status', operator: '==', value: 'pending' }],
        orderBy: 'createdAt',
      });
    } catch (error) {
      console.error('Error getting pending swaps:', error);
      throw error;
    }
  }
}

export const swapService = new SwapService();