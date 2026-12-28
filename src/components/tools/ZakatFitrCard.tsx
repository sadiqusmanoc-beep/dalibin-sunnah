import React, {useEffect, useMemo, useState} from 'react';
import {ChevronDown, ChevronUp, Info, Minus, Plus, RotateCcw} from 'lucide-react';
import {
  FITR_DEFAULT_RATES,
  loadFitrState,
  saveFitrState,
  type ZakatFitrState,
} from '../../utils/ramadanStorage';

const CURRENCIES: ZakatFitrState['currency'][] = [
  'NGN',
  'USD',
  'GBP',
  'SAR',
  'GHS',
  'XOF',
];

const GRAINS: {id: ZakatFitrState['grain']; label: string}[] = [
  {id: 'shinkafa', label: 'Shinkafa'},
  {id: 'masara', label: 'Masara'},
  {id: 'gero', label: 'Gero'},
  {id: 'dawa', label: 'Dawa'},
];

export const ZakatFitrCard: React.FC = () => {
  const [state, setState] = useState<ZakatFitrState>(() => loadFitrState());
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    saveFitrState(state);
  }, [state]);

  const currencyMeta = FITR_DEFAULT_RATES[state.currency];
  const parsedRate = useMemo(() => {
    const num = Number.parseFloat(state.ratePerPerson.replace(/[^0-9.]/g, ''));
    return Number.isFinite(num) && num > 0 ? num : 0;
  }, [state.ratePerPerson]);

  const totalMudu = state.people * 4;
  const approxKgMin = state.people * 2.5;
  const approxKgMax = state.people * 3;
  const totalCash = state.people * parsedRate;

  const formatMoney = (val: number) =>
    `${currencyMeta.symbol} ${val.toLocaleString('en-US', {
      minimumFractionDigits: val % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-4 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-[#081732] dark:text-white">
              Lissafin Zakatul Fitr (Sa’i 1 / Mutum)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mudu 4 (≈ 2.5–3 kg) na abincin gari ga kowane mutum
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setState({
                people: 1,
                currency: state.currency,
                ratePerPerson: String(currencyMeta.rate),
                grain: 'shinkafa',
              })
            }
            className="tap-press min-h-[40px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227] shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#C9A227]" />
            <span>Sake</span>
          </button>
        </div>

        {/* Household Size */}
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3 border border-slate-200/80 dark:border-[#182F5B]">
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#081732] dark:text-white">
              Adadin Mutanen Gida
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Kai, iyali, da yara baki ɗaya
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Rage mutane"
              onClick={() =>
                setState((s) => ({...s, people: Math.max(1, s.people - 1)}))
              }
              className="tap-press h-10 w-10 rounded-xl border border-slate-200 dark:border-[#1F3A6D] bg-white dark:bg-[#0B1D3D] inline-flex items-center justify-center text-[#081732] dark:text-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[34px] text-center text-lg font-bold text-[#081732] dark:text-[#F3DC94] tabular-nums">
              {state.people}
            </span>
            <button
              type="button"
              aria-label="Ƙara mutane"
              onClick={() =>
                setState((s) => ({...s, people: Math.min(100, s.people + 1)}))
              }
              className="tap-press h-10 w-10 rounded-xl bg-[#081732] dark:bg-[#C9A227] inline-flex items-center justify-center text-[#F3DC94] dark:text-[#061126]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Grain Selection */}
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#081732] dark:text-slate-200">
            Nau’in Abinci
          </div>
          <div className="grid grid-cols-4 gap-2">
            {GRAINS.map((g) => {
              const active = state.grain === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setState((s) => ({...s, grain: g.id}))}
                  className={`tap-press min-h-[40px] rounded-xl text-xs font-semibold border ${
                    active
                      ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                      : 'bg-[#F6F8FC] dark:bg-[#061126] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Currency & Local Cost Estimate */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#081732] dark:text-slate-200">
            Kuɗi &amp; Farashin Sa’i 1 (Mudu 4) a Garinku
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {CURRENCIES.map((code) => {
              const active = state.currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() =>
                    setState((s) => ({
                      ...s,
                      currency: code,
                      ratePerPerson: String(FITR_DEFAULT_RATES[code].rate),
                    }))
                  }
                  className={`tap-press min-h-[40px] rounded-xl text-xs font-semibold border ${
                    active
                      ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                      : 'bg-[#F6F8FC] dark:bg-[#061126] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                  }`}
                >
                  {FITR_DEFAULT_RATES[code].label}
                </button>
              );
            })}
          </div>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
              {currencyMeta.symbol}
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={state.ratePerPerson}
              onChange={(e) =>
                setState((s) => ({...s, ratePerPerson: e.target.value}))
              }
              placeholder="Misali: 5000"
              aria-label="Farashin sa’i ɗaya"
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] pl-11 pr-3 text-sm font-semibold text-[#081732] dark:text-white tabular-nums focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Result Card */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/60 space-y-3 shadow-sm">
        <div className="text-xs font-semibold text-[#F3DC94]">
          Sakamakon Zakatul Fitr ({state.people}{' '}
          {state.people === 1 ? 'mutum' : 'mutane'})
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white/8 p-3 border border-white/10">
            <div className="text-[11px] text-slate-300">Adadin Abinci ({GRAINS.find((g) => g.id === state.grain)?.label})</div>
            <div className="mt-1 text-lg sm:text-xl font-bold text-white tabular-nums">
              {state.people} Sa’i · {totalMudu} Mudu
            </div>
            <div className="text-[11px] text-[#E2C15A] tabular-nums">
              ≈ {approxKgMin} – {approxKgMax} kg
            </div>
          </div>

          <div className="rounded-xl bg-white/8 p-3 border border-white/10">
            <div className="text-[11px] text-slate-300">Ƙiyasin Kuɗi (na abincin)</div>
            <div className="mt-1 text-lg sm:text-xl font-bold text-[#F3DC94] tabular-nums">
              {formatMoney(totalCash)}
            </div>
            <div className="text-[11px] text-slate-300 tabular-nums">
              {formatMoney(parsedRate)} / mutum
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 pt-2 border-t border-white/15 text-xs text-slate-200 leading-relaxed">
          <Info className="h-4 w-4 text-[#E2C15A] shrink-0 mt-0.5" />
          <span>
            Mafi rinjayen malamai (Maliki, Shafi’i, Hanbali) sun tafi a kan cewa ana fitar da Zakatul Fitr da{' '}
            <strong className="text-[#F3DC94]">abinci</strong> kafin Sallar Idi; ƙiyasin kuɗi don sanin yadda za a siya ne ko ga wanda ya bi ra’ayin fitar da kuɗi.
          </span>
        </div>
      </section>

      {/* Expandable Authentic Hausa Zakatul Fitr Guide */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] border border-slate-200/90 dark:border-[#1A3361] shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="tap-press w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left"
        >
          <span className="text-sm font-bold text-[#081732] dark:text-white">
            Jagorar Zakatul Fitr (Hadisi &amp; Hukunce-Hukunce)
          </span>
          {showGuide ? (
            <ChevronUp className="h-4 w-4 text-[#C9A227] shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#C9A227] shrink-0" />
          )}
        </button>

        {showGuide && (
          <div className="animate-fade-up px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 dark:border-[#162D57] space-y-3.5 text-xs sm:text-sm leading-relaxed text-[#0A1931] dark:text-slate-200">
            <div className="rounded-xl bg-[#F6F8FC] dark:bg-[#061126] p-3 border border-slate-200/75 dark:border-[#182F5B] space-y-1">
              <div className="text-[11px] font-bold text-[#9A7815] dark:text-[#E2C15A]">
                Hadisin Ibn Abbas (ra) — Sunan Abi Dawud (1609) &amp; Ibn Majah
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                “Manzon Allah (tsira da amincin Allah su tabbata a gare shi) ya farlanta Zakatul Fitr ne don tsarkake mai azumi daga maganar banza da alfasha, da kuma ciyar da miskinai. Wanda ya fitar da ita kafin sallar Idi, to zakka ce karɓaɓɓiya; wanda ya fitar bayan salla, to sadaƙa ce kamar sauran sadaƙoki.”
              </p>
            </div>

            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-300">
              <li><strong>A Kan Wa Ta Wajaba?</strong> Kowanne Musulmi babba ko yaro, namiji ko mace, idan yana da abin da ya fi ƙarfin abincin ranar da daren Idi. Shugaban gida yana fitarwa ga iyalinsa.</li>
              <li><strong>Lokacin Fitarwa:</strong> Mafi kyau shi ne a fitar safiyar Idi kafin a tafi Sallar Idi. Ya halatta a gabatar da ita kwana ɗaya ko biyu kafin Idi (kamar yadda Ibn Umar da Sahabbai suka yi — Sahihul Bukhari).</li>
              <li><strong>Nau’in Abinci &amp; Ma’auni:</strong> Sa’i 1 (Mudu 4 na annabi, kusan 2.5–3 kg) na abincin da mutanen gari suka fi ci (shinkafa, masara, gero, dawa, ko wake).</li>
              <li><strong>Wa Ake Ba Wa?</strong> Ana ba wa miskinai da talakawan Musulmi domin su yi murna ranar Idi su daina bara.</li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};
