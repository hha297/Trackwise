'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { BrandMark } from '@/components/brand/brand-mark';
import { LocaleSwitcher } from '@/components/navigation/locale-switcher';
import { ThemeToggle } from '@/components/navigation/theme-toggle';
import { Button } from '@/components/ui/button';
import { useMessages } from '@/i18n/locale-provider';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const t = useMessages();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '/features', label: t.nav.features },
    { href: '/#how-it-works', label: t.nav.howItWorks },
    { href: '/#faq', label: t.nav.faq },
    { href: '/support', label: t.nav.support },
  ] as const;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const { style } = document.body;
    const previousOverflow = style.overflow;
    const previousPaddingRight = style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    style.overflow = 'hidden';
    if (scrollbar > 0) {
      style.paddingRight = `${scrollbar}px`;
    }

    return () => {
      style.overflow = previousOverflow;
      style.paddingRight = previousPaddingRight;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-hairline/80 bg-canvas/90 backdrop-blur-md">
        <div className="container-site flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
          <div className="min-w-0 shrink">
            <BrandMark size="sm" />
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-full px-3.5 py-2 text-base font-semibold leading-none text-body transition-colors hover:bg-bone hover:text-ink',
                  pathname === item.href && 'bg-bone text-ink',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LocaleSwitcher />
            <ThemeToggle />
            <Button href="/#download" size="sm">
              {t.nav.download}
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-card text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <div
          id="mobile-nav"
          hidden={!open}
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-canvas sm:max-h-[calc(100dvh-4.25rem)] lg:hidden"
        >
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[12px] px-3 py-3.5 text-lg font-semibold text-ink hover:bg-bone"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/#download" className="mt-2 w-full" onClick={() => setOpen(false)}>
              {t.nav.download}
            </Button>

            <div className="mt-4 space-y-4 border-t border-hairline pt-4">
              <div className="flex items-center justify-between gap-3 rounded-[12px] px-3 py-2.5">
                <div>
                  <p className="text-base font-semibold text-ink">{t.theme.toggle}</p>
                  <p className="text-sm text-mute">
                    {t.theme.light} / {t.theme.dark}
                  </p>
                </div>
                <ThemeToggle />
              </div>

              <div className="px-3">
                <p className="mb-2.5 text-base font-semibold text-ink">{t.language.label}</p>
                <LocaleSwitcher fullWidth presentation="modal" />
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Matches fixed header height so page content does not jump under it. */}
      <div className="h-16 sm:h-[4.25rem]" aria-hidden />
    </>
  );
}
