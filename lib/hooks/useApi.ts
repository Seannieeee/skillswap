import { useState } from 'react';
import { apiService } from '../services/api.service';
import { ApiResponse } from '../interfaces';

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  execute: (...args: any[]) => Promise<ApiResponse<T>>;
  reset: () => void;
}

/**
 * Custom hook for making API requests
 */
export function useApi<T>(): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const execute = async (
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    endpoint: string,
    payload?: any
  ): Promise<ApiResponse<T>> => {
    try {
      setLoading(true);
      setError(null);

      let response: ApiResponse<T>;

      switch (method) {
        case 'get':
          response = await apiService.get<T>(endpoint, payload);
          break;
        case 'post':
          response = await apiService.post<T>(endpoint, payload);
          break;
        case 'put':
          response = await apiService.put<T>(endpoint, payload);
          break;
        case 'patch':
          response = await apiService.patch<T>(endpoint, payload);
          break;
        case 'delete':
          response = await apiService.delete<T>(endpoint);
          break;
        default:
          throw new Error('Invalid HTTP method');
      }

      if (response.success && response.data) {
        setData(response.data);
      } else if (response.error) {
        setError(response.error);
      }

      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      return {
        success: false,
        error: errorMessage,
      };
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };

  return { data, loading, error, execute, reset };
}

/**
 * Specific hook for GET requests
 */
export function useApiGet<T>(endpoint: string, autoFetch: boolean = false) {
  const { data, loading, error, execute, reset } = useApi<T>();
  
  const fetch = async (params?: Record<string, string>) => {
    return execute('get', endpoint, params);
  };

  if (autoFetch) {
    // Auto-fetch on mount
    useState(() => {
      fetch();
    });
  }

  return { data, loading, error, fetch, reset };
}

/**
 * Specific hook for POST requests
 */
export function useApiPost<T>(endpoint: string) {
  const { data, loading, error, execute, reset } = useApi<T>();
  
  const post = async (payload: any) => {
    return execute('post', endpoint, payload);
  };

  return { data, loading, error, post, reset };
}

/**
 * Specific hook for PUT requests
 */
export function useApiPut<T>(endpoint: string) {
  const { data, loading, error, execute, reset } = useApi<T>();
  
  const put = async (payload: any) => {
    return execute('put', endpoint, payload);
  };

  return { data, loading, error, put, reset };
}

/**
 * Specific hook for DELETE requests
 */
export function useApiDelete<T>(endpoint: string) {
  const { data, loading, error, execute, reset } = useApi<T>();
  
  const deleteRequest = async () => {
    return execute('delete', endpoint);
  };

  return { data, loading, error, delete: deleteRequest, reset };
}