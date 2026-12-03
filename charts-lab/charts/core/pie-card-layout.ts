export type PieCardLayout = 'caps' | 'solo' | 'focus' | 'total' | 'list';

export function resolvePieCardLayout(layout: PieCardLayout, width: number, height: number, maxSlices: number) {
  const compact = width < 360;
  const max = compact && (layout === 'total' || layout === 'list')
    ? Math.min(maxSlices > 0 ? maxSlices : 5, 5)
    : maxSlices;
  const solo = layout === 'solo' || (layout === 'caps' && compact);
  const centered = layout === 'solo' && !compact;
  const ringSize = compact
    ? layout === 'focus' ? 108 : layout === 'list' || layout === 'total' ? 80 : height
    : height;
  const ringInset = layout === 'caps' || layout === 'solo' ? 24 : layout === 'list' ? 4 : layout === 'total' && compact ? 3 : 5;
  const gap = layout === 'focus' ? compact ? 14 : 24
    : layout === 'list' ? compact ? 16 : 20
    : layout === 'total' ? compact ? 10 : 24
    : 16;
  return { compact, centered, solo, max, ringSize, ringInset, gap };
}
