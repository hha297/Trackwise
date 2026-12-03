'use client';

import { PlayStoreQr } from '@/components/store/play-store-qr';
import { StoreBadges } from '@/components/store/store-badges';
import { useMessages } from '@/i18n/locale-provider';

export function DownloadSection() {
  const t = useMessages();

  return (
    <section
      id="download"
      className="section-pad scroll-mt-24 border-b border-hairline bg-[#0D110D] text-white"
      aria-labelledby="download-heading"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/45">
            {t.download.eyebrow}
          </p>
          <h2
            id="download-heading"
            className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-white"
          >
            {t.download.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">
            {t.download.description}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">{t.download.detail}</p>
          <StoreBadges className="mt-8" size="lg" variant="onDark" />
        </div>

        <div className="rounded-[24px] border border-white/10 bg-white/5 px-5 py-6 text-center sm:px-6 sm:py-7">
          <p className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
            {t.download.qrTitle}
          </p>
          <div className="mt-5 flex justify-center">
            <PlayStoreQr label={t.download.qrLabel} className="max-w-[13.5rem] sm:max-w-[16.5rem]" />
          </div>
          <p className="mx-auto mt-5 max-w-[18rem] text-sm leading-relaxed text-white/60 sm:max-w-[20rem]">
            {t.download.qrHint}
          </p>
        </div>
      </div>
    </section>
  );
}
