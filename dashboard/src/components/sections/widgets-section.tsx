'use client';

import { Dumbbell, LayoutGrid, Smartphone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useMessages } from '@/i18n/locale-provider';

export function WidgetsSection() {
  const t = useMessages();

  const cards = [
    {
      icon: LayoutGrid,
      title: t.widgets.dailyTitle,
      body: t.widgets.dailyBody,
    },
    {
      icon: Dumbbell,
      title: t.widgets.workoutTitle,
      body: t.widgets.workoutBody,
    },
  ] as const;

  return (
    <section
      id="widgets"
      className="section-pad scroll-mt-24 border-b border-hairline bg-[#0D110D] text-white"
      aria-labelledby="widgets-heading"
    >
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/45">
              {t.widgets.eyebrow}
            </p>
            <h2
              id="widgets-heading"
              className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight text-white"
            >
              {t.widgets.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">{t.widgets.description}</p>
          </div>
          <Button href="/#download" className="shrink-0 self-start lg:self-auto">
            {t.widgets.cta}
          </Button>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((card) => (
              <article
                key={card.title}
                className="rounded-[20px] border border-white/10 bg-white/5 p-6"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#00D95F]/15 text-[#00D95F]">
                  <card.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{card.body}</p>
              </article>
            ))}
          </div>

          <aside className="rounded-[20px] border border-white/10 bg-[#141414] p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white">
                <Smartphone className="size-5" aria-hidden />
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight text-white">
                {t.widgets.howTitle}
              </h3>
            </div>
            <ol className="mt-5 space-y-3">
              {t.widgets.howSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#00D95F]/15 font-metric text-xs font-bold text-[#00D95F]">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-[15px] leading-snug text-white/80">{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
