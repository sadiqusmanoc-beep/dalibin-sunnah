import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, Feather} from 'lucide-react';
import {HAYATUKA_SECTIONS, type HayatukaSection} from '../data/hayatukaData';
import {recordLastRead} from '../utils/bookmarks';
import {restoreScroll, saveScroll} from '../utils/scrollMemory';
import {useReadingPositionMemory} from '../hooks/useReadingPositionMemory';
import {BookmarkButton} from './BookmarkButton';
import {ShareButton} from './ShareButton';

interface HayatukaViewProps {
  largeText?: boolean;
  selectedSectionId: string | null;
  onSelectSectionId: (id: string | null) => void;
}

function buildShareText(section: HayatukaSection): string {
  const arParts: string[] = [
    section.arabicTitle,
    section.arabicTitleTranslation,
  ];
  if (section.bismillah) arParts.push(section.bismillah);
  if (section.arabicParagraphs?.length) {
    arParts.push(...section.arabicParagraphs);
  }
  if (section.qaItems?.length) {
    arParts.push(
      ...section.qaItems.map(
        (qa) => `${qa.num}- ${qa.questionAr}\n${qa.answerAr}`,
      ),
    );
  }
  if (section.evidenceAr?.length) arParts.push(...section.evidenceAr);
  if (section.reflectionAr) {
    arParts.push(
      `${section.reflectionAr.heading}\n${section.reflectionAr.question}`,
    );
  }

  const haParts: string[] = ['Fassara da Hausa:'];
  if (section.hausaParagraphs?.length) {
    haParts.push(...section.hausaParagraphs);
  }
  if (section.qaItems?.length) {
    haParts.push(
      ...section.qaItems.map(
        (qa, i) => `${i + 1}. ${qa.questionHa}\n${qa.answerHa}`,
      ),
    );
  }
  if (section.evidenceHa?.length) haParts.push(...section.evidenceHa);
  if (section.reflectionHa) {
    haParts.push(
      `${section.reflectionHa.heading}\n${section.reflectionHa.question}`,
    );
  }
  haParts.push(`Bayani:\n${section.hausaExplanation}`);

  return `${arParts.join('\n\n')}\n\n---\n\n${haParts.join('\n\n')}`;
}

