import { useMemo, useState } from 'react';
import { CardSkeletonBlock, ChartCardState, type ChartLoadProps } from '#chart-card-state';
import { formatSigned, withUnitText } from '@chart-lab/charts/format';
import { formatShare, prepareShares, SharesMosaic, type SharePart } from '@chart-lab/charts/shares';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { mutedShareColor, SharesCardFrame, SharesOpen, SharesValue } from '../shares/presentation';
import { visibleParts, type CompositionData } from './data';
import './treemap-card.css';

export interface TreemapCardProps extends ChartLoadProps {
  data: CompositionData;
  theme: ThemeName;
  digits?: 0 | 1;
  maxParts?: number;
  cardRadius?: number;
  initialSelection?: 'first';
  headerSelect?: {
    label: string;
    value: string;
    options: readonly { label: string; value: string }[];
    onChange: (value: string) => void;
  };
  action?: { label: string; onClick: () => void };
}

export function TreemapCard({
  data, theme, digits = 0, maxParts, cardRadius, initialSelection,
  headerSelect, action, loadState = 'ready', onRetry,
}: TreemapCardProps) {
  const parts = useMemo(
    () => prepareShares(data.items, { digits, maxParts: visibleParts(maxParts) }),
    [data.items, digits, maxParts],
  );
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(
    () => initialSelection === 'first' ? parts[0]?.key ?? null : null,
  );
  const active = parts.find(({ key }) => key === hoveredKey)
    ?? parts.find(({ key }) => key === pinnedKey);
  const total = parts.reduce((sum, { value }) => sum + value, 0);
  const period = headerSelect?.options.find(({ value }) => value === headerSelect.value)?.label ?? data.period;
  const comparison = parts.length && data.previousTotal !== undefined && Number.isFinite(data.previousTotal)
    ? [withUnitText(formatSigned(total - data.previousTotal), data.unit), data.comparisonLabel].filter(Boolean).join(' ')
    : null;
  const coloredParts = useMemo(
    () => active ? parts.map((part) => part.key === active.key ? part : { ...part, color: mutedShareColor(part.color) }) : parts,
    [active, parts],
  );
  const share = (part: SharePart) => formatShare(part.share, digits, part.value > 0);

  return (
    <SharesCardFrame
      wide title={data.title} theme={theme} cardRadius={cardRadius}
      periodControl={headerSelect && loadState === 'ready' ? (
        <select
          className="sv-period treemap-period"
          aria-label={headerSelect.label}
          value={headerSelect.value}
          onChange={(event) => headerSelect.onChange(event.target.value)}
        >
          {headerSelect.options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
      ) : period && <span className="sv-period">{period}</span>}
    >
      {loadState === 'ready' ? (
        <div className="sv-row">
          <div className="sv-left">
            {parts.length > 0 ? (
              <SharesMosaic
                parts={coloredParts}
                title={data.title}
                height={186}
                aspectRatio={1.2}
                digits={digits}
                textColor={() => 'var(--text-primary-on-light, #13181b)'}
                chartTheme={chartThemes[theme]}
                activeKey={active?.key}
                pinnedKey={pinnedKey}
                onActiveChange={setHoveredKey}
                onPartClick={(key) => setPinnedKey((current) => current === key ? null : key)}
                partLabel={(part) => [part.name, share(part), withUnitText(String(part.value), data.unit)].join(' · ')}
              />
            ) : <span className="sv-cap">Нет данных</span>}
          </div>
          <div className="sv-right">
            <span className="sv-cap">{active?.name ?? ['Всего', period].filter(Boolean).join(' ')}</span>
            <SharesValue value={active?.value ?? total} unit={data.unit} size={40} />
            {(active || comparison) && <span className="sv-cap">{active ? share(active) : comparison}</span>}
            <span className="sv-spacer" />
            {action && <span className="sv-right-open"><SharesOpen action={action} /></span>}
          </div>
        </div>
      ) : (
        <ChartCardState loadState={loadState} onRetry={onRetry} layout="strips" size="m">
          <div className="sv-row">
            <div className="sv-left treemap-skeleton" data-skeleton-part="treemap">
              <CardSkeletonBlock height="100%" roundness={8} />
              <div><CardSkeletonBlock height={90} roundness={8} /><CardSkeletonBlock height={90} roundness={8} /></div>
            </div>
            <div className="sv-right"><CardSkeletonBlock height={36} width="67%" part="value" /></div>
          </div>
        </ChartCardState>
      )}
    </SharesCardFrame>
  );
}
