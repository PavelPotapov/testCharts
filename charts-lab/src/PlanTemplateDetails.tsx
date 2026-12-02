import type { ReactNode } from 'react';

export function PlanTemplateDetails({ className, intro, controls, children }: {
  className?: string;
  intro?: string;
  controls: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={className ? 'template-plan-detail ' + className : 'template-plan-detail'}>
      <div className="template-plan-detail-top">
        {intro && <p className="template-plan-detail-intro">{intro}</p>}
        <div className="template-plan-detail-controls" role="group" aria-label="Настройки шаблона">
          {controls}
        </div>
      </div>
      {children}
    </div>
  );
}

export function TemplateSegment<T extends string | number>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: readonly (readonly [T, string])[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="template-detail-segment" role="group" aria-label={label}>
      <span>{label}</span>
      <div className="template-detail-segment-buttons">
        {options.map(([option, name]) => (
          <button type="button" key={option} aria-pressed={option === value} onClick={() => onChange(option)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TemplateRange({ label, value, min, max, step, format, onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
}) {
  const formatted = format(value);
  return (
    <label className="template-detail-range">
      <span>{label}</span>
      <input
        type="range"
        aria-valuetext={formatted}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
      <output aria-hidden="true">{formatted}</output>
    </label>
  );
}

export function TemplateCardRadius({ value, onChange }: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <TemplateRange
      label="Скругление карточки"
      value={value}
      min={8}
      max={28}
      step={1}
      format={(radius) => `${radius} px`}
      onChange={onChange}
    />
  );
}

export function TemplateCheckbox({ label, checked, onChange }: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="template-detail-checkbox">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function TemplateReset({ onReset }: { onReset: () => void }) {
  return <button type="button" className="template-detail-reset" onClick={onReset}>Сбросить</button>;
}

export function TemplateSizePreviews<T extends string>({ sizes, render }: {
  sizes: readonly T[];
  render: (size: T) => ReactNode;
}) {
  return (
    <div className="template-size-previews">
      {sizes.map((size) => (
        <figure key={size} data-size={size}>
          <figcaption>{size.toUpperCase()}</figcaption>
          <div className="template-size-preview" role="region" aria-label={`Размер ${size.toUpperCase()}`} tabIndex={0}>
            {render(size)}
          </div>
        </figure>
      ))}
    </div>
  );
}
