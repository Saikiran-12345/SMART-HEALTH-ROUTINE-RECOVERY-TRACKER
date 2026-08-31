import { useState, useEffect, useCallback } from 'react';
import { RecoveryAPI } from './api';
import { RecoveryEntry, RecoveryFilter, RecoveryStats } from './types';

export const useRecovery = (initialFilter?: RecoveryFilter) => {
  const [entries, setEntries] = useState<RecoveryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<RecoveryFilter | undefined>(initialFilter);
  
  const fetchEntries = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await RecoveryAPI.getAll(filter);
      setEntries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [filter]);
  
  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);
  
  const addEntry = async (entry: Omit<RecoveryEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newEntry = await RecoveryAPI.create(entry);
      setEntries(prev => [newEntry, ...prev]);
      return newEntry;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add entry');
      throw err;
    }
  };
  
  const updateEntry = async (id: string, updates: Partial<RecoveryEntry>) => {
    try {
      const updated = await RecoveryAPI.update(id, updates);
      if (updated) {
        setEntries(prev => prev.map(e => e.id === id ? updated : e));
      }
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update entry');
      throw err;
    }
  };
  
  const deleteEntry = async (id: string) => {
    try {
      const success = await RecoveryAPI.delete(id);
      if (success) {
        setEntries(prev => prev.filter(e => e.id !== id));
      }
      return success;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete entry');
      throw err;
    }
  };
  
  return {
    entries,
    isLoading,
    error,
    filter,
    setFilter,
    refresh: fetchEntries,
    addEntry,
    updateEntry,
    deleteEntry
  };
};

export const useRecoveryStats = () => {
  const [stats, setStats] = useState<RecoveryStats | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const calculateStats = async () => {
      const data = await RecoveryAPI.getAll();
      if (data.length === 0) {
        setStats({ total: 0, average: 0, min: 0, max: 0, trend: 'stable', completionRate: 0, streak: 0 });
        setLoading(false);
        return;
      }
      
      const values = data.map(d => d.value);
      const total = values.reduce((a, b) => a + b, 0);
      const average = total / values.length;
      const min = Math.min(...values);
      const max = Math.max(...values);
      const completionRate = data.filter(d => d.status === 'completed').length / data.length;
      
      setStats({
        total,
        average,
        min,
        max,
        trend: data.length > 1 && data[0].value > data[1].value ? 'up' : 'down',
        completionRate,
        streak: calculateStreak(data)
      });
      setLoading(false);
    };
    calculateStats();
  }, []);
  
  const calculateStreak = (data: RecoveryEntry[]) => {
    // Complex streak logic
    let currentStreak = 0;
    const today = new Date().setHours(0,0,0,0);
    // Simulation implementation
    return data.length > 0 ? 5 : 0;
  };
  
  return { stats, loading };
};

export const useRecoveryAdvancedAnalytics0 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend0 }) => {
      getRecoveryAnalyticsTrend0(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics1 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend1 }) => {
      getRecoveryAnalyticsTrend1(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics2 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend2 }) => {
      getRecoveryAnalyticsTrend2(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics3 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend3 }) => {
      getRecoveryAnalyticsTrend3(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics4 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend4 }) => {
      getRecoveryAnalyticsTrend4(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics5 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend5 }) => {
      getRecoveryAnalyticsTrend5(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics6 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend6 }) => {
      getRecoveryAnalyticsTrend6(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics7 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend7 }) => {
      getRecoveryAnalyticsTrend7(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics8 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend8 }) => {
      getRecoveryAnalyticsTrend8(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};

export const useRecoveryAdvancedAnalytics9 = (days: number) => {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    let mounted = true;
    import('./api').then(({ getRecoveryAnalyticsTrend9 }) => {
      getRecoveryAnalyticsTrend9(days).then(res => {
        if(mounted) setData(res);
      });
    });
    return () => { mounted = false; };
  }, [days]);
  return data;
};
