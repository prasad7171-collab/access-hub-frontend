/**
 * useServiceRegistrations — React Query hook to fetch all service registrations
 * from the AI layer registry.
 */
import { useQuery } from '@tanstack/react-query';
import apiClient from '@/api/client';
import type { ServiceRegistrationListResponse } from '@/api/types';
import { MOCK_SERVICE_REGISTRATIONS } from '@/api/mockData';

/**
 * Fetch all service registrations from the AI layer.
 * Optionally filter by app_name on the server side.
 */
export function useServiceRegistrations(appName?: string) {
  return useQuery<ServiceRegistrationListResponse>({
    queryKey: ['service-registrations', appName ?? 'all'],
    queryFn: () =>
      apiClient
        .get('/api/v1/service-registrations', {
          params: { app_name: appName || undefined, limit: 200 },
        })
        .then((r) => r.data)
        .catch((err) => {
          console.warn('Backend API failed, using mock data:', err);
          return MOCK_SERVICE_REGISTRATIONS;
        }),
    staleTime: 60_000,
  });
}
