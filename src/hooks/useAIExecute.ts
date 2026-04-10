import { useMutation } from '@tanstack/react-query';
import apiClient from '@/api/client';
import type { AIExecuteRequest, AIResponse } from '@/api/types';
import { MOCK_AI_RESPONSES } from '@/api/mockData';

export function useAIExecute<T = unknown>() {
  return useMutation<AIResponse<T>, Error, AIExecuteRequest>({
    mutationFn: (request) =>
      apiClient
        .post<AIResponse<T>>('/v1/ai/execute', request)
        .then((r) => r.data)
        .catch((err) => {
          console.warn('AI execution failed, using mock data for service:', request.service_id);
          const mock = MOCK_AI_RESPONSES[request.service_id];
          if (mock) return mock as AIResponse<T>;
          throw err;
        }),
  });
}
