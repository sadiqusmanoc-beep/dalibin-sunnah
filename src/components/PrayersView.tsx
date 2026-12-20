import React from 'react';
import {MapPin, Navigation, Sun} from 'lucide-react';
import type {DailyPrayerSnapshot, UserLocation} from '../utils/prayerService';

interface PrayersViewProps {
  prayers: DailyPrayerSnapshot;
  location: UserLocation;
  detectingGps: boolean;
  onOpenLocationModal: () => void;
  onDetectGps: () => void;
}

export const PrayersView: React.FC<PrayersViewProps> = ({
  prayers,
  location,
  detectingGps,
  onOpenLocationModal,
  onDetectGps,
}) => {
  return (
    <div className="animate-view-in space-y-5">
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 sm:p-6 text-white shadow-sm border border-transparent dark:border-[#1B3566] space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#F3DC94]">Ta Gaba</p>
            <div className="mt-0.5 flex items-baseline gap-2.5">
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {prayers.nextPrayerName}
              </h1>
              <span className="text-sm font-semibold text-[#E2C15A] tabular-nums">
                {prayers.nextPrayerFormatted}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="tap-press min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-3 text-xs font-medium text-white whitespace-nowrap shrink-0"
          >
            <MapPin className="h-3.5 w-3.5 text-[#E2C15A]" />
            <span className="max-w-[140px] sm:max-w-[180px] truncate">
              {location.label}
            </span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-white/12 pt-4 tabular-nums">
          <span className="text-xs text-slate-300">Sauran Lokaci</span>
          <span className="text-lg font-bold text-white">
            {prayers.countdownText}
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#C9A227] to-[#F3DC94] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{width: `${Math.round(prayers.progressRatio * 100)}%`}}
          />
        </div>
      </section>

      <section aria-labelledby="daily-prayers-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <h2
            id="daily-prayers-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#081732] dark:text-white"
          >
            Yau
          </h2>

          <button
            type="button"
            onClick={onDetectGps}
            disabled={detectingGps}
            className="tap-press min-h-[44px] px-2.5 inline-flex items-center gap-1.5 rounded-xl text-xs font-semibold text-[#0E244D] dark:text-[#E2C15A] hover:bg-slate-100 dark:hover:bg-[#112752] hover:text-[#9A7815] whitespace-nowrap disabled:opacity-60"
          >
            <Navigation className={`h-3.5 w-3.5 ${detectingGps ? 'animate-spin' : ''}`} />
            <span>{detectingGps ? 'Locating...' : 'Refresh GPS'}</span>
          </button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200/85 dark:border-[#1A3361] divide-y divide-slate-100 dark:divide-[#1A3361]/80 overflow-hidden shadow-xs">
          {prayers.entries.map((prayer, idx) => {
            const isSunrise = prayer.id === 'sunrise';
            return (
              <div
                key={prayer.id}
                style={{animationDelay: `${idx * 35}ms`}}
                className={`animate-card-enter flex items-center justify-between px-5 py-4 transition-colors duration-200 ${
                  prayer.isNext
                    ? 'bg-[#081732] dark:bg-[#132C5C] text-white border-l-[3px] border-l-[#C9A227]'
                    : 'bg-white dark:bg-[#0A1935] text-[#0A1931] dark:text-white hover:bg-[#F8FAFD] dark:hover:bg-[#0D2146]/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  {prayer.isNext && (
                    <span
                      className="h-2 w-2 rounded-full bg-[#C9A227] animate-gold-aura shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-sm font-semibold ${
                      prayer.isNext
                        ? 'text-[#F3DC94]'
                        : isSunrise
                          ? 'text-slate-400 dark:text-slate-500'
                          : 'text-[#081732] dark:text-slate-100'
                    }`}
                  >
                    {prayer.name}
                  </span>

                  {isSunrise && <Sun className="h-3.5 w-3.5 text-[#C9A227]" />}
                </div>

                <span
                  className={`text-base font-bold tabular-nums ${
                    prayer.isNext
                      ? 'text-white'
                      : prayer.isPassed
                        ? 'text-slate-400 dark:text-slate-500'
                        : 'text-[#081732] dark:text-white'
                  }`}
                >
                  {prayer.formattedTime}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
