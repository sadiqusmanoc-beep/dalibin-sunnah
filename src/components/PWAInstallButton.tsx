import React, {useState} from 'react';
import {Capacitor} from '@capacitor/core';
import {Download, Smartphone, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'card' | 'drawer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'card',
}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled || Capacitor.isNativePlatform()) {
    return null;
  }

  const handlePress = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  if (!isInstallable && !isIOS && variant === 'drawer') {
    return null;
  }

  const trigger =
    variant === 'drawer' ? (
      <button
        type="button"
        onClick={() => void handlePress()}
        className="tap-press w-full min-h-[44px] flex items-center gap-3 px-3 rounded-xl text-sm font-medium text-[#F3DC94] bg-white/8 hover:bg-white/15"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span className="truncate">Install App</span>
      </button>
    ) : (
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-[#F3DC94]">
            <Smartphone className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white truncate">
              Install App
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
              Works offline anytime
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void handlePress()}
          className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4" />
          <span>Install</span>
        </button>
      </section>
    );

  return (
    <>
      {trigger}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061126]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#0A1935] p-5 border border-slate-200 dark:border-[#1A3361] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id="pwa-install-guide-title"
                className="font-display text-lg font-bold text-[#081732] dark:text-white"
              >
                Sanya App a Waya
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close"
                className="tap-press min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-[#081732] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-decimal pl-5">
                <li>
                  Danna maɓallin <strong>Share</strong> (alama ta akwati da kibiya) a ƙasan Safari.
                </li>
                <li>
                  Shiga ƙasa sannan ka zaɓi <strong>Add to Home Screen</strong>.
                </li>
                <li>
                  Danna <strong>Add</strong> domin sanya Ɗalibin Sunnah a allon wayarka.
                </li>
              </ol>
            ) : (
              <ol className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-decimal pl-5">
                <li>
                  Buɗe maɓallin zaɓi na browser (<strong>⋮</strong> a Chrome ko Edge).
                </li>
                <li>
                  Zaɓi <strong>Install app</strong> ko <strong>Add to Home screen</strong>.
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="tap-press min-h-[44px] w-full rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};
