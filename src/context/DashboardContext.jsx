import { createContext, useContext, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import defaultData from '../data/defaultData';
import { STORAGE_KEY } from '../utils/constants';
import { generateId, calculateOverallProgress } from '../utils/helpers';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [data, setData] = useLocalStorage(STORAGE_KEY, defaultData);

  const updateSystem = useCallback((systemId, updates) => {
    setData(prev => ({
      ...prev,
      systems: prev.systems.map(s =>
        s.id === systemId ? { ...s, ...updates } : s
      ),
      settings: { ...prev.settings, lastUpdated: new Date().toISOString() }
    }));
  }, [setData]);

  const addPhase = useCallback((systemId, phase) => {
    setData(prev => ({
      ...prev,
      systems: prev.systems.map(s =>
        s.id === systemId
          ? { ...s, phases: [...s.phases, { ...phase, id: generateId() }] }
          : s
      ),
      settings: { ...prev.settings, lastUpdated: new Date().toISOString() }
    }));
  }, [setData]);

  const updatePhase = useCallback((systemId, phaseId, updates) => {
    setData(prev => ({
      ...prev,
      systems: prev.systems.map(s =>
        s.id === systemId
          ? {
              ...s,
              phases: s.phases.map(p =>
                p.id === phaseId ? { ...p, ...updates } : p
              )
            }
          : s
      ),
      settings: { ...prev.settings, lastUpdated: new Date().toISOString() }
    }));
  }, [setData]);

  const deletePhase = useCallback((systemId, phaseId) => {
    setData(prev => ({
      ...prev,
      systems: prev.systems.map(s =>
        s.id === systemId
          ? { ...s, phases: s.phases.filter(p => p.id !== phaseId) }
          : s
      ),
      settings: { ...prev.settings, lastUpdated: new Date().toISOString() }
    }));
  }, [setData]);

  const addStatusUpdate = useCallback((update) => {
    setData(prev => ({
      ...prev,
      statusUpdates: [
        { ...update, id: generateId(), timestamp: new Date().toISOString() },
        ...prev.statusUpdates
      ],
      settings: { ...prev.settings, lastUpdated: new Date().toISOString() }
    }));
  }, [setData]);

  const deleteStatusUpdate = useCallback((updateId) => {
    setData(prev => ({
      ...prev,
      statusUpdates: prev.statusUpdates.filter(u => u.id !== updateId),
      settings: { ...prev.settings, lastUpdated: new Date().toISOString() }
    }));
  }, [setData]);

  const importData = useCallback((newData) => {
    setData({ ...newData, settings: { ...newData.settings, lastUpdated: new Date().toISOString() } });
  }, [setData]);

  const resetData = useCallback(() => {
    setData({ ...defaultData, settings: { ...defaultData.settings, lastUpdated: new Date().toISOString() } });
  }, [setData]);

  const enrichedSystems = data.systems.map(s => ({
    ...s,
    overallProgress: calculateOverallProgress(s.phases)
  }));

  return (
    <DashboardContext.Provider value={{
      data: { ...data, systems: enrichedSystems },
      updateSystem,
      addPhase,
      updatePhase,
      deletePhase,
      addStatusUpdate,
      deleteStatusUpdate,
      importData,
      resetData,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider');
  return ctx;
}
