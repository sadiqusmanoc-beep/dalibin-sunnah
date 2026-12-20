import React, {useMemo, useState} from 'react';
import {
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  RotateCcw,
} from 'lucide-react';

type CurrencyCode = 'NGN' | 'USD' | 'GBP' | 'SAR' | 'GHS' | 'XOF';
type NisabStandard = 'gold' | 'silver';

interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  goldPerGram: number;
  silverPerGram: number;
}

const CURRENCIES: CurrencyConfig[] = [
  {code: 'NGN', symbol: '₦', label: 'Naira (₦)', goldPerGram: 150000, silverPerGram: 1850},
  {code: 'USD', symbol: '$', label: 'USD ($)', goldPerGram: 95, silverPerGram: 1.15},
  {code: 'GBP', symbol: '£', label: 'GBP (£)', goldPerGram: 75, silverPerGram: 0.9},
  {code: 'SAR', symbol: 'ر.س', label: 'Riyal', goldPerGram: 355, silverPerGram: 4.3},
  {code: 'GHS', symbol: '₵', label: 'GHS (₵)', goldPerGram: 1450, silverPerGram: 18},
  {code: 'XOF', symbol: 'CFA', label: 'CFA', goldPerGram: 58000, silverPerGram: 700},
];

const GOLD_GRAMS = 85;
const SILVER_GRAMS = 595;

