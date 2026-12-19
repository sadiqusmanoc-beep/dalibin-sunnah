import React, {useEffect, useRef, useState} from 'react';
import {BrandEmblem} from './BrandEmblem';

interface SplashScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onComplete,
  durationMs = 4500,
}) => {
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const fadeLeadMs = 450;
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, Math.max(800, durationMs - fadeLeadMs));

    const finishTimer = window.setTimeout(() => {
      onCompleteRef.current();
    }, durationMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [durationMs]);

  return (
    <div
      role="status"
      aria-label="Launching Ɗalibin Sunnah"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#061126] via-[#091B3D] to-[#07132A] px-6 py-12 pt-safe pb-safe text-white transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle radial glow behind emblem */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(201,162,39,0.12)_0%,rgba(14,36,77,0.28)_45%,transparent_75%)]"
        aria-hidden="true"
      />

      {/* Top spacer for balanced vertical framing */}
      <div className="h-6" />

      {/* Center Emblem + Brand Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <BrandEmblem size={124} animated />

        <div
          className="mt-8 animate-fade-up"
          style={{animationDelay: '320ms'}}
        >
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Ɗalibin Sunnah
          </h1>
          <div className="mx-auto mt-3 h-[1.5px] w-14 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="mt-3 text-sm sm:text-base font-medium tracking-wide text-slate-200/90">
            Da'wah - Learn - Practice
          </p>
        </div>
      </div>

      {/* Subtle Bottom Progress Bar */}
      <div
        className="relative z-10 flex w-full max-w-xs flex-col items-center pb-4 animate-fade-up"
        style={{animationDelay: '480ms'}}
      >
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/12">
          <div
            className="h-full w-full rounded-full bg-gradient-to-r from-[#C9A227] via-[#F3DC94] to-[#C9A227] animate-splash-progress"
            style={{'--splash-duration': `${durationMs}ms`} as React.CSSProperties}
          />
        </div>
      </div>
    </div>
  );
};
