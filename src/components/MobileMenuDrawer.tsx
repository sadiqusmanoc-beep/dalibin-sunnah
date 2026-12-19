import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {
  Bookmark,
  BookMarked,
  BookOpen,
  Calculator,
  CalendarDays,
  ChevronRight,
  Clock,
  Compass,
  Feather,
  Grid2x2,
  Home,
  MessageCircleQuestion,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import {type BookmarkEntry} from '../utils/bookmarks';
import {BrandEmblem} from './BrandEmblem';
import {type MoreToolId} from './MoreView';
import {PWAInstallButton} from './PWAInstallButton';

export type DrawerDestination =
  | {type: 'tab'; tab: 'dashboard' | 'prayers' | 'quran' | 'hadith' | 'adhkar' | 'hayatuka' | 'more' | 'settings'}
  | {type: 'qa'}
  | {type: 'tool'; tool: MoreToolId}
  | {type: 'continue-reading'}
  | {type: 'replay'};

interface MobileMenuDrawerProps {
  isOpen: boolean;
  activeTab: string;
  lastRead?: BookmarkEntry | null;
  initialScrollTop?: number;
  focusItemId?: string | null;
  onClose: () => void;
  onNavigate: (dest: DrawerDestination, itemId: string, scrollTop: number) => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  activeTab,
  lastRead = null,
  initialScrollTop = 0,
  focusItemId = null,
  onClose,
  onNavigate,
}) => {
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setClosing(false);
    } else if (rendered) {
      setClosing(true);
      const timer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, rendered]);

  // Restore exact drawer scroll position and ensure tapped item stays aligned
  useLayoutEffect(() => {
    if (!isOpen || !rendered) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const applyScroll = () => {
      container.scrollTop = initialScrollTop;
      if (focusItemId) {
        const target = container.querySelector<HTMLElement>(
          `[data-drawer-item="${focusItemId}"]`,
        );
        if (target) {
          target.scrollIntoView({block: 'nearest', behavior: 'instant' as ScrollBehavior});
        }
      }
    };

    applyScroll();
    const raf = window.requestAnimationFrame(applyScroll);
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, rendered, initialScrollTop, focusItemId]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!rendered) return null;

  const isHighlighted = (id: string) =>
    focusItemId ? focusItemId === id : activeTab === id;

  const mainItems: {
    id: string;
    label: string;
    icon: React.ReactNode;
    dest: DrawerDestination;
  }[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <Home className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'dashboard'},
    },
    {
      id: 'prayers',
      label: 'Prayer Times',
      icon: <Clock className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'prayers'},
    },
    {
      id: 'quran',
      label: 'Noble Qur’an',
      icon: <BookOpen className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'quran'},
    },
    {
      id: 'hadith',
      label: '40 Hadith Nawawi',
      icon: <BookMarked className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'hadith'},
    },
    {
      id: 'adhkar',
      label: 'Adhkar & Hisnul Muslim',
      icon: <Sparkles className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'adhkar'},
    },
    {
      id: 'hayatuka',
      label: 'Hayatuka Ya Ghulam',
      icon: <Feather className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'hayatuka'},
    },
    {
      id: 'more',
      label: 'More Features',
      icon: <Grid2x2 className="h-4 w-4" />,
      dest: {type: 'tab', tab: 'more'},
    },
  ];

  const toolItems: {
    id: string;
    label: string;
    icon: React.ReactNode;
    dest: DrawerDestination;
  }[] = [
    {
      id: 'qa',
      label: 'Q&A / Fatawa',
      icon: <MessageCircleQuestion className="h-4 w-4" />,
      dest: {type: 'qa'},
    },
    {
      id: 'tasbih',
      label: 'Digital Tasbih',
      icon: <Sparkles className="h-4 w-4" />,
      dest: {type: 'tool', tool: 'tasbih'},
    },
    {
      id: 'zakat',
      label: 'Zakat Calculator',
      icon: <Calculator className="h-4 w-4" />,
      dest: {type: 'tool', tool: 'zakat'},
    },
    {
      id: 'fasting',
      label: 'Sunnah Fasting',
      icon: <CalendarDays className="h-4 w-4" />,
      dest: {type: 'tool', tool: 'fasting'},
    },
    {
      id: 'bookmarks',
      label: 'Saved Bookmarks',
      icon: <Bookmark className="h-4 w-4" />,
      dest: {type: 'tool', tool: 'bookmarks'},
    },
    {
      id: 'qibla',
      label: 'Qibla Compass',
      icon: <Compass className="h-4 w-4" />,
      dest: {type: 'tool', tool: 'qibla'},
    },
  ];

  const handlePick = (dest: DrawerDestination, itemId: string) => {
    const scrollTop = scrollContainerRef.current?.scrollTop ?? 0;
    onClose();
    onNavigate(dest, itemId, scrollTop);
  };

  return (
    <div
      className="lg:hidden fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Main Menu"
    >
      {/* Dim backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className={`fixed inset-0 bg-[#040B1A]/70 backdrop-blur-[2px] cursor-default ${
          closing ? 'animate-backdrop-out' : 'animate-backdrop-in'
        }`}
      />

      {/* Slide-out left drawer */}
      <aside
        className={`relative z-10 flex h-full w-[285px] max-w-[84vw] flex-col bg-[#081732] dark:bg-[#071229] text-white border-r border-[#1A3566] shadow-2xl ${
          closing ? 'animate-drawer-out' : 'animate-drawer-in'
        }`}
      >
        {/* Drawer Header */}
        <div className="pt-safe border-b border-white/10">
          <div className="flex items-center justify-between gap-2 px-4 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandEmblem size={30} />
            <span className="font-display text-lg font-bold tracking-tight text-white truncate">
              Ɗalibin Sunnah
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="tap-press min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
          </div>
        </div>

        {/* Scrollable menu sections */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
        >
          {lastRead && (
            <button
              type="button"
              data-drawer-item="continue-reading"
              onClick={() =>
                handlePick({type: 'continue-reading'}, 'continue-reading')
              }
              className="tap-press w-full text-left rounded-xl bg-[#0E244D] p-3 border border-[#C9A227]/50 hover:border-[#C9A227] flex items-center justify-between gap-2.5 transition-colors"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C9A227] text-[#061126]">
                  <BookOpen className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#F3DC94]">
                    Continue Reading
                  </div>
                  <div className="text-xs font-bold text-white truncate">
                    {lastRead.title}
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#F3DC94]" />
            </button>
          )}

          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2C15A]">
              Main Sections
            </div>
            {mainItems.map((item, idx) => {
              const active = isHighlighted(item.id);
              const returning = focusItemId === item.id;
              return (
                <button
                  key={item.id}
                  data-drawer-item={item.id}
                  type="button"
                  onClick={() => handlePick(item.dest, item.id)}
                  style={focusItemId ? undefined : {animationDelay: `${idx * 25}ms`}}
                  className={`${
                    focusItemId ? '' : 'animate-fade-up '
                  }tap-press w-full min-h-[44px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium ${
                    active
                      ? `bg-[#C9A227] text-[#061126] font-semibold ${
                          returning ? 'ring-2 ring-[#F3DC94]/70' : ''
                        }`
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-white/10 pt-4">
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#E2C15A]">
              Tools & Fatawa
            </div>
            {toolItems.map((item, idx) => {
              const active = isHighlighted(item.id);
              const returning = focusItemId === item.id;
              return (
                <button
                  key={item.id}
                  data-drawer-item={item.id}
                  type="button"
                  onClick={() => handlePick(item.dest, item.id)}
                  style={
                    focusItemId ? undefined : {animationDelay: `${140 + idx * 25}ms`}
                  }
                  className={`${
                    focusItemId ? '' : 'animate-fade-up '
                  }tap-press w-full min-h-[44px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium ${
                    active
                      ? `bg-[#C9A227] text-[#061126] font-semibold ${
                          returning ? 'ring-2 ring-[#F3DC94]/70' : ''
                        }`
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className={active ? 'text-[#061126]' : 'text-[#F3DC94]'}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer action */}
        <div className="border-t border-white/10 p-3 pb-safe space-y-1.5">
          <PWAInstallButton variant="drawer" />
          <button
            data-drawer-item="settings"
            type="button"
            onClick={() => handlePick({type: 'tab', tab: 'settings'}, 'settings')}
            className={`tap-press w-full min-h-[44px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium ${
              isHighlighted('settings')
                ? `bg-[#C9A227] text-[#061126] font-semibold ${
                    focusItemId === 'settings' ? 'ring-2 ring-[#F3DC94]/70' : ''
                  }`
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
