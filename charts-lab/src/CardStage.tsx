import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { PlanTone } from '@chart-lab/charts/theme';
import { defaults, type Settings } from './catalog';
import { settingOptions } from './settingOptions';

// Простые графики (линия, область, столбцы, линия и столбцы) в лаборатории:
// во всю ширину или в карточках рабочего стола, одна колонка 250 px и две 510 px.
// В карточках видно, где сетка уже есть (широкая) и где её нет (узкая).
// Со сравнением цвета плана каждый вариант цвета своей строкой.
export type CardKind = 'line' | 'area' | 'bar' | 'composed';

const accent = 'var(--data-blue, #199AF0)';

// Карточка 250 или 510 на 250: отступ 16, скругление 20, полупрозрачная
// поверхность SDDS с отсветом акцента в углу, шапка 20 px, график 186 px
function Card({ width, title, children }: { width: number; title: string; children: ReactNode }) {
  return (
    <article
      style={{
        boxSizing: 'border-box',
        width,
        height: 250,
        padding: 16,
        borderRadius: 20,
        background: `radial-gradient(120% 90% at 100% 100%, color-mix(in oklab, ${accent} 9%, transparent) 0%, transparent 62%), var(--surface-transparent-card, var(--surface))`,
        color: 'var(--text-primary, var(--ink))',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Шапка блоком div: стили лаборатории для header внутри .plot красят его фоном */}
      <div style={{ fontSize: 16, lineHeight: '20px', fontWeight: 600 }}>{title}</div>
      <div style={{ marginTop: 8 }}>{children}</div>
    </article>
  );
}

const titles: Record<CardKind, [string, string]> = {
  line: ['Продажи', 'Динамика продаж'],
  area: ['Продажи', 'Динамика продаж'],
  bar: ['Продажи', 'Продажи по месяцам'],
  composed: ['Факт и план', 'Факт и план по месяцам'],
};

export function CardStage({
  kind,
  settings: s,
  plain,
}: {
  kind: CardKind;
  settings: Settings;
  plain: (s: Settings) => ReactNode;
}) {
  // На витрине у графика своё окно: там график во всю ширину окна
  const root = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState(false);
  useLayoutEffect(() => {
    setPreview(!!root.current?.closest('.preview-canvas'));
  }, []);
  if (preview || (s.cardWidth === 'lab' && !s.planCompare))
    return <div ref={root}>{plain(s)}</div>;
  const widths =
    s.cardWidth === '250' ? [250] : s.cardWidth === '510' ? [510] : [250, 510];
  const tones: (PlanTone | undefined)[] = s.planCompare
    ? settingOptions.planTone.map(([tone]) => tone)
    : [undefined];
  return (
    <div
      ref={root}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        padding: 20,
        borderRadius: 12,
        background: 'var(--background-primary, var(--page))',
      }}
    >
      {/* Без сравнения карточки 250 и 510 рядом. Со сравнением цвета плана
          у каждой ширины своя строка, варианты цвета в ней рядом */}
      {(s.planCompare ? widths.map((w) => [w]) : [widths]).map((row) => (
        <div
          key={row.join()}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}
        >
          {row.flatMap((width) =>
            tones.map((tone) => {
              const own = { ...s, planTone: tone ?? s.planTone, height: 186, barTable: false };
              // Столбцы в карточке шириной в долях категории, чтобы в 250 px не слипались.
              // Только если ширину не задавали: заданные barSize и barFill остаются
              if (kind === 'bar' && s.barFill === 0 && s.barSize === defaults.barSize) {
                own.barFill = 72;
                if (s.barGap === defaults.barGap) own.barGap = 2;
              }
              return (
                <figure key={width + (tone ?? '')} style={{ margin: 0 }}>
                  {tone && (
                    <figcaption style={{ marginBottom: 8, fontSize: 12, maxWidth: width }}>
                      {settingOptions.planTone.find(([v]) => v === tone)?.[1]}
                    </figcaption>
                  )}
                  <Card width={width} title={titles[kind][width < 360 ? 0 : 1]}>
                    {plain(own)}
                  </Card>
                </figure>
              );
            })
          )}
        </div>
      ))}
    </div>
  );
}
