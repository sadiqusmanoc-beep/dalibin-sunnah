import React, {useEffect, useState} from 'react';
import {Loader2, MapPin, Navigation, Search, X} from 'lucide-react';
import {
  CALCULATION_METHODS,
  PRESET_CITIES,
  type CalcMethodKey,
  type UserLocation,
} from '../utils/prayerService';

interface LocationModalProps {
  isOpen: boolean;
  currentLocation: UserLocation;
  calcMethod: CalcMethodKey;
  detectingGps: boolean;
  gpsError: string | null;
  onClose: () => void;
  onDetectGps: () => void;
  onSelectCity: (location: UserLocation) => void;
  onSelectMethod: (method: CalcMethodKey) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  currentLocation,
  calcMethod,
  detectingGps,
  gpsError,
  onClose,
  onDetectGps,
  onSelectCity,
  onSelectMethod,
}) => {
  const [cityQuery, setCityQuery] = useState('');
  const [rendered, setRendered] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setClosing(false);
    } else if (rendered) {
      setClosing(true);
      const timer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, 230);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, rendered]);

  if (!rendered) return null;

  const filteredCities = PRESET_CITIES.filter((c) => {
    const q = cityQuery.trim().toLowerCase();
    return (
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#061126]/65 backdrop-blur-sm p-0 sm:p-6 ${
        closing ? 'animate-backdrop-out' : 'animate-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[88vh] w-full sm:max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0A1935] text-[#0A1931] dark:text-white shadow-2xl border border-slate-200 dark:border-[#1A3361] ${
          closing ? 'animate-sheet-out' : 'animate-sheet-up'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-[#1A3361] bg-[#081732] px-6 py-4 text-white">
          <h2 id="location-modal-title" className="font-display text-2xl font-bold text-white">
            Location & Calculation
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location settings"
            className="tap-press min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] sm:pb-6 space-y-6">
          <div>
            <button
              type="button"
              onClick={onDetectGps}
              disabled={detectingGps}
              className="tap-press min-h-[48px] w-full flex items-center justify-center gap-2.5 rounded-2xl bg-[#081732] dark:bg-[#C9A227] px-4 text-sm font-semibold text-white dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-70"
            >
              {detectingGps ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#E2C15A] dark:text-[#061126]" />
              ) : (
                <Navigation className="h-4 w-4 text-[#E2C15A] dark:text-[#061126]" />
              )}
              <span>
                {detectingGps ? 'Detecting location...' : 'Use Device GPS'}
              </span>
            </button>

            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 text-center tabular-nums">
              {currentLocation.source === 'default'
                ? 'Tap above to use your town’s location'
                : currentLocation.label}
            </p>

            {gpsError && (
              <p className="mt-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-2 text-xs text-amber-800 dark:text-amber-200 text-center">
                {gpsError}
              </p>
            )}
          </div>

          <div className="space-y-3">
            <label
              htmlFor="city-search"
              className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              Or Select a City
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="city-search"
                type="search"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder="Search city or country..."
                className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] pl-10 pr-4 text-sm text-[#0A1931] dark:text-white placeholder:text-slate-400 focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {filteredCities.map((city) => {
                const isSelected =
                  currentLocation.source === 'city' &&
                  currentLocation.label.startsWith(city.name);
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onSelectCity({
                        label: `${city.name}, ${city.country}`,
                        latitude: city.latitude,
                        longitude: city.longitude,
                        source: 'city',
                      });
                      onClose();
                    }}
                    className={`tap-press min-h-[44px] flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs border ${
                      isSelected
                        ? 'bg-[#081732] dark:bg-[#C9A227] text-white dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                        : 'bg-white dark:bg-[#061126] text-[#0A1931] dark:text-slate-200 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                    }`}
                  >
                    <MapPin
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected
                          ? 'text-[#E2C15A] dark:text-[#061126]'
                          : 'text-slate-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="font-semibold truncate">{city.name}</div>
                      <div
                        className={`text-[11px] truncate ${
                          isSelected
                            ? 'text-slate-300 dark:text-[#061126]/80'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {city.country}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 dark:border-[#1A3361] pt-4">
            <label
              htmlFor="calc-method-select"
              className="block text-xs font-semibold text-slate-500 dark:text-slate-400"
            >
              Prayer Calculation Method
            </label>
            <select
              id="calc-method-select"
              value={calcMethod}
              onChange={(e) => onSelectMethod(e.target.value as CalcMethodKey)}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] px-3.5 text-sm font-medium text-[#0A1931] dark:text-white focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
            >
              {CALCULATION_METHODS.map((m) => (
                <option key={m.key} value={m.key}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
