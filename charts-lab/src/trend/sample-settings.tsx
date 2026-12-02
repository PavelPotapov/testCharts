import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import {
  initialLineAppearance,
  lineVariantKinds,
  lineVariantSizes,
  type LineCardSize,
  type LineLook,
  type LineSampleDatasetId,
  type LineVariantKind,
} from '../line/variant-options';
import type { TrendScenario } from './demo-data';

export const trendPairView = {
  title: 'Сравнение двух рядов',
  href: '#templates-trend-pair',
  settings: 'Размеры и настройки сравнения',
} as const;

export const trendPairSizes = lineVariantSizes;

type TrendPairSample = {
  scenario: TrendScenario;
  size: (typeof trendPairSizes)[number];
  cardRadius: number;
  stroke: number;
  curve: 'straight' | 'smooth';
};

export const initialTrendPairSample: TrendPairSample = {
  scenario: 'balances',
  size: 's',
  cardRadius: defaultCardRadius,
  stroke: 2,
  curve: 'straight',
};

const TrendSamples = createContext<{
  sample: TrendPairSample;
  setSample: Dispatch<SetStateAction<TrendPairSample>>;
} | null>(null);

function TrendPairSampleProvider({ children }: { children: ReactNode }) {
  const [sample, setSample] = useState(initialTrendPairSample);
  return (
    <TrendSamples.Provider value={{ sample, setSample }}>
      {children}
    </TrendSamples.Provider>
  );
}

type LineSample = {
  dataset: LineSampleDatasetId;
  size: LineCardSize;
  cardRadius: number;
  look: Omit<LineLook, 'theme'>;
};

export const initialLineSample: LineSample = {
  dataset: 'original',
  size: 's',
  cardRadius: defaultCardRadius,
  look: initialLineAppearance,
};

function createLineSampleContext() {
  return createContext<{
    sample: LineSample;
    setSample: Dispatch<SetStateAction<LineSample>>;
  } | null>(null);
}

const lineSampleContexts = {
  ends: createLineSampleContext(),
  forecast: createLineSampleContext(),
  change: createLineSampleContext(),
  scale: createLineSampleContext(),
};

function LineSampleProvider({ kind, children }: { kind: LineVariantKind; children: ReactNode }) {
  const [sample, setSample] = useState(initialLineSample);
  const Context = lineSampleContexts[kind];
  return <Context.Provider value={{ sample, setSample }}>{children}</Context.Provider>;
}

export function TrendSamplesProvider({ children }: { children: ReactNode }) {
  return (
    <TrendPairSampleProvider>
      {lineVariantKinds.reduceRight<ReactNode>(
        (content, kind) => <LineSampleProvider kind={kind}>{content}</LineSampleProvider>,
        children,
      )}
    </TrendPairSampleProvider>
  );
}

export function useTrendSamples() {
  const state = useContext(TrendSamples);
  if (!state) throw new Error('Trend templates require a sample provider');
  return state;
}

export function useLineSample(kind: LineVariantKind) {
  const state = useContext(lineSampleContexts[kind]);
  if (!state) throw new Error('Line templates require a sample provider');
  return state;
}
