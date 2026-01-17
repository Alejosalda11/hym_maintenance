import { useState } from 'react';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>() {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const execute = async (apiFunc: () => Promise<any>) => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await apiFunc();
      setState({ data: response.data, loading: false, error: null });
      return response;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
      setState({ data: null, loading: false, error: errorMessage });
      throw error;
    }
  };

  return { ...state, execute };
}