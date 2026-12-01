import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import type { AreaSize } from './area/AreaPlanCard';
import { areaScenarios, type AreaScenario } from './area/demo-data';
import type { AreaVariant } from './area/focus';
import { defaultAreaAppearance, type AreaAppearance } from './area/look';
import { initialPeriodPlanAppearance, type PeriodPlanAppearance } from './period-plan/appearance';
import type { PeriodPlanSize } from './period-plan/PeriodPlanCard';
import type { periodPlanScenarios } from './period-plan/demo-data';

type AreaSample = { variant: AreaVariant; size: AreaSize };
type AreaLook = AreaAppearance & { data: AreaScenario };
export const initialAreaLook: AreaLook = { ...defaultAreaAppearance, data: 'ok' };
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
  const [storedAreaLook, setAreaLook] = useSavedLook('chart-area:variants', initialAreaLook);
  const areaScenario = areaScenarios.find(([id]) => id === storedAreaLook.data)?.[0] ?? initialAreaLook.data;
  const areaLook = { ...storedAreaLook, data: areaScenario };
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
