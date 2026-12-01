import { useState } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import type { FocusCell } from './FocusScreen';
import FocusScreenDemo from './demo';

export default function TemplateFocus({ theme }: { theme: ThemeName }) {
  const [cell, setCell] = useState<FocusCell>(240);
  return (
    <div className="template-focus">
      <label className="template-focus-cell">
        <span>Размер ячейки</span>
        <select value={cell} onChange={(event) => setCell(event.target.value === '250' ? 250 : 240)}>
          <option value={240}>240 × 240 px (Pixso)</option>
          <option value={250}>250 × 250 px (гайд)</option>
        </select>
      </label>
      <div className="template-focus-preview" role="region" aria-label="Виджеты дашборда" tabIndex={0}>
        <FocusScreenDemo theme={theme} cell={cell} />
      </div>
    </div>
  );
}
