'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { STORE_LINKS } from '@/lib/site';
import { useLocale } from '@/lib/i18n/LocaleProvider';

const option =
  'flex w-full items-center justify-center rounded-[12px] border border-[#E7E0DA] px-4 py-3 font-satoshi font-medium text-[15px] text-[#1F1B16] transition-colors hover:border-[#FF5000] hover:text-[#D93510]';

// Tombol yang membuka dropdown pilihan aplikasi Android dan iOS, rata kanan dengan tombolnya.
export default function AppDownloadDialog({ className, children }: { className: string; children: ReactNode }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Tutup dropdown dengan Escape atau klik di luar.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative max-sm:hidden">
      <button
        type="button"
        className={className}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        {children}
      </button>
      {open && (
        <div
          role="dialog"
          aria-labelledby={titleId}
          className="nata-mega-in absolute right-0 top-[calc(100%+10px)] z-50 w-[260px] rounded-[22px] border border-stone-200/80 bg-white p-3 shadow-[0_24px_64px_rgba(31,27,22,0.16)]"
        >
          <p id={titleId} className="px-2 pb-2 pt-1 font-satoshi text-[12px] font-medium uppercase tracking-[0.14em] text-[#A8A29E]">
            {t.nav.downloadTitle}
          </p>
          <div className="flex flex-col gap-2">
            <a href={STORE_LINKS.android} target="_blank" rel="noopener noreferrer" className={option}>
              {t.nav.downloadAndroid}
            </a>
            <a href={STORE_LINKS.ios} target="_blank" rel="noopener noreferrer" className={option}>
              {t.nav.downloadIos}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
