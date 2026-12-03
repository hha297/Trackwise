'use client';

import QRCode from 'react-qr-code';

import { GOOGLE_PLAY_URL } from '@/config/site';
import { cn } from '@/lib/utils';

type PlayStoreQrProps = {
  label: string;
  className?: string;
};

/**
 * Real SVG QR for the Google Play listing.
 * White pad + quiet zone keep scan contrast on the dark download band.
 */
export function PlayStoreQr({ label, className }: PlayStoreQrProps) {
  return (
    <figure
      className={cn('flex w-full max-w-[11.5rem] flex-col items-center gap-3 sm:max-w-[13rem]', className)}
      aria-label={label}
    >
      <div className="w-full rounded-2xl bg-white p-3 shadow-[0_0_0_1px_rgba(0,217,95,0.28)] sm:p-4">
        <div className="aspect-square w-full" data-testid="play-store-qr">
          <QRCode
            value={GOOGLE_PLAY_URL}
            size={256}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#0D110D"
            title={label}
            style={{ height: 'auto', width: '100%', maxWidth: '100%' }}
            viewBox="0 0 256 256"
          />
        </div>
      </div>
      <figcaption className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#00D95F]">
        {label}
      </figcaption>
    </figure>
  );
}
