'use client';

import { Check, ChevronDown, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { LocaleFlag } from '@/components/navigation/locale-flag';
import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from '@/i18n';
import { useLocale, useMessages } from '@/i18n/locale-provider';
import { cn } from '@/lib/utils';

type LocaleSwitcherProps = {
  className?: string;
  /** Stretch the trigger to the parent width (mobile menu). */
  fullWidth?: boolean;
  /** Bottom-sheet / centered dialog instead of a clipped dropdown. */
  presentation?: 'dropdown' | 'modal';
};

export function LocaleSwitcher({
  className,
  fullWidth = false,
  presentation = 'dropdown',
}: LocaleSwitcherProps) {
  const { locale, setLocale } = useLocale();
  const t = useMessages();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const isModal = presentation === 'modal';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open || isModal) return;
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, isModal]);

  useEffect(() => {
    if (!open || !isModal) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, isModal]);

  function select(next: Locale) {
    setLocale(next);
    setOpen(false);
  }

  const options = (
    <ul id={listId} role="listbox" aria-label={t.language.label} className="space-y-1">
      {SUPPORTED_LOCALES.map((code) => {
        const selected = code === locale;
        return (
          <li key={code} role="option" aria-selected={selected}>
            <button
              type="button"
              onClick={() => select(code)}
              className={cn(
                'flex w-full items-center gap-3 rounded-[14px] px-3.5 py-3.5 text-left text-base font-semibold transition',
                selected ? 'bg-primary/12 text-ink' : 'text-body hover:bg-bone hover:text-ink',
              )}
            >
              <LocaleFlag locale={code} className="size-6 rounded-[6px]" />
              <span className="min-w-0 flex-1">{LOCALE_LABELS[code]}</span>
              {selected ? <Check className="size-5 shrink-0 text-primary" aria-hidden /> : null}
            </button>
          </li>
        );
      })}
    </ul>
  );

  const modal =
    mounted && open && isModal
      ? createPortal(
          <div className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6">
            <button
              type="button"
              aria-label="Close"
              className="absolute inset-0 bg-black/55"
              onClick={() => setOpen(false)}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${listId}-title`}
              className="relative z-[1] w-full max-w-md rounded-t-[24px] border border-hairline bg-card p-5 shadow-phone sm:rounded-[24px]"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <p id={`${listId}-title`} className="text-lg font-semibold text-ink">
                  {t.language.label}
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-hairline bg-canvas text-ink"
                  aria-label="Close"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              {options}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      ref={rootRef}
      className={cn('relative inline-flex shrink-0', fullWidth && 'w-full', className)}
    >
      <button
        type="button"
        aria-label={t.language.label}
        aria-haspopup={isModal ? 'dialog' : 'listbox'}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'inline-flex items-center gap-2.5 rounded-full border border-hairline bg-card pl-3 pr-3.5 font-semibold text-ink transition',
          'hover:bg-bone focus-visible:border-primary',
          open && 'border-primary bg-bone',
          fullWidth ? 'h-12 w-full text-base' : 'h-10 min-w-[10.75rem] text-sm',
        )}
      >
        <LocaleFlag
          locale={locale}
          className={cn('rounded-[5px]', fullWidth ? 'size-6' : 'size-[22px]')}
        />
        <span className="min-w-0 flex-1 truncate text-left">{LOCALE_LABELS[locale]}</span>
        <ChevronDown
          className={cn(
            'ml-0.5 shrink-0 text-mute transition-transform duration-200',
            fullWidth ? 'size-5' : 'size-4',
            open && 'rotate-180 text-ink',
          )}
          aria-hidden
        />
      </button>

      {isModal ? null : open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={t.language.label}
          className={cn(
            'absolute z-[80] overflow-hidden rounded-[16px] border border-hairline bg-card py-1.5 shadow-phone',
            fullWidth
              ? 'inset-x-0 top-[calc(100%+8px)]'
              : 'right-0 top-[calc(100%+8px)] min-w-[12.5rem]',
          )}
        >
          {SUPPORTED_LOCALES.map((code) => {
            const selected = code === locale;
            return (
              <li key={code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => select(code)}
                  className={cn(
                    'flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm font-semibold transition',
                    selected ? 'bg-primary/12 text-ink' : 'text-body hover:bg-bone hover:text-ink',
                  )}
                >
                  <LocaleFlag locale={code} className="size-[22px] rounded-[5px]" />
                  <span className="min-w-0 flex-1">{LOCALE_LABELS[code]}</span>
                  {selected ? <Check className="size-4 shrink-0 text-primary" aria-hidden /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {modal}
    </div>
  );
}
