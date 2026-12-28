import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Compass, MapPin, Navigation, RotateCcw} from 'lucide-react';
import {computeQiblaBearing, type UserLocation} from '../../utils/prayerService';

interface QiblaCompassToolProps {
  location: UserLocation;
  onOpenLocationModal: () => void;
}

interface DeviceOrientationEventWithExtras extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

/** Smoothly interpolates circular angles (0..360) without jumping at North (0/360). */
function smoothHeading(prev: number | null, next: number, alpha = 0.2): number {
  const normalized = ((next % 360) + 360) % 360;
  if (prev === null) return normalized;
  let delta = normalized - prev;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  return ((prev + delta * alpha) % 360 + 360) % 360;
}

export const QiblaCompassTool: React.FC<QiblaCompassToolProps> = ({
  location,
  onOpenLocationModal,
}) => {
  const [heading, setHeading] = useState<number | null>(null);
  const [compassActive, setCompassActive] = useState(false);
  const [sensorSource, setSensorSource] = useState<'none' | 'absolute' | 'relative'>('none');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const hasAbsoluteRef = useRef(false);
  const headingRef = useRef<number | null>(null);

  const isLocationUnset = location.source === 'default';

  const qibla = useMemo(
    () => computeQiblaBearing(location.latitude, location.longitude),
    [location.latitude, location.longitude],
  );

  useEffect(() => {
    if (!compassActive) return;
    hasAbsoluteRef.current = false;
    headingRef.current = null;
    setSensorSource('none');

    const applyHeading = (raw: number, source: 'absolute' | 'relative') => {
      const next = smoothHeading(headingRef.current, raw, 0.22);
      headingRef.current = next;
      setHeading(next);
      setSensorSource(source);
    };

    const handleAbsolute = (event: Event) => {
      const e = event as DeviceOrientationEventWithExtras;
      if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
        hasAbsoluteRef.current = true;
        applyHeading(e.webkitCompassHeading, 'absolute');
        return;
      }
      if (typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
        hasAbsoluteRef.current = true;
        // W3C absolute alpha increases counter-clockwise from North -> clockwise compass heading is 360 - alpha
        applyHeading(360 - e.alpha, 'absolute');
      }
    };

    const handleRelative = (event: Event) => {
      const e = event as DeviceOrientationEventWithExtras;
      // Prefer iOS webkitCompassHeading even on standard deviceorientation event
      if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
        hasAbsoluteRef.current = true;
        applyHeading(e.webkitCompassHeading, 'absolute');
        return;
      }
      // On Android, ignore relative deviceorientation whenever absolute events are available
      if (hasAbsoluteRef.current) return;
      if (e.absolute === true && typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
        hasAbsoluteRef.current = true;
        applyHeading(360 - e.alpha, 'absolute');
        return;
      }
      if (typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
        applyHeading(360 - e.alpha, 'relative');
      }
    };

    window.addEventListener('deviceorientationabsolute', handleAbsolute, true);
    window.addEventListener('deviceorientation', handleRelative, true);

    const fallbackTimer = window.setTimeout(() => {
      if (headingRef.current === null) {
        setStatusMessage(
          'Ba a sami siginar na’urar magnetometer ba. Tabbatar wayarka tana da compass, sannan ka juya ta a siffar lamba 8 nesa da ƙarfe ko maganadisu.',
        );
      }
    }, 2200);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('deviceorientationabsolute', handleAbsolute, true);
      window.removeEventListener('deviceorientation', handleRelative, true);
    };
  }, [compassActive]);

  const enableCompass = async () => {
    setStatusMessage(null);
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setStatusMessage(
        'Na’urar nuna alkibla kai-tsaye ba ta samuwa a wannan wayar. Yi amfani da kusurwar da ke ƙasa dangane da Arewa.',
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
      if (compassActive) {
        // Re-calibrate by toggling off and back on cleanly
        setCompassActive(false);
        setHeading(null);
        window.setTimeout(() => setCompassActive(true), 80);
      } else {
        setCompassActive(true);
      }
    }
  };

  // Relative angle from device top to Qibla
  const relativeAngle =
    heading !== null ? (qibla.degrees - heading + 360) % 360 : qibla.degrees;
  const deviation =
    heading !== null ? Math.min(relativeAngle, 360 - relativeAngle) : null;
  const aligned = !isLocationUnset && deviation !== null && deviation <= 8;

  return (
    <div className="animate-view-in space-y-4">
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Qibla Compass
            </h1>
            <button
              type="button"
              onClick={onOpenLocationModal}
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#E2C15A] hover:text-white transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                {isLocationUnset ? 'Set Your Location' : location.label}
              </span>
            </button>
          </div>
          <Compass className="h-5 w-5 text-[#F3DC94] shrink-0" />
        </div>
      </section>

      {isLocationUnset && (
        <section className="rounded-2xl bg-[#FFF8E1] dark:bg-[#1E1A0C] border border-[#C9A227]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs leading-relaxed text-[#5C4600] dark:text-[#F3DC94]">
            Da fatan za ka saita garinka ko ka kunna GPS domin a lissafa daidaitacciyar alkiblar Ka’bah daga inda kake.
          </p>
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="tap-press min-h-[40px] px-4 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] whitespace-nowrap shrink-0"
          >
            Set Location
          </button>
        </section>
      )}

      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-6 border border-slate-200/90 dark:border-[#1A3361] flex flex-col items-center text-center space-y-5 shadow-xs">
        {/* Live Rotating Compass Dial */}
        <div className="relative h-64 w-64 flex items-center justify-center">
          {/* Outer fixed indicator at top */}
          <div
            aria-hidden="true"
            className={`absolute -top-1 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-[#0A1935] z-20 transition-colors ${
              aligned ? 'bg-emerald-500' : 'bg-[#C9A227]'
            }`}
          />

          {/* Rotating Dial (rotates opposite to phone heading when live) */}
          <div
            className={`relative h-60 w-60 rounded-full border-4 bg-[#F6F8FC] dark:bg-[#061126] transition-[border-color,box-shadow] duration-200 ease-out flex items-center justify-center ${
              aligned
                ? 'border-emerald-500 shadow-[0_0_32px_-6px_rgba(16,185,129,0.45)]'
                : 'border-[#081732] dark:border-[#1E3A6E]'
            }`}
            style={{
              transform: `rotate(${heading !== null ? -heading : 0}deg)`,
            }}
          >
            {/* Subtle degree tick ring */}
            {Array.from({length: 12}).map((_, idx) => (
              <div
                key={idx}
                aria-hidden="true"
                className="absolute inset-1.5 flex justify-center pointer-events-none"
                style={{transform: `rotate(${idx * 30}deg)`}}
              >
                <span
                  className={`block w-0.5 rounded-full ${
                    idx % 3 === 0 ? 'h-2 bg-[#C9A227]/70' : 'h-1.5 bg-slate-300 dark:bg-slate-600'
                  }`}
                />
              </div>
            ))}

            <span className="absolute top-3.5 text-xs font-bold text-[#9A7815] dark:text-[#F3DC94]">
              N
            </span>
            <span className="absolute bottom-3.5 text-xs font-semibold text-slate-400">
              S
            </span>
            <span className="absolute right-3.5 text-xs font-semibold text-slate-400">
              E
            </span>
            <span className="absolute left-3.5 text-xs font-semibold text-slate-400">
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
                <div
                  className={`h-20 w-0.5 rounded-full ${
                    aligned ? 'bg-emerald-500/80' : 'bg-[#C9A227]/75'
                  }`}
                />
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
            {isLocationUnset ? '—' : `${qibla.degrees}° ${qibla.cardinal}`}
          </div>
          <p
            className={`text-xs font-semibold ${
              aligned
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {isLocationUnset
              ? 'Location required'
              : heading !== null
                ? aligned
                  ? 'Alkibla Ta Daidaita'
                  : `Juya wayar ${Math.round(deviation ?? 0)}°`
                : 'Daga Arewa (North)'}
          </p>
          {compassActive && sensorSource === 'relative' && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300 max-w-xs mx-auto leading-relaxed">
              Na’urar tana amfani da compass na ɗan lokaci. Ajiye wayar a kwance kuma ka juya ta a siffar lamba 8 don ƙarin daidaito.
            </p>
          )}
        </div>

        {statusMessage && (
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
            {statusMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => void enableCompass()}
            className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] whitespace-nowrap"
          >
            {compassActive ? (
              <RotateCcw className="h-4 w-4" />
            ) : (
              <Compass className="h-4 w-4" />
            )}
            <span>{compassActive ? 'Recalibrate' : 'Enable Compass'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenLocationModal}
            className="tap-press min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 text-[#C9A227]" />
            <span>{isLocationUnset ? 'Set Location' : 'Change Location'}</span>
          </button>
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed border-t border-slate-100 dark:border-[#162C54] pt-3">
          Nasiha: Ajiye wayar a kwance a tafin hannu, nesa da ƙarfe ko murfin waya mai maganadisu.
        </p>
      </section>
    </div>
  );
};
