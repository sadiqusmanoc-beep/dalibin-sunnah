import React from 'react';
import {ArrowUpRight, Mail} from 'lucide-react';

interface ContactItem {
  id: string;
  label: string;
  href: string;
  external: boolean;
  iconBg: string;
  icon: React.ReactNode;
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61553048430968',
    external: true,
    iconBg: 'bg-[#1877F2]/10 text-[#1877F2] dark:bg-[#1877F2]/20 dark:text-[#60A5FA]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.5H7.4v3.2h2.8V22h3.3z" />
      </svg>
    ),
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@d__sunnah',
    external: true,
    iconBg: 'bg-slate-900/10 text-[#081732] dark:bg-white/10 dark:text-white',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M16.6 3h-2.9v12.2a2.6 2.6 0 1 1-1.8-2.5V9.7a5.5 5.5 0 1 0 4.7 5.4V8.8a6.9 6.9 0 0 0 4 1.3V7.2a4 4 0 0 1-4-4.2z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@dalibin_sunnah',
    external: true,
    iconBg: 'bg-[#FF0000]/10 text-[#E60000] dark:bg-[#FF0000]/20 dark:text-[#FF5555]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26.4 26.4 0 0 0 2 12a26.4 26.4 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26.4 26.4 0 0 0 22 12a26.4 26.4 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://whatsapp.com/channel/0029VbBps7a4tRrrMcPSYy2a',
    external: true,
    iconBg: 'bg-[#25D366]/12 text-[#16A34A] dark:bg-[#25D366]/20 dark:text-[#4ADE80]',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a14 14 0 0 1-5.6-3.9 6.6 6.6 0 0 1-1.4-3.5c0-.9.5-1.7.9-2.1.2-.2.6-.3.9-.3h.6c.2 0 .5 0 .7.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6a8.2 8.2 0 0 0 3.7 3.1c.3.1.5.1.7-.1l.8-.9c.2-.2.4-.2.6-.1l2 .9c.2.1.4.2.5.3.1.2.1.7-.1 1.1z" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:sadiqusmanoc@gmail.com',
    external: false,
    iconBg: 'bg-[#C9A227]/15 text-[#9A7815] dark:bg-[#C9A227]/20 dark:text-[#E2C15A]',
    icon: <Mail className="h-5 w-5" />,
  },
];

export const ContactUsCard: React.FC = () => {
  return (
    <section className="rounded-2xl bg-white dark:bg-[#0A1935] p-4 sm:p-5 border border-slate-200/90 dark:border-[#1A3361] space-y-3 shadow-xs">
      <h2 className="text-sm sm:text-base font-semibold text-[#081732] dark:text-white">
        Contact Us
      </h2>

      <div className="space-y-2">
        {CONTACT_ITEMS.map((item, idx) => (
          <a
            key={item.id}
            href={item.href}
            style={{animationDelay: `${idx * 30}ms`}}
            {...(item.external
              ? {target: '_blank', rel: 'noopener noreferrer'}
              : {})}
            className="animate-card-enter soft-card tap-press group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 dark:border-[#1A3361] bg-[#F6F8FC] dark:bg-[#061126] px-3.5 py-2.5 min-h-[50px] hover:border-[#C9A227]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${item.iconBg}`}
              >
                {item.icon}
              </div>
              <span className="text-sm font-semibold text-[#081732] dark:text-white truncate">
                {item.label}
              </span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#C9A227] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all duration-200" />
          </a>
        ))}
      </div>
    </section>
  );
};
