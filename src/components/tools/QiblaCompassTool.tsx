import React, {useEffect, useMemo, useState} from 'react';
import {Compass, MapPin, Navigation} from 'lucide-react';
import {computeQiblaBearing, type UserLocation} from '../../utils/prayerService';

interface QiblaCompassToolProps {
  location: UserLocation;
  onOpenLocationModal: () => void;
}

interface DeviceOrientationEventWithPermission extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

export const QiblaCompassTool: React.FC<QiblaCompassToolProps> = ({
  location,
  onOpenLocationModal,
}) => {
  const [heading, setHeading] = useState<number | null>(null);
  const [compassActive, setCompassActive] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const qibla = useMemo(
    () => computeQiblaBearing(location.latitude, location.longitude),
    [location.latitude, location.longitude],
  );

  useEffect(() => {
    if (!compassActive) return;

    const handleOrientation = (event: Event) => {
      const e = event as DeviceOrientationEventWithPermission;
      if (typeof e.webkitCompassHeading === 'number') {
        setHeading(e.webkitCompassHeading);
        return;
      }
      if (typeof e.alpha === 'number') {
        // Fallback for non-iOS browsers
        const adjusted = (360 - e.alpha) % 360;
        setHeading(adjusted);
      }
    };

    window.addEventListener('deviceorientationabsolute', handleOrientation, true);
    window.addEventListener('deviceorientation', handleOrientation, true);

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation, true);
      window.removeEventListener('deviceorientation', handleOrientation, true);
    };
  }, [compassActive]);

  const enableCompass = async () => {
    setStatusMessage(null);
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setStatusMessage(
        'Na’urar nuna alkibla kai-tsaye ba ta samuwa a wannan wayar. Yi amfani da mizanin Arewa da ke ƙasa.',
      );
      return;
    }

    const DOE = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    if (typeof DOE.requestPermission === 'function') {
      try {
        const permission = await DOE.requestPermission();
        if (permission === 'granted') {
          setCompassActive(true);
        } else {
          setStatusMessage(
            'An hana izinin alkibla. Za ka iya bin kusurwar da ke ƙasa dangane da Arewa.',
          );
        }
      } catch {
        setStatusMessage('Ba a iya kunna alkibla yanzu ba.');
      }
    } else {
      setCompassActive(true);
      window.setTimeout(() => {
        setHeading((curr) => {
          if (curr === null) {
            setStatusMessage(
              'Ana jiran na’urar waya. Juya wayar a siffar lamba 8 ko ka bi alamar Arewa.',
            );
          }
          return curr;
        });
      }, 1500);
    }
  };

  // Relative angle from device top to Qibla
  const relativeAngle =
    heading !== null ? (qibla.degrees - heading + 360) % 360 : qibla.degrees;
  const deviation =
    heading !== null ? Math.min(relativeAngle, 360 - relativeAngle) : null;
  const aligned = deviation !== null && deviation <= 8;

  return (
    <div className="animate-view-in space-y-4">
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Qibla Compass
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#E2C15A]">
              {location.label}
            </p>
          </div>
          <Compass className="h-5 w-5 text-[#F3DC94] shrink-0" />
        </div>
      </section>

      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-6 border border-slate-200/90 dark:border-[#1A3361] flex flex-col items-center text-center space-y-5 shadow-xs">
        {/* Live Rotating Compass Dial */}
        <div className="relative h-64 w-64 flex items-center justify-center">
          {/* Outer fixed indicator at top */}
          <div
            aria-hidden="true"
            className="absolute -top-1 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-[#C9A227] border-2 border-white dark:border-[#0A1935] z-20"
          />

          {/* Rotating Dial (rotates opposite to phone heading when live) */}
          <div
            className={`relative h-60 w-60 rounded-full border-4 bg-[#F6F8FC] dark:bg-[#061126] transition-[transform,border-color,box-shadow] duration-200 ease-out flex items-center justify-center ${
              aligned
                ? 'border-emerald-500 shadow-[0_0_32px_-6px_rgba(16,185,129,0.45)]'
                : 'border-[#081732] dark:border-[#1E3A6E]'
            }`}
            style={{
              transform: `rotate(${heading !== null ? -heading : 0}deg)`,
            }}
          >
            <span className="absolute top-2.5 text-xs font-bold text-[#9A7815] dark:text-[#F3DC94]">
              N
            </span>
            <span className="absolute bottom-2.5 text-xs font-semibold text-slate-400">
              S
            </span>
            <span className="absolute right-3 text-xs font-semibold text-slate-400">
              E
            </span>
            <span className="absolute left-3 text-xs font-semibold text-slate-400">
              W
            </span>

            {/* Qibla Bearing Arrow */}
            <div
              className="absolute inset-0 flex items-start justify-center"
              style={{transform: `rotate(${qibla.degrees}deg)`}}
            >
              <div className="mt-7 flex flex-col items-center">
                <Navigation
                  className={`h-7 w-7 ${
                    aligned
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-[#C9A227]'
                  }`}
                  fill="currentColor"
                />
                <div className="h-20 w-0.5 bg-[#C9A227]/70 rounded-full" />
              </div>
            </div>

            {/* Center Ka'bah Icon Marker */}
            <div className="relative z-10 h-11 w-11 rounded-xl bg-[#081732] dark:bg-[#153166] border-2 border-[#C9A227] flex items-center justify-center text-[#F3DC94] shadow-sm">
              <div className="h-4 w-4 rounded-xs bg-[#C9A227]" />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-2xl font-bold text-[#081732] dark:text-white tabular-nums">
            {qibla.degrees}° {qibla.cardinal}
          </div>
          <p
            className={`text-xs font-semibold ${
              aligned
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {heading !== null
              ? aligned
                ? 'Ta Daidaita'
                : `Juya ${Math.round(deviation ?? 0)}°`
              : 'Arewa'}
          </p>
        </div>

        {statusMessage && (
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
            {statusMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => void enableCompass()}
            className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] whitespace-nowrap"
          >
            <Compass className="h-4 w-4" />
            <span>{compassActive ? 'Compass Active' : 'Enable Compass'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 text-[#C9A227]" />
            <span>Change Location</span>
          </button>
        </div>
      </section>
    </div>
  );
};
