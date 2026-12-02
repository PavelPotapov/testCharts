import { useEffect, useMemo, useState } from 'react';
import { formatSigned, withUnitText } from '@chart-lab/charts/format';
import { formatShare, prepareShares, SharesBar, SharesList, type SharePart } from '@chart-lab/charts/shares';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';
import { mutedShareColor, ShareCaption, SharesCardFrame, SharesDots, SharesOpen, SharesValue } from '../shares/presentation';
import { visibleParts, type CompositionData } from './data';

export interface CompositionSharesCardProps {
  data: CompositionData;
  size: 's' | 'm';
  theme: ThemeName;
  digits?: 0 | 1;
  maxParts?: number;
  initialSelection?: 'first';
  cardRadius?: number;
}

const motion = { duration: 700 };

export function CompositionSharesCard({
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
    const rowHeight = Math.max(16, Math.min(28, Math.floor(186 / parts.length)));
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
