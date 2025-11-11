import { useState, useEffect } from 'react';
import { firestoreService } from '../services/firestore.service';

interface UseFirestoreDocumentResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Custom hook for fetching a single Firestore document
 */
export function useFirestoreDocument<T>(
  collectionName: string,
  documentId: string | null
): UseFirestoreDocumentResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [refetchTrigger, setRefetchTrigger] = useState<number>(0);

  useEffect(() => {
    if (!documentId) {
      setData(null);
      setLoading(false);
      return;
    }

    let mounted = true;

    const fetchDocument = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const result = await firestoreService.getById<T>(collectionName, documentId);
        
        if (mounted) {
          setData(result);
        }
      } catch (err) {
        if (mounted) {
          setError(err instanceof Error ? err : new Error('Unknown error'));
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchDocument();

    return () => {
      mounted = false;
    };
  }, [collectionName, documentId, refetchTrigger]);

  const refetch = () => {
    setRefetchTrigger(prev => prev + 1);
  };

  return { data, loading, error, refetch };
}