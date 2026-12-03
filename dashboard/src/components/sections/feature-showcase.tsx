'use client';

import type { LucideIcon } from 'lucide-react';
import {
  CheckCircle2,
  Database,
  Dumbbell,
  Flame,
  History,
  ScanBarcode,
  Search,
  Timer,
  Utensils,
} from 'lucide-react';

import { DiaryMock } from '@/components/mockups/diary-mock';
import { GoalsMock } from '@/components/mockups/goals-mock';
import { ProgressMock } from '@/components/mockups/progress-mock';
import { ScanMock } from '@/components/mockups/scan-mock';
import { WorkoutMock } from '@/components/mockups/workout-mock';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { useMessages } from '@/i18n/locale-provider';
import { cn } from '@/lib/utils';

function FeaturePoints({
  points,
  icons,
  tone = 'default',
}: {
  points: readonly string[];
  icons: LucideIcon[];
  tone?: 'default' | 'onDark';
}) {
  return (
    <ul className="mt-5 space-y-3">
      {points.map((point, index) => {
        const Icon = icons[index] ?? CheckCircle2;
        return (
          <li key={point} className="flex items-start gap-3">
            <span
              className={cn(
                'mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full',
                tone === 'onDark' ? 'bg-white/10 text-[#00D95F]' : 'bg-primary/12 text-primary',
              )}
            >
              <Icon className="size-4" aria-hidden />
            </span>
            <span
              className={cn(
                'pt-1.5 text-[15px] leading-snug font-medium',
                tone === 'onDark' ? 'text-white/85' : 'text-body',
              )}
            >
              {point}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function FeatureShowcaseSection() {
  const t = useMessages();

  return (
    <section className="section-pad border-b border-hairline" aria-labelledby="features-heading">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="features-heading"
            eyebrow={t.features.eyebrow}
            title={t.features.title}
            description={t.features.description}
          />
          <Button href="/features" variant="secondary" className="shrink-0 self-start sm:self-auto">
            {t.features.fullList}
          </Button>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mute">
              {t.features.nutritionEyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.features.nutritionTitle}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-body">{t.features.nutritionBody}</p>
            <FeaturePoints
              points={t.features.nutritionPoints}
              icons={[Utensils, Flame, Search]}
            />
          </div>
          <DiaryMock label={t.mockLabels.diary} />
        </div>

        <div className="mt-14 overflow-hidden rounded-[24px] bg-[#0D110D] text-white lg:mt-20 lg:grid lg:grid-cols-2 lg:items-center">
          <div className="order-2 flex justify-center bg-[#141414] px-6 py-10 lg:order-1 lg:py-12">
            <ScanMock label={t.mockLabels.scan} />
          </div>
          <div className="order-1 p-8 sm:p-10 lg:order-2 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/45">
              {t.features.scanEyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t.features.scanTitle}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">{t.features.scanBody}</p>
            <FeaturePoints
              points={t.features.scanPoints}
              icons={[ScanBarcode, Database, CheckCircle2]}
              tone="onDark"
            />
          </div>
        </div>

        <div className="mt-14 grid items-center gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mute">
              {t.features.workoutEyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.features.workoutTitle}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-body">{t.features.workoutBody}</p>
            <FeaturePoints
              points={t.features.workoutPoints}
              icons={[Dumbbell, Timer, History]}
            />
          </div>
          <WorkoutMock label={t.mockLabels.workout} />
        </div>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2">
          <article className="flex flex-col rounded-[24px] border border-hairline bg-bone p-6 sm:p-8">
            <GoalsMock label="" className="w-[280px]" />
            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mute">
                {t.features.goalsEyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t.features.goalsTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{t.features.goalsBody}</p>
            </div>
          </article>
          <article className="flex flex-col rounded-[24px] border border-hairline bg-card p-6 shadow-soft sm:p-8">
            <ProgressMock label="" className="w-[280px]" />
            <div className="mt-6">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mute">
                {t.features.progressEyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {t.features.progressTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{t.features.progressBody}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
