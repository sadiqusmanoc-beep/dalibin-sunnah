import React, {useEffect, useState} from 'react';
import {WifiOff} from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-16 lg:bottom-4 left-3 z-40 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] px-3 py-2 text-xs font-semibold text-[#F3DC94] dark:text-[#061126] border border-[#C9A227]/50 shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>Babu Intanet — Karatun Offline</span>
    </div>
  );
};