function parseAmount(val: string): number {
  const cleaned = val.replace(/[^0-9.]/g, '');
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export const ZakatTool: React.FC = () => {
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>('NGN');
  const [standard, setStandard] = useState<NisabStandard>('gold');
  const [showRateEdit, setShowRateEdit] = useState(false);

  const currency = useMemo(
    () => CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0],
    [currencyCode],
  );

  const [goldPrice, setGoldPrice] = useState<string>(String(CURRENCIES[0].goldPerGram));
  const [silverPrice, setSilverPrice] = useState<string>(
    String(CURRENCIES[0].silverPerGram),
  );

  const [cash, setCash] = useState('');
  const [goldAndSilver, setGoldAndSilver] = useState('');
  const [businessGoods, setBusinessGoods] = useState('');
  const [investments, setInvestments] = useState('');
  const [debtsOwedToYou, setDebtsOwedToYou] = useState('');
  const [debtsYouOwe, setDebtsYouOwe] = useState('');

  const handleCurrencyChange = (nextCode: CurrencyCode) => {
    const next = CURRENCIES.find((c) => c.code === nextCode) ?? CURRENCIES[0];
    setCurrencyCode(next.code);
    setGoldPrice(String(next.goldPerGram));
    setSilverPrice(String(next.silverPerGram));
  };

  const formatMoney = (amount: number) => {
    const formatted = amount.toLocaleString('en-US', {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    });
    return `${currency.symbol} ${formatted}`;
  };

  const calc = useMemo(() => {
    const totalAssets =
      parseAmount(cash) +
      parseAmount(goldAndSilver) +
      parseAmount(businessGoods) +
      parseAmount(investments) +
      parseAmount(debtsOwedToYou);
    const totalDebts = parseAmount(debtsYouOwe);
    const netWealth = Math.max(0, totalAssets - totalDebts);

    const activeRate =
      standard === 'gold' ? parseAmount(goldPrice) : parseAmount(silverPrice);
    const nisabGrams = standard === 'gold' ? GOLD_GRAMS : SILVER_GRAMS;
    const nisabThreshold = activeRate * nisabGrams;

    const eligible = nisabThreshold > 0 && netWealth >= nisabThreshold;
    const zakatDue = eligible ? netWealth * 0.025 : 0;
    const remainingToNisab =
      nisabThreshold > netWealth ? nisabThreshold - netWealth : 0;
    const nisabProgress =
      nisabThreshold > 0 ? Math.min(100, (netWealth / nisabThreshold) * 100) : 0;

    return {
      totalAssets,
      totalDebts,
      netWealth,
      nisabThreshold,
      eligible,
      zakatDue,
      remainingToNisab,
      nisabProgress,
    };
  }, [
    businessGoods,
    cash,
    debtsOwedToYou,
    debtsYouOwe,
    goldAndSilver,
    goldPrice,
    investments,
    silverPrice,
    standard,
  ]);

  const handleReset = () => {
    setCash('');
    setGoldAndSilver('');
    setBusinessGoods('');
    setInvestments('');
    setDebtsOwedToYou('');
    setDebtsYouOwe('');
  };

  const fields = [
    {
      id: 'cash',
      label: 'Kuɗin Hannu da na Banki',
      placeholder: 'Kuɗin da ke ajiye (misali: 500000)',
      val: cash,
      set: setCash,
    },
    {
      id: 'business',
      label: 'Kayan Kasuwanci (Haja)',
      placeholder: 'Darajar kayan shago ko kasuwanci',
      val: businessGoods,
      set: setBusinessGoods,
    },
    {
      id: 'precious',
      label: 'Darajar Zinare ko Azurfa',
      placeholder: 'Jimillar kuɗinsu idan za a sayar',
      val: goldAndSilver,
      set: setGoldAndSilver,
    },
    {
      id: 'invest',
      label: 'Zuba Jari da Hannun Jari',
      placeholder: 'Jari da ribar da ta cika shekara',
      val: investments,
      set: setInvestments,
    },
    {
      id: 'owed-to-you',
      label: 'Bashin da Kake Bin Mutane',
      placeholder: 'Wanda kake da tabbas za a biya ka',
      val: debtsOwedToYou,
      set: setDebtsOwedToYou,
    },
    {
      id: 'debts',
      label: 'Bashin da Ake Binka (−)',
      placeholder: 'Za a cire shi daga dukiyar',
      val: debtsYouOwe,
      set: setDebtsYouOwe,
    },
  ];

  return (
    <div className="animate-view-in space-y-4">
      {/* Header */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-transparent dark:border-[#1B3566] shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Zakat Calculator
            </h1>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#E2C15A]">
              Kashi 2.5% na dukiya mai cika shekara
            </p>
          </div>
          <Calculator className="h-5 w-5 text-[#F3DC94] shrink-0" />
        </div>
      </section>

      {/* Step 1: Currency & Nisab Selection */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white">
            1. Zaɓi Kuɗi da Ma’aunin Nisabi
          </h2>
          <span className="text-xs font-bold text-[#9A7815] dark:text-[#E2C15A] tabular-nums">
            Nisabi: {formatMoney(calc.nisabThreshold)}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {CURRENCIES.map((c) => {
            const active = c.code === currencyCode;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => handleCurrencyChange(c.code)}
                className={`tap-press min-h-[44px] rounded-xl text-xs font-semibold border ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                    : 'bg-[#F6F8FC] dark:bg-[#061126] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(
            [
              {id: 'gold', label: 'Gold (85g)'},
              {id: 'silver', label: 'Silver (595g)'},
            ] as {id: NisabStandard; label: string}[]
          ).map((opt) => {
            const active = standard === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStandard(opt.id)}
                className={`tap-press min-h-[44px] rounded-xl text-xs font-semibold border ${
                  active
                    ? 'bg-[#081732] dark:bg-[#C9A227] text-[#F3DC94] dark:text-[#061126] border-[#081732] dark:border-[#C9A227]'
                    : 'bg-[#F6F8FC] dark:bg-[#061126] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1A3361] hover:border-[#C9A227]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowRateEdit((v) => !v)}
          className="tap-press inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-[#081732] dark:hover:text-[#F3DC94]"
        >
          <span>
            {showRateEdit
              ? 'Hide rate per gram'
              : `Edit rate per gram (${currency.symbol} ${standard === 'gold' ? goldPrice : silverPrice})`}
          </span>
          {showRateEdit ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>

        {showRateEdit && (
          <label className="block space-y-1 pt-1">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              Farashin giram 1 na {standard === 'gold' ? 'Zinare' : 'Azurfa'} ({currency.symbol})
            </span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              value={standard === 'gold' ? goldPrice : silverPrice}
              onChange={(e) =>
                standard === 'gold'
                  ? setGoldPrice(e.target.value)
                  : setSilverPrice(e.target.value)
              }
              className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] px-3.5 text-sm font-semibold text-[#081732] dark:text-white tabular-nums focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
            />
          </label>
        )}
      </section>

      {/* Step 2: Enter Wealth & Debts */}
      <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#081732] dark:text-white">
            2. Shigar da Dukiyarka ({currency.symbol})
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="tap-press min-h-[40px] px-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-[#1F3A6D] text-xs font-semibold text-[#081732] dark:text-white hover:border-[#C9A227]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#C9A227]" />
            <span>Clear</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {fields.map((f) => (
            <label key={f.id} className="block space-y-1">
              <span className="text-xs font-semibold text-[#081732] dark:text-slate-100">
                {f.label}
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                  {currency.symbol}
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  placeholder={f.placeholder}
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] pl-11 pr-3 text-sm font-medium text-[#081732] dark:text-white placeholder:text-xs placeholder:text-slate-400 tabular-nums focus:border-[#081732] dark:focus:border-[#C9A227] focus:outline-none"
                />
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Step 3: Crystal-Clear Result & Verdict */}
      <section className="rounded-2xl bg-[#081732] dark:bg-[#0B1D3D] p-5 text-white border border-[#C9A227]/60 space-y-3.5 shadow-sm">
        <h2 className="text-sm font-bold text-[#F3DC94]">
          3. Sakamakon Lissafi
        </h2>

        <div className="space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-3 text-slate-300">
            <span>Jimillar Dukiya (bayan cire bashi)</span>
            <span className="font-bold text-white tabular-nums">
              {formatMoney(calc.netWealth)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 text-slate-300">
            <span>
              Ma’aunin Nisabi ({standard === 'gold' ? 'Zinare 85g' : 'Azurfa 595g'})
            </span>
            <span className="font-semibold text-[#F3DC94] tabular-nums">
              {formatMoney(calc.nisabThreshold)}
            </span>
          </div>
        </div>

        {/* Visual Progress Toward Nisab */}
        <div className="space-y-1.5">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                calc.eligible ? 'bg-[#C9A227]' : 'bg-[#F3DC94]/70'
              }`}
              style={{width: `${calc.nisabProgress}%`}}
            />
          </div>
        </div>

        {/* Clear Hausa Verdict */}
        <div className="pt-3 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            {calc.eligible ? (
              <CheckCircle2 className="h-5 w-5 text-[#C9A227] shrink-0 mt-0.5" />
            ) : (
              <Info className="h-5 w-5 text-[#E2C15A] shrink-0 mt-0.5" />
            )}
            <div className="min-w-0">
              <div className="font-reading text-sm font-bold text-white">
                {calc.netWealth === 0
                  ? 'Ba a shigar da dukiya ba tukuna'
                  : calc.eligible
                    ? 'Zakka ta wajaba a kanka (2.5%)'
                    : 'Dukiyarka ba ta kai Nisabi ba'}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {calc.netWealth === 0
                  ? 'Shigar da adadin dukiyarka a sama don ganin hukuncin zakka.'
                  : calc.eligible
                    ? 'Ana fitar da wannan ne idan dukiyar ta cika shekara ɗaya.'
                    : `Saura ${formatMoney(calc.remainingToNisab)} kafin ta kai Nisabi; don haka babu zakka.`}
              </p>
            </div>
          </div>

          <div className="text-2xl sm:text-3xl font-bold text-[#F3DC94] tabular-nums shrink-0">
            {formatMoney(calc.zakatDue)}
          </div>
        </div>
      </section>
    </div>
  );
};
