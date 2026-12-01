import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { initialKpiAppearance, kpiKinds, type KpiAppearance, type KpiDatasetId, type KpiKind, type KpiSize } from './options';

type KpiSample = {
  dataset: KpiDatasetId;
  size: KpiSize;
  appearance: KpiAppearance;
};

export const initialKpiSample: KpiSample = {
  dataset: 'original',
  size: 's',
  appearance: initialKpiAppearance,
};

const defaultSize: Record<KpiKind, KpiSize> = {
  number: 'xs',
  delta: 'xs',
  spark: 's',
  progress: 's',
};

function createKpiSampleContext() {
  return createContext<{
    sample: KpiSample;
    setSample: Dispatch<SetStateAction<KpiSample>>;
  } | null>(null);
}

const contexts = {
  number: createKpiSampleContext(),
  delta: createKpiSampleContext(),
  spark: createKpiSampleContext(),
  progress: createKpiSampleContext(),
};

function KpiSampleProvider({ kind, children }: { kind: KpiKind; children: ReactNode }) {
  const [sample, setSample] = useState<KpiSample>(() => ({ ...initialKpiSample, size: defaultSize[kind] }));
  const Context = contexts[kind];
  return <Context.Provider value={{ sample, setSample }}>{children}</Context.Provider>;
}

export function KpiSamplesProvider({ children }: { children: ReactNode }) {
  return kpiKinds.reduceRight<ReactNode>(
    (content, kind) => <KpiSampleProvider kind={kind}>{content}</KpiSampleProvider>,
    children,
  );
}

export function useKpiSample(kind: KpiKind) {
  const state = useContext(contexts[kind]);
  if (!state) throw new Error('KPI templates require a sample provider');
  return state;
}
