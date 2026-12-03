import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { defaultCardRadius } from '../../charts/core/card-radius.js';
import { compositionSamples, type CompositionScenario } from './demo-data';
import { compositionPartLimit } from './data';
import type { compositionRingLayouts } from './ring-layout';
import type { CompositionKind } from './views';

export const compositionScenarios = [
  ['expenses', compositionSamples.expenses.title],
  ['support', compositionSamples.support.title],
] as const;
export const compositionSizes = ['s', 'm'] as const;

export function sizesForComposition(kind: CompositionKind): readonly ('s' | 'm')[] {
  return kind === 'mosaic' ? ['m'] : compositionSizes;
}

type CompositionSample = {
  scenario: CompositionScenario;
  size: (typeof compositionSizes)[number];
  digits: 0 | 1;
  maxParts: number;
  cardRadius: number;
  layout: (typeof compositionRingLayouts)[number][0];
};

export const initialCompositionSample: CompositionSample = {
  scenario: 'expenses',
  size: 's',
  digits: 0,
  maxParts: compositionPartLimit.initial,
  cardRadius: defaultCardRadius,
  layout: 'auto',
};

type CompositionSamples = Record<CompositionKind, CompositionSample>;

const CompositionSampleContext = createContext<{
  samples: CompositionSamples;
  setSamples: Dispatch<SetStateAction<CompositionSamples>>;
} | null>(null);

export function CompositionSampleProvider({ children }: { children: ReactNode }) {
  const [samples, setSamples] = useState<CompositionSamples>({
    ring: initialCompositionSample,
    bars: initialCompositionSample,
    mosaic: { ...initialCompositionSample, size: 'm' },
  });
  return (
    <CompositionSampleContext.Provider value={{ samples, setSamples }}>
      {children}
    </CompositionSampleContext.Provider>
  );
}

export function useCompositionSample(kind: CompositionKind) {
  const context = useContext(CompositionSampleContext);
  if (!context) throw new Error('Composition templates require a sample provider');
  const { samples, setSamples } = context;
  return {
    sample: samples[kind],
    setSample: (update: (sample: CompositionSample) => CompositionSample) => {
      setSamples((current) => ({ ...current, [kind]: update(current[kind]) }));
    },
  };
}
