import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import apiClient from '@/api/client';
import type { Programme, PaginatedResponse } from '@/api/types';

const STORAGE_KEY = 'hub-ai:selectedProgrammeId';

interface ProgrammeContextType {
  selectedProgrammeId: string | undefined;
  selectedProgrammeName: string | undefined;
  setSelectedProgrammeId: (id: string | undefined) => void;
  programmes: Programme[];
}

const ProgrammeContext = createContext<ProgrammeContextType>({
  selectedProgrammeId: undefined,
  selectedProgrammeName: undefined,
  setSelectedProgrammeId: () => {},
  programmes: [],
});

// eslint-disable-next-line react-refresh/only-export-components
export const useProgrammeFilter = () => useContext(ProgrammeContext);

export const ProgrammeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedProgrammeId, setSelectedProgrammeIdState] = useState<string | undefined>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? undefined;
    } catch {
      return undefined;
    }
  });

  const { data: programmesData } = useQuery<PaginatedResponse<Programme>>({
    queryKey: ['programmes'],
    queryFn: async () => {
      const { data } = await apiClient.get('/api/v1/programmes', { params: { limit: 100 } });
      return data;
    },
    staleTime: 120_000,
    // Gracefully handle API errors — context must not crash if endpoint is unavailable
    retry: false,
  });

  const programmes = useMemo(() => programmesData?.items ?? [], [programmesData]);

  const selectedProgrammeName = useMemo(() => {
    if (!selectedProgrammeId || !programmes.length) return undefined;
    return programmes.find((p) => p.id === selectedProgrammeId)?.name;
  }, [selectedProgrammeId, programmes]);

  const setSelectedProgrammeId = useCallback((id: string | undefined) => {
    setSelectedProgrammeIdState(id);
    try {
      if (id) localStorage.setItem(STORAGE_KEY, id);
      else localStorage.removeItem(STORAGE_KEY);
    } catch { /* noop */ }
  }, []);

  const value = useMemo(
    () => ({ selectedProgrammeId, selectedProgrammeName, setSelectedProgrammeId, programmes }),
    [selectedProgrammeId, selectedProgrammeName, setSelectedProgrammeId, programmes],
  );

  return <ProgrammeContext.Provider value={value}>{children}</ProgrammeContext.Provider>;
};
