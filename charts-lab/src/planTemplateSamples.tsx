import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type { variants } from './area/focus';
import { initialLook, type AreaLook } from './area/look';
import { initialPeriodPlanAppearance, type PeriodPlanAppearance } from './period-plan/appearance';
import type { PeriodPlanSize } from './period-plan/PeriodPlanCard';
import type { periodPlanScenarios } from './period-plan/demo-data';

type AreaVariant = (typeof variants)[number];
type AreaSample = {
  variant: AreaVariant['id'];
  size: AreaVariant['slots'][number];
};
type PeriodPlanSample = { scenario: (typeof periodPlanScenarios)[number][0]; size: PeriodPlanSize };

const PlanTemplateSamples = createContext<{
  area: AreaSample;
  setArea: Dispatch<SetStateAction<AreaSample>>;
  periodPlan: PeriodPlanSample;
  setPeriodPlan: Dispatch<SetStateAction<PeriodPlanSample>>;
  areaLook: AreaLook;
  setAreaLook: Dispatch<SetStateAction<AreaLook>>;
  appearance: PeriodPlanAppearance;
  setAppearance: Dispatch<SetStateAction<PeriodPlanAppearance>>;
} | null>(null);

function useSavedLook<T extends object>(key: string, defaults: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(key) ?? '{}') };
    } catch {
      return defaults;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Текущий выбор остаётся доступен, если хранилище браузера отключено.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export function PlanTemplateSamplesProvider({ children }: { children: ReactNode }) {
  const [area, setArea] = useState<AreaSample>({ variant: 'pace', size: 's' });
  const [periodPlan, setPeriodPlan] = useState<PeriodPlanSample>({ scenario: 'sales', size: 's' });
  const [areaLook, setAreaLook] = useSavedLook('chart-area:variants', initialLook);
  const [appearance, setAppearance] = useSavedLook('chart-period-plan:appearance', initialPeriodPlanAppearance);
  return (
    <PlanTemplateSamples.Provider value={{ area, setArea, periodPlan, setPeriodPlan, areaLook, setAreaLook, appearance, setAppearance }}>
      {children}
    </PlanTemplateSamples.Provider>
  );
}

export function usePlanTemplateSamples() {
  const samples = useContext(PlanTemplateSamples);
  if (!samples) throw new Error('Plan template samples require a provider');
  return samples;
}
