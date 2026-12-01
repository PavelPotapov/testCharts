import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { compositionSamples, type CompositionScenario } from './demo-data';
import { compositionPartLimit } from './data';

export const compositionScenarios = [
  ['expenses', compositionSamples.expenses.title],
  ['support', compositionSamples.support.title],
] as const;
export const compositionSizes = ['s', 'm'] as const;

type CompositionSample = {
  scenario: CompositionScenario;
  size: (typeof compositionSizes)[number];
  digits: 0 | 1;
  maxParts: number;
};

export const initialCompositionSample: CompositionSample = {
  scenario: 'expenses',
  size: 's',
  digits: 0,
  maxParts: compositionPartLimit.initial,
};

const CompositionSampleContext = createContext<{
  sample: CompositionSample;
  setSample: Dispatch<SetStateAction<CompositionSample>>;
} | null>(null);

export function CompositionSampleProvider({ children }: { children: ReactNode }) {
  const [sample, setSample] = useState(initialCompositionSample);
  return (
    <CompositionSampleContext.Provider value={{ sample, setSample }}>
      {children}
    </CompositionSampleContext.Provider>
  );
}

export function useCompositionSample() {
  const context = useContext(CompositionSampleContext);
  if (!context) throw new Error('Composition templates require a sample provider');
  return context;
}
