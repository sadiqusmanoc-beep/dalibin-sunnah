import React, {useState} from 'react';
import {Check, Share2} from 'lucide-react';

interface ShareButtonProps {
  title: string;
  text: string;
  variant?: 'dark' | 'light' | 'subtle';
  label?: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  title,
  text,
  variant = 'light',
  label,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const fullText = `${text.trim()}\n\n— Ɗalibin Sunnah`;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({title, text: fullText});
        return;
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullText);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = fullText;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore copy errors
    }
  };

  const baseStyles =
    variant === 'dark'
      ? copied
        ? 'bg-[#C9A227] text-[#061126] border-[#C9A227]'
        : 'bg-white/10 text-[#F3DC94] border-white/15 hover:bg-white/15'
      : variant === 'subtle'
        ? copied
          ? 'bg-[#C9A227]/20 text-[#9A7815] dark:text-[#F3DC94] border-[#C9A227]/50'
          : 'bg-transparent text-slate-500 dark:text-slate-300 border-slate-200/80 dark:border-[#1F3A6D] hover:border-[#C9A227] hover:text-[#081732] dark:hover:text-[#F3DC94]'
        : copied
          ? 'bg-[#C9A227] text-[#061126] border-[#C9A227]'
          : 'bg-white dark:bg-[#0A1935] text-[#081732] dark:text-[#F3DC94] border-slate-200 dark:border-[#1F3A6D] hover:border-[#C9A227]';

  return (
    <button
      type="button"
      onClick={() => void handleShare()}
      aria-label={copied ? 'Copied' : `Share ${title}`}
      title={copied ? 'Copied' : 'Share'}
      className={`tap-press min-h-[44px] ${
        label ? 'px-3 gap-1.5' : 'min-w-[44px]'
      } shrink-0 inline-flex items-center justify-center rounded-xl border text-xs font-semibold transition-colors ${baseStyles}`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 shrink-0" />
          <span>{label ? 'Copied' : ''}</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4 shrink-0" />
          {label && <span>{label}</span>}
        </>
      )}
    </button>
  );
};
