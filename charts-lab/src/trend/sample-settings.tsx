import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { lineVariantOptions, type LineVariantOption } from '../line/variant-options';
import type { TrendScenario } from './demo-data';

export const trendPairView = {
  title: 'Сравнение двух рядов',
  href: '#templates-trend-pair',
  settings: 'Размеры и настройки сравнения',
} as const;

export const trendPairSizes = ['s', 'm'] as const;

type TrendPairSample = {
  scenario: TrendScenario;
  size: (typeof trendPairSizes)[number];
  stroke: number;
  curve: 'straight' | 'smooth';
};

export const initialTrendPairSample: TrendPairSample = {
  scenario: 'balances',
  size: 's',
  stroke: 2,
  curve: 'straight',
};

const TrendSamples = createContext<{
  sample: TrendPairSample;
  setSample: Dispatch<SetStateAction<TrendPairSample>>;
  legacyVariant: LineVariantOption;
  setLegacyVariant: Dispatch<SetStateAction<LineVariantOption>>;
} | null>(null);

export function TrendSamplesProvider({ children }: { children: ReactNode }) {
  const [sample, setSample] = useState(initialTrendPairSample);
  const [legacyVariant, setLegacyVariant] = useState<LineVariantOption>(lineVariantOptions.ends.id);
  return (
    <TrendSamples.Provider value={{ sample, setSample, legacyVariant, setLegacyVariant }}>
      {children}
    </TrendSamples.Provider>
  );
}

export function useTrendSamples() {
  const state = useContext(TrendSamples);
  if (!state) throw new Error('Trend templates require a sample provider');
  return state;
}
