import { useState } from 'react';

export function useReportMonth(year: number, currentIndex: number) {
  const [pick, setPick] = useState<{ year: number; hovered?: number; pinned?: number }>({ year });
  const inWindow = (index?: number): index is number => index !== undefined && index >= 0 && index <= currentIndex;
  const hovered = pick.year === year && inWindow(pick.hovered) ? pick.hovered : undefined;
  const pinned = pick.year === year && inWindow(pick.pinned) ? pick.pinned : undefined;
  // Сброс сразу при смене года или окна, чтобы старый выбор не вернулся при расширении.
  if (pick.year !== year || pick.hovered !== hovered || pick.pinned !== pinned) setPick({ year, hovered, pinned });

  return {
    selectedIndex: hovered ?? pinned ?? currentIndex,
    onHover: currentIndex < 0 ? undefined : (index?: number) => {
      setPick((previous) => ({ ...previous, hovered: inWindow(index) ? index : undefined }));
    },
    onSelect: currentIndex < 0 ? undefined : (_row: unknown, index: number) => {
      if (inWindow(index)) setPick((previous) => ({ ...previous, pinned: index }));
    },
  };
}
