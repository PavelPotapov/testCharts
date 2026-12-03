import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { ChartLoadState } from '#chart-card-state';
import { TemplateSegment } from './PlanTemplateDetails';

const stateOptions = [
  ['ready', 'Готово'],
  ['loading', 'Загрузка'],
  ['error', 'Ошибка'],
] as const;

const TemplateLoadContext = createContext<{
  states: Record<string, ChartLoadState>;
  setLoadState: (id: string, value: ChartLoadState) => void;
  retry: (id: string) => void;
} | null>(null);

export function TemplateLoadProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<Record<string, ChartLoadState>>({});
  const timers = useRef(new Map<string, number>());
  useEffect(() => {
    const active = timers.current;
    return () => {
      active.forEach((timer) => window.clearTimeout(timer));
      active.clear();
    };
  }, []);

  const setLoadState = (id: string, value: ChartLoadState) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setStates((current) => ({ ...current, [id]: value }));
  };
  const retry = (id: string) => {
    setLoadState(id, 'loading');
    timers.current.set(id, window.setTimeout(() => setLoadState(id, 'ready'), 800));
  };

  return <TemplateLoadContext.Provider value={{ states, setLoadState, retry }}>{children}</TemplateLoadContext.Provider>;
}

export function useTemplateLoadState(id: string) {
  const context = useContext(TemplateLoadContext);
  if (!context) throw new Error('Template load states require a provider');
  return {
    loadState: context.states[id] ?? 'ready',
    onRetry: () => context.retry(id),
    onChange: (value: ChartLoadState) => context.setLoadState(id, value),
  };
}

export function TemplateLoadSelect({ label, loadState, onChange }: {
  label: string;
  loadState: ChartLoadState;
  onChange: (value: ChartLoadState) => void;
}) {
  return (
    <label className="template-variant template-load-select">
      <span>Состояние</span>
      <select aria-label={`${label} — состояние`} value={loadState} onChange={(event) => {
        const next = stateOptions.find(([value]) => value === event.target.value);
        if (next) onChange(next[0]);
      }}>
        {stateOptions.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
      </select>
    </label>
  );
}

export function TemplateLoadSegment({ loadState, onChange }: {
  loadState: ChartLoadState;
  onChange: (value: ChartLoadState) => void;
}) {
  return <TemplateSegment label="Состояние" value={loadState} options={stateOptions} onChange={onChange} />;
}
