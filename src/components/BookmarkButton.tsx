import React, {useEffect, useState} from 'react';
import {Bookmark} from 'lucide-react';
import {
  isBookmarked,
  toggleBookmarkEntry,
  type BookmarkEntry,
} from '../utils/bookmarks';

interface BookmarkButtonProps {
  entry: Omit<BookmarkEntry, 'key' | 'savedAt'>;
  variant?: 'dark' | 'light';
}

export const BookmarkButton: React.FC<BookmarkButtonProps> = ({
  entry,
  variant = 'dark',
}) => {
  const [saved, setSaved] = useState<boolean>(() =>
    isBookmarked(entry.kind, entry.targetId),
  );

  useEffect(() => {
    setSaved(isBookmarked(entry.kind, entry.targetId));
  }, [entry.kind, entry.targetId]);

  const handleToggle = () => {
    const result = toggleBookmarkEntry(entry);
    setSaved(result.saved);
  };

  const baseStyles =
    variant === 'dark'
      ? saved
        ? 'bg-[#C9A227] text-[#061126] border-[#C9A227]'
        : 'bg-white/10 text-[#F3DC94] border-white/15 hover:bg-white/15'
      : saved
        ? 'bg-[#C9A227] text-[#061126] border-[#C9A227]'
        : 'bg-white dark:bg-[#0A1935] text-[#081732] dark:text-[#F3DC94] border-slate-200 dark:border-[#1F3A6D] hover:border-[#C9A227]';

  return (
    <button
      key={saved ? 'saved' : 'unsaved'}
      type="button"
      onClick={handleToggle}
      aria-label={saved ? 'Remove bookmark' : 'Save bookmark'}
      aria-pressed={saved}
      className={`tap-press min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border ${
        saved ? 'animate-pop' : ''
      } ${baseStyles}`}
    >
      <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
};
