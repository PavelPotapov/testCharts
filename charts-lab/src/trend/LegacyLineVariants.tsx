import { lazy, Suspense } from 'react';
import type { ThemeName } from '@chart-lab/charts/theme';
import { lineVariantOptions, type LineVariantOption } from '../line/variant-options';
import { useTrendSamples } from './sample-settings';

const options = Object.values(lineVariantOptions);

const LegacyLinePreview = lazy(async () => {
  const [{ initialLook, variants }] = await Promise.all([
    import('../line/variants'),
    import('../line/line.css'),
  ]);
  return {
    default: function LegacyLinePreview({ variant, theme }: { variant: LineVariantOption; theme: ThemeName }) {
      const selected = variants.find(({ id }) => id === variant);
      if (!selected) return null;
      return <selected.Card look={{ ...initialLook, theme }} wide={false} />;
    },
  };
});

export default function LegacyLineVariants({ theme }: { theme: ThemeName }) {
  const { legacyVariant, setLegacyVariant } = useTrendSamples();
  const selected = options.find(({ id }) => id === legacyVariant);
  return (
    <div className="template-example">
      <h3>Варианты линий</h3>
      <label className="template-variant">
        <span>Вариант</span>
        <select
          aria-label="Варианты линий — вариант"
          value={legacyVariant}
          onChange={(event) => setLegacyVariant(options.find(({ id }) => id === event.target.value)?.id ?? '')}
        >
          <option value="">Выберите вариант</option>
          {options.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
      </label>
      {selected && (
        <div
          className={'template-sample template-plan-sample lv' + (theme === 'dark' ? ' dark' : '')}
          role="region"
          aria-label={selected.name}
          tabIndex={0}
        >
          <Suspense fallback={<p role="status">Загрузка графика…</p>}>
            <LegacyLinePreview key={legacyVariant} variant={selected.id} theme={theme} />
          </Suspense>
        </div>
      )}
      <div className="template-actions">
        <a href="#templates-line">Размеры и настройки линий</a>
      </div>
    </div>
  );
}