export const HayatukaView: React.FC<HayatukaViewProps> = ({
  largeText = false,
  selectedSectionId,
  onSelectSectionId,
}) => {
  const prevSectionRef = useRef<string | null>(selectedSectionId);
  const [prevSectionForAnim, setPrevSectionForAnim] = useState<string | null>(
    selectedSectionId,
  );
  const [listAnim, setListAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');
  const [detailAnim, setDetailAnim] = useState<
    'animate-view-in' | 'animate-view-back'
  >('animate-view-in');

  if (prevSectionForAnim !== selectedSectionId) {
    setPrevSectionForAnim(selectedSectionId);
    if (prevSectionForAnim !== null && selectedSectionId === null) {
      setListAnim('animate-view-back');
    } else if (prevSectionForAnim === null && selectedSectionId !== null) {
      setListAnim('animate-view-in');
      setDetailAnim('animate-view-in');
    } else if (prevSectionForAnim !== null && selectedSectionId !== null) {
      const prevIdx = HAYATUKA_SECTIONS.findIndex(
        (s) => s.id === prevSectionForAnim,
      );
      const nextIdx = HAYATUKA_SECTIONS.findIndex(
        (s) => s.id === selectedSectionId,
      );
      setDetailAnim(
        nextIdx !== -1 && prevIdx !== -1 && nextIdx < prevIdx
          ? 'animate-view-back'
          : 'animate-view-in',
      );
    }
  }

  const selectedSection = useMemo(() => {
    if (!selectedSectionId) return null;
    return HAYATUKA_SECTIONS.find((s) => s.id === selectedSectionId) ?? null;
  }, [selectedSectionId]);

  useReadingPositionMemory({
    key: selectedSection ? `hayatuka:${selectedSection.id}` : null,
    isReady: Boolean(selectedSection),
    headerOffset: 76,
  });

  useEffect(() => {
    const prev = prevSectionRef.current;
    if (prev !== null && selectedSectionId === null) {
      restoreScroll('hayatuka:list');
    }
    prevSectionRef.current = selectedSectionId;
  }, [selectedSectionId]);

  useEffect(() => {
    if (selectedSection) {
      recordLastRead({
        kind: 'hayatuka',
        targetId: selectedSection.id,
        title: selectedSection.title,
        subtitle: selectedSection.arabicTitle,
      });
    }
  }, [selectedSection]);

  if (selectedSection) {
    const currentIdx = HAYATUKA_SECTIONS.findIndex(
      (s) => s.id === selectedSection.id,
    );
    const prevSection =
      currentIdx > 0 ? HAYATUKA_SECTIONS[currentIdx - 1] : null;
    const nextSection =
      currentIdx < HAYATUKA_SECTIONS.length - 1
        ? HAYATUKA_SECTIONS[currentIdx + 1]
        : null;

    const arabicTextSize = largeText
      ? 'text-2xl sm:text-[26px]'
      : 'text-xl sm:text-2xl';
    const readingTextSize = largeText
      ? 'text-base sm:text-lg'
      : 'text-[15px] sm:text-base';

    return (
      <div
        key={`hayatuka-section-${selectedSection.id}`}
        className={`${detailAnim} space-y-4`}
      >
        {/* Top Header Card */}
        <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 sm:p-6 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[#E2C15A]">
                Hayatuka Ya Ghulam · {selectedSection.title}
              </p>
              <h1
                dir="rtl"
                className="mt-1.5 text-2xl sm:text-3xl font-normal text-[#F3DC94] leading-snug text-right"
              >
                {selectedSection.arabicTitle}
              </h1>
              <p className="mt-1 text-sm font-medium text-white/90 text-right leading-snug">
                {selectedSection.arabicTitleTranslation}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <ShareButton
                variant="dark"
                title={`Hayatuka Ya Ghulam — ${selectedSection.title}`}
                text={buildShareText(selectedSection)}
              />
              <BookmarkButton
                variant="dark"
                entry={{
                  kind: 'hayatuka',
                  targetId: selectedSection.id,
                  title: selectedSection.title,
                  subtitle: selectedSection.arabicTitle,
                }}
              />
            </div>
          </div>
        </section>

        {/* Main Reader Card: 1. Larabci, 2. Fassara da Hausa, 3. Bayani */}
        <article className="rounded-2xl bg-white dark:bg-[#0A1935] p-5 sm:p-7 border border-slate-200/85 dark:border-[#1A3361] shadow-xs space-y-6">
          {/* 1. Larabci Section */}
          <section className="space-y-3">
            <div className="text-xs font-semibold text-[#081732] dark:text-[#E2C15A]">
              Larabci
            </div>

            <div className="rounded-2xl bg-[#F6F8FC] dark:bg-[#061126] p-4 sm:p-6 border border-slate-200/70 dark:border-[#182F5B] space-y-5">
              {selectedSection.bismillah && (
                <p
                  dir="rtl"
                  className={`pb-4 border-b border-slate-200/70 dark:border-[#162D57] text-center font-normal text-[#081732] dark:text-[#F3DC94] leading-[2.2] ${arabicTextSize}`}
                >
                  {selectedSection.bismillah}
                </p>
              )}

              {selectedSection.arabicParagraphs && (
                <div
                  dir="rtl"
                  className={`space-y-4 text-right font-normal text-[#081732] dark:text-slate-100 leading-[2.3] ${arabicTextSize}`}
                >
                  {selectedSection.arabicParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              {selectedSection.qaItems && (
                <div dir="rtl" className="space-y-4 text-right">
                  {selectedSection.qaItems.map((qa) => (
                    <div
                      key={qa.num}
                      className="pb-4 last:pb-0 border-b last:border-b-0 border-slate-200/60 dark:border-[#162D57] space-y-1.5"
                    >
                      <p
                        className={`font-normal text-[#9A7815] dark:text-[#E2C15A] leading-[2.1] ${arabicTextSize}`}
                      >
                        {qa.num}- {qa.questionAr}
                      </p>
                      <p
                        className={`font-normal text-[#081732] dark:text-slate-100 leading-[2.2] ${arabicTextSize}`}
                      >
                        {qa.answerAr}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {selectedSection.evidenceAr && selectedSection.evidenceAr.length > 0 && (
                <div
                  dir="rtl"
                  className={`pt-4 border-t border-slate-200/70 dark:border-[#162D57] space-y-3 text-right font-normal text-[#081732] dark:text-[#F3DC94] leading-[2.3] ${arabicTextSize}`}
                >
                  {selectedSection.evidenceAr.map((item, idx) => (
                    <p key={idx}>{item}</p>
                  ))}
                </div>
              )}

              {selectedSection.reflectionAr && (
                <div
                  dir="rtl"
                  className="pt-4 border-t border-dashed border-[#C9A227]/50 space-y-1.5 text-right"
                >
                  <p className="text-lg sm:text-xl font-normal text-[#9A7815] dark:text-[#E2C15A]">
                    {selectedSection.reflectionAr.heading}
                  </p>
                  <p
                    className={`font-normal text-[#081732] dark:text-slate-100 leading-[2.2] ${arabicTextSize}`}
                  >
                    {selectedSection.reflectionAr.question}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* 2. Fassara da Hausa Section */}
          <section className="pt-5 border-t border-slate-100 dark:border-[#162D57] space-y-4">
            <div className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
              Fassara da Hausa
            </div>

            {selectedSection.hausaParagraphs && (
              <div
                className={`space-y-3 font-reading text-[#0A1931] dark:text-slate-100 leading-relaxed ${readingTextSize}`}
              >
                {selectedSection.hausaParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}

            {selectedSection.qaItems && (
              <div className="space-y-3.5">
                {selectedSection.qaItems.map((qa, idx) => (
                  <div
                    key={qa.num}
                    className="pb-3.5 last:pb-0 border-b last:border-b-0 border-slate-100 dark:border-[#162D57] space-y-1"
                  >
                    <p
                      className={`font-semibold text-[#081732] dark:text-[#F3DC94] ${readingTextSize}`}
                    >
                      {idx + 1}. {qa.questionHa}
                    </p>
                    <p
                      className={`font-reading text-[#0A1931] dark:text-slate-100 leading-relaxed ${readingTextSize}`}
                    >
                      {qa.answerHa}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {selectedSection.evidenceHa && selectedSection.evidenceHa.length > 0 && (
              <div
                className={`pt-3.5 border-t border-slate-100 dark:border-[#162D57] space-y-2.5 font-reading text-[#0A1931] dark:text-slate-100 leading-relaxed ${readingTextSize}`}
              >
                {selectedSection.evidenceHa.map((item, idx) => (
                  <p key={idx}>{item}</p>
                ))}
              </div>
            )}

            {selectedSection.reflectionHa && (
              <div className="rounded-xl bg-[#FDF9EC] dark:bg-[#142038] border border-[#C9A227]/35 p-4 space-y-1">
                <p className="text-xs font-semibold text-[#9A7815] dark:text-[#E2C15A]">
                  {selectedSection.reflectionHa.heading}
                </p>
                <p
                  className={`font-reading text-[#081732] dark:text-slate-100 leading-relaxed ${readingTextSize}`}
                >
                  {selectedSection.reflectionHa.question}
                </p>
              </div>
            )}
          </section>

          {/* 3. Bayani Section */}
          <section className="rounded-2xl bg-[#F6F8FC] dark:bg-[#07132B] p-4 sm:p-5 border border-slate-200/75 dark:border-[#183160] space-y-1.5">
            <div className="text-xs font-semibold text-[#081732] dark:text-[#F3DC94]">
              Bayani
            </div>
            <p
              className={`font-reading text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line ${readingTextSize}`}
            >
              {selectedSection.hausaExplanation}
            </p>
          </section>

          {/* Prev / Next Navigation */}
          {HAYATUKA_SECTIONS.length > 1 && (
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-[#1A3361]">
              <button
                type="button"
                disabled={!prevSection}
                onClick={() => prevSection && onSelectSectionId(prevSection.id)}
                className="tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={!nextSection}
                onClick={() => nextSection && onSelectSectionId(nextSection.id)}
                className="tap-press min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-xl bg-[#081732] dark:bg-[#C9A227] text-xs font-semibold text-[#F3DC94] dark:text-[#061126] hover:bg-[#0E244D] dark:hover:bg-[#E2C15A] disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div key="hayatuka-list" className={`${listAnim} space-y-4`}>
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 sm:p-6 text-white shadow-sm border border-transparent dark:border-[#1B3566]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E2C15A]">Book</p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
              Hayatuka Ya Ghulam
            </h1>
            <p className="mt-1 text-xs text-slate-300 tabular-nums">
              Muƙaddima · {HAYATUKA_SECTIONS.length - 1} Babobi
            </p>
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#C9A227]/20 border border-[#C9A227]/40 text-[#F3DC94]">
            <Feather className="h-6 w-6" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {HAYATUKA_SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => {
              saveScroll('hayatuka:list');
              onSelectSectionId(section.id);
            }}
            className="soft-card group flex items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#0A1935] p-4 border border-slate-200/85 dark:border-[#1A3361] hover:border-[#C9A227] text-left shadow-xs"
          >
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#081732] dark:bg-[#153166] text-xs font-bold text-[#F3DC94] tabular-nums transition-transform duration-200 group-hover:scale-105">
                {section.orderLabel}
              </span>
              <span className="text-sm font-bold text-[#081732] dark:text-white leading-snug truncate">
                {section.title}
              </span>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-[#9A7815] dark:group-hover:text-[#E2C15A] group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
};
