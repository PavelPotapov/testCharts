import { Button, RectSkeleton } from '@salutejs/sdds-finai';
import type { CSSProperties, ReactNode } from 'react';
import './chart-card-state.css';

export type ChartLoadState = 'ready' | 'loading' | 'error';

export interface ChartLoadProps {
  /** Состояние запроса задаёт приложение. По умолчанию карточка показывает данные. */
  loadState?: ChartLoadState;
  /** Когда обработчик передан, карточка ошибки показывает действие повторной загрузки. */
  onRetry?: () => void;
}

type ChartCardStateProps = {
  loadState: Exclude<ChartLoadState, 'ready'>;
  onRetry?: () => void;
  layout: 'trend' | 'line' | 'area' | 'period' | 'ring' | 'strips' | 'metric';
  size: 'xs' | 's' | 'm' | 'l';
  children: ReactNode;
};

const skeletonProps = { className: 'chart-state-block', roundness: 8, animationDuration: 1600 } as const;

export function CardSkeletonBlock({
  height, width = '100%', roundness = 8, part,
}: {
  height: number | string;
  width?: number | string;
  roundness?: 4 | 8 | 12 | 250;
  part?: string;
}) {
  return <RectSkeleton {...skeletonProps} width={width} height={height} roundness={roundness} data-skeleton-part={part} />;
}

export function ChartPlotSkeleton({ height, size, sideWidth = 150, children }: {
  height: number | 'fill';
  size: Exclude<ChartCardStateProps['size'], 'xs'>;
  sideWidth?: number;
  children: ReactNode;
}) {
  return (
    <div className="chart-state-plot-layout" data-plot-size={size} style={{ '--chart-state-side-width': `${sideWidth}px` } as CSSProperties}>
      <div className="chart-state-plot" data-fill={height === 'fill' || undefined}>
        <CardSkeletonBlock height={height === 'fill' ? '100%' : height} roundness={12} part="plot" />
      </div>
      <div className="chart-state-readout" data-skeleton-part="readout">{children}</div>
    </div>
  );
}

export function ChartCardState({ loadState, onRetry, layout, size, children }: ChartCardStateProps) {
  if (loadState === 'error') {
    return (
      <div className="chart-card-state chart-card-error" data-chart-load-state="error" data-state-size={size}>
        <div className="chart-state-message" role="alert">
          <strong>Не удалось загрузить</strong>
          <span>Проверьте соединение и повторите</span>
        </div>
        {onRetry && <Button type="button" size="xs" view="secondary" text="Обновить" onClick={onRetry} />}
      </div>
    );
  }

  return (
    <div className="chart-card-state" data-chart-load-state="loading" data-state-layout={layout} data-state-size={size}>
      <span className="chart-state-status" role="status">Загрузка данных</span>
      <div className="chart-state-skeleton" data-state-layout={layout} data-state-size={size} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
