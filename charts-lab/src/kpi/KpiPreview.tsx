import { KpiCard } from '@chart-lab/charts/kpi';
import type { ChartLoadProps } from '#chart-card-state';
import type { ThemeName } from '@chart-lab/charts/theme';
import styles from '@sddsjs/sdds_finai/css/sdds_finai_default.module.css';
import { kpiDemos } from './demo-data';
import { initialKpiAppearance, kpiSizeOptions, type KpiAppearance, type KpiDatasetId, type KpiKind, type KpiSize } from './options';
import './preview.css';

type KpiPreviewProps = ChartLoadProps & {
  kind: KpiKind;
  theme: ThemeName;
  dataset: KpiDatasetId;
  size: KpiSize;
  appearance?: KpiAppearance;
  onOpen?: () => void;
};

export default function KpiPreview({
  kind,
  theme,
  dataset,
  size,
  appearance = initialKpiAppearance,
  onOpen,
  ...load
}: KpiPreviewProps) {
  const demo = kpiDemos[dataset][kind];
  const { width, height, variant } = kpiSizeOptions[size];
  const { showExpected, ...look } = appearance;

  return (
    <div className={'kpi-template-preview ' + styles[theme]} style={{ width, height }}>
      <KpiCard
        {...load}
        key={dataset}
        {...demo}
        {...look}
        theme={theme}
        variant={variant}
        width={width}
        expected={showExpected ? demo.expected : undefined}
        onOpen={onOpen}
      />
    </div>
  );
}
