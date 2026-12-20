import React, {useEffect, useState} from 'react';
import {ArrowRight, Bookmark, Cloud, Trash2} from 'lucide-react';
import {
  loadBookmarks,
  loadLastRead,
  removeBookmarkEntry,
  subscribeBookmarkChanges,
  type BookmarkEntry,
} from '../../utils/bookmarks';
import {useAuth} from '../../context/AuthContext';
import {SHOW_GMAIL_UI} from '../../config/features';

interface BookmarksToolProps {
  onOpenBookmark: (entry: BookmarkEntry) => void;
}

const KIND_LABELS: Record<BookmarkEntry['kind'], string> = {
  quran: 'Qur’an',
  hadith: '40 Hadith',
  adhkar: 'Adhkar',
  hayatuka: 'Hayatuka Ya Ghulam',
  lesson: 'Lesson',
  qa: 'Q&A',
};

export const BookmarksTool: React.FC<BookmarksToolProps> = ({onOpenBookmark}) => {
  const {user, authLoading, signInWithGoogle} = useAuth();
  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(loadBookmarks);
  const [lastRead, setLastRead] = useState<BookmarkEntry | null>(loadLastRead);

  useEffect(() => {
    return subscribeBookmarkChanges((event) => {
      if (event.type === 'hydrated' || event.type === 'bookmark_toggle') {
        setBookmarks(loadBookmarks());
      }
      if (event.type === 'hydrated' || event.type === 'last_read') {
        setLastRead(loadLastRead());
      }
    });
  }, []);

  const handleRemove = (key: string) => {
    const next = removeBookmarkEntry(key);
    setBookmarks(next);
  };

  return (
    <div className="animate-view-in space-y-4">
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Bookmarks
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2C15A] tabular-nums">
              {bookmarks.length} Saved
            </p>
          </div>
          <Bookmark className="h-5 w-5 text-[#F3DC94] shrink-0" />
        </div>
      </section>

      {SHOW_GMAIL_UI && !user && (
        <section className="rounded-2xl bg-white dark:bg-[#0A1935] border border-[#C9A227]/45 p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94]">
              <Cloud className="h-4 w-4" />
            </div>
            <p className="text-xs text-[#081732] dark:text-slate-200 leading-snug">
              Shiga da Gmail don ajiye alamar shafukanka a gajimare.
            </p>
          </div>
          <button
            type="button"
            disabled={authLoading}
            onClick={() => void signInWithGoogle()}
            className="tap-press min-h-[40px] px-3 rounded-xl bg-[#C9A227] text-[#061126] text-xs font-bold whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            Sign In
          </button>
        </section>
      )}

      {lastRead && (
        <section className="space-y-2">
          <div className="px-1 text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
            Continue Reading
          </div>
          <button
            type="button"
            onClick={() => onOpenBookmark(lastRead)}
            className="soft-card group w-full flex items-center justify-between gap-3 rounded-2xl bg-[#081732] dark:bg-[#0F2652] p-4 text-left text-white border border-[#C9A227]/50 hover:border-[#C9A227] shadow-xs"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="text-[11px] font-medium text-[#F3DC94]">
                {KIND_LABELS[lastRead.kind]} · Last Read
              </div>
              <div className="text-sm sm:text-base font-bold text-white truncate">
                {lastRead.title}
              </div>
              <div className="text-xs text-slate-300 truncate">
                {lastRead.subtitle}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#F3DC94] group-hover:translate-x-0.5 transition-transform duration-200 shrink-0" />
          </button>
        </section>
      )}

      <section className="space-y-2.5">
        <div className="px-1 text-xs font-semibold text-[#081732] dark:text-slate-200">
          Waɗanda aka Ajiye
        </div>

        {bookmarks.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#0A1935] p-6 text-center border border-slate-200/85 dark:border-[#1A3361] space-y-1.5">
            <Bookmark className="h-6 w-6 text-slate-300 dark:text-slate-500 mx-auto" />
            <p className="text-sm font-semibold text-[#081732] dark:text-white">
              Babu abin da aka ajiye tukuna
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {bookmarks.map((item, idx) => (
              <div
                key={item.key}
                style={{animationDelay: `${Math.min(idx, 6) * 35}ms`}}
                className="animate-card-enter soft-card flex items-center justify-between gap-2 rounded-2xl bg-white dark:bg-[#0A1935] p-3.5 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => onOpenBookmark(item)}
                  className="flex-1 min-w-0 text-left space-y-0.5 min-h-[44px] flex flex-col justify-center"
                >
                  <div className="text-[11px] font-medium text-[#9A7815] dark:text-[#E2C15A]">
                    {KIND_LABELS[item.kind]}
                  </div>
                  <div className="text-sm font-bold text-[#081732] dark:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {item.subtitle}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(item.key)}
                  aria-label={`Remove bookmark ${item.title}`}
                  className="tap-press min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-[#112752] shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
