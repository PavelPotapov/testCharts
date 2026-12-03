import { useEffect, useMemo, useState } from 'react';
import { CardSkeletonBlock, ChartCardState, type ChartLoadProps } from '#chart-card-state';
import { formatSigned, withUnitText } from '@chart-lab/charts/format';
import { formatShare, prepareShares, SharesBar, SharesList, type SharePart } from '@chart-lab/charts/shares';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { mutedShareColor, ShareCaption, SharesCardFrame, SharesDots, SharesOpen, SharesValue } from '../shares/presentation';
import { visibleParts, type CompositionData } from './data';

export interface CompositionSharesCardProps extends ChartLoadProps {
  data: CompositionData;
  size: 's' | 'm';
  theme: ThemeName;
  digits?: 0 | 1;
  maxParts?: number;
  initialSelection?: 'first';
  cardRadius?: number;
}

const motion = { duration: 700 };

function shareRowHeight(count: number) {
  return Math.max(16, Math.min(28, Math.floor(186 / count)));
}

function CompositionSharesSkeleton({ size, count, comparison }: { size: 's' | 'm'; count: number; comparison: boolean }) {
  const slots = Array.from({ length: count }, (_, index) => index);
  if (size === 'm') {
    return (
      <div className="sv-row">
        <div className="sv-left sv-center" data-skeleton-part="shares-list">
          {slots.map((index) => (
            <div key={index} className="chart-state-share-line" style={{ height: shareRowHeight(count) }}>
              <CardSkeletonBlock width="78%" height={10} />
            </div>
          ))}
        </div>
        <div className="sv-right chart-state-share-summary" data-skeleton-part="shares-summary">
          <CardSkeletonBlock height={36} width="67%" part="value" />
        </div>
      </div>
    );
  }
  return (
    <>
      <div style={{ height: comparison ? 60 : 44 }} />
      <div className="chart-state-share-segments" data-skeleton-part="shares-strip">
        <CardSkeletonBlock height={10} roundness={4} />
      </div>
      <div className="chart-state-share-dots" data-skeleton-part="shares-labels">
        {slots.map((index) => (
          <CardSkeletonBlock key={index} width="78%" height={10} />
        ))}
      </div>
    </>
  );
}

export function CompositionSharesCard({ loadState = 'ready', onRetry, ...props }: CompositionSharesCardProps) {
  if (loadState === 'ready') return <ReadyCompositionSharesCard {...props} />;
  const { data, size, theme, cardRadius, maxParts, digits, initialSelection } = props;
  const count = loadState === 'loading' ? prepareShares(data.items, { digits, maxParts: visibleParts(maxParts) }).length : 0;
  const comparison = Number.isFinite(data.previousTotal) || (size === 's' && initialSelection === 'first');
  return (
    <SharesCardFrame wide={size === 'm'} title={size === 's' ? data.shortTitle ?? data.title : data.title} period={data.period} theme={theme} cardRadius={cardRadius}>
      <ChartCardState loadState={loadState} onRetry={onRetry} layout="strips" size={size}>
        <CompositionSharesSkeleton size={size} count={count || visibleParts(maxParts)} comparison={comparison} />
      </ChartCardState>
    </SharesCardFrame>
  );
}

function ReadyCompositionSharesCard({
  data,
  size,
  theme,
  digits = 0,
  maxParts,
  initialSelection,
  cardRadius,
}: CompositionSharesCardProps) {
  const parts = useMemo(() => prepareShares(data.items, { digits, maxParts: visibleParts(maxParts) }), [data.items, digits, maxParts]);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(() => initialSelection === 'first' ? parts[0]?.key ?? null : null);
  const hovered = parts.find((part) => part.key === hoveredKey);
  const pinned = parts.find((part) => part.key === pinnedKey);
  const active = hovered ?? pinned;
  const activeKey = active?.key ?? null;
  useEffect(() => {
    if (hoveredKey !== null && !hovered) setHoveredKey(null);
    if (pinnedKey !== null && !pinned) setPinnedKey(null);
  }, [hovered, hoveredKey, pinned, pinnedKey]);
  const togglePin = (key: string) => setPinnedKey((current) => current === key ? null : key);
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const comparison = data.previousTotal !== undefined && Number.isFinite(data.previousTotal) && parts.length > 0
    ? [withUnitText(formatSigned(total - data.previousTotal), data.unit), data.comparisonLabel].filter(Boolean).join(' ')
    : null;
  const chartTheme = chartThemes[theme];
  const colorOf = (part: SharePart) => activeKey === null || part.key === activeKey ? part.color : mutedShareColor(part.color);

  if (size === 'm') {
    const rowHeight = shareRowHeight(parts.length);
    return (
      <SharesCardFrame wide title={data.title} period={data.period} theme={theme} cardRadius={cardRadius}>
        <div className="sv-row">
          <div className="sv-left sv-center">
            {parts.length > 0 ? (
              <SharesList
                parts={parts}
                title={data.title}
                colorOf={colorOf}
                rowHeight={rowHeight}
                barHeight={10}
                radius={5}
                nameWidth={104}
                showValues
                digits={digits}
                activeKey={activeKey}
                pinnedKey={pinnedKey}
                onActiveChange={setHoveredKey}
                onPartClick={togglePin}
                motion={motion}
                chartTheme={chartTheme}
              />
            ) : <span className="sv-cap">Нет данных</span>}
          </div>
          <div className="sv-right">
            <span className="sv-cap">Всего{data.period && ` ${data.period}`}</span>
            <SharesValue value={total} unit={data.unit} size={40} />
            {comparison && <span className="sv-cap">{comparison}</span>}
            <span className="sv-spacer" />
            <span className="sv-right-open"><SharesOpen /></span>
          </div>
        </div>
      </SharesCardFrame>
    );
  }

  const coloredParts = activeKey === null
    ? parts
    : parts.map((part) => part.key === activeKey ? part : { ...part, color: colorOf(part) });
  return (
    <SharesCardFrame wide={false} title={data.shortTitle ?? data.title} period={data.period} theme={theme} cardRadius={cardRadius}>
      <div className="sv-headline-col">
        <SharesValue value={active?.value ?? total} unit={data.unit} size={32} />
        {(active || comparison || !parts.length) && (
          <span className="sv-note">
            {active ? (
              <ShareCaption name={active.name}>
                <b className="sv-active-share">{formatShare(active.share, digits, active.value > 0)}</b>
              </ShareCaption>
            ) : comparison ?? 'Нет данных'}
          </span>
        )}
      </div>
      {parts.length > 0 && (
        <>
          <div className="sv-strip">
            <SharesBar
              parts={coloredParts}
              title={data.title}
              height={10}
              gap={3}
              radius={5}
              hit={6}
              dim={false}
              activeKey={activeKey}
              onActiveChange={setHoveredKey}
              onPartClick={togglePin}
              motion={motion}
              chartTheme={chartTheme}
            />
          </div>
          <SharesDots
            parts={coloredParts}
            active={activeKey}
            pinned={pinnedKey}
            digits={digits}
            onHover={setHoveredKey}
            onPick={togglePin}
          />
        </>
      )}
      <span className="sv-corner"><SharesOpen /></span>
    </SharesCardFrame>
  );
}
