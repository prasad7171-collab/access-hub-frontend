/**
 * usePatients — React Query hooks for patient data.
 * Wraps fetchPatients / fetchPatientById with caching and loading states.
 */
import { useQuery } from '@tanstack/react-query';
import { fetchPatients, fetchPatientById } from '@/api/patients';

export function usePatients() {
  return useQuery({
    queryKey: ['patients'],
    queryFn: fetchPatients,
    staleTime: 5 * 60 * 1000, // 5 min
  });
}

export function usePatientById(id: string | undefined) {
  return useQuery({
    queryKey: ['patients', id],
    queryFn: () => fetchPatientById(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}
