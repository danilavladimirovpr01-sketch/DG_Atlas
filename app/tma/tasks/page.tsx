'use client';

import { useState, useEffect } from 'react';
import { useTma } from '@/lib/tma-context';
import ChecklistView from '@/components/tma/ChecklistView';

export default function TasksPage() {
  const { isLoading, profile, project } = useTma();
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    if (window.location.hostname === 'localhost') {
      setIsDev(true);
    }
  }, []);

  if (isLoading && !isDev) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="animate-pulse text-zinc-400 text-lg">Загрузка...</div>
      </div>
    );
  }

  if (!profile && !project && !isDev) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <p className="text-zinc-400">Сначала войдите в систему</p>
      </div>
    );
  }

  return <ChecklistView />;
}
