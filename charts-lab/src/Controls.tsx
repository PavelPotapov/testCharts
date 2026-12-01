import {
  donutLooks,
  initialSettings,
  type DonutLook,
  type Kind,
  type Settings,
} from './catalog';
import { settingOptions } from './settingOptions';
import { chartPalette } from './chartPalette';
import { PaintRow } from './PaintRow';
import { chartThemes } from '@chart-lab/charts/theme';
import { sddsSource, tableSource } from './palette';

// Три направления вида столбцов по примерам дизайнера 24.11
const barDirections: [string, Partial<Settings>][] = [
  [
    'Фокус',
    {
      showPlan: false,
      barFocus: 'last',
      labelChip: true,
      targetValue: 70,
      yVisible: false,
      grid: false,
      corners: 'all',
      barFill: 70,
      radius: 8,
      legendPosition: 'hidden',
      barTable: true,
    },
  ],
  [
    'План позади',
    {
      barMode: 'overlap',
      planFill: 'hatch',
      barFocus: 'last',
      muteOthers: false,
      labelChip: true,
      barFill: 62,
      frontWidth: 0.56,
      radius: 8,
      legendPosition: 'top',
      barTable: true,
    },
  ],
  [
    'Рядом',
    {
      barMode: 'grouped',
      planFill: 'light',
      barFocus: 'last',
      muteOthers: false,
      labelChip: true,
      barFill: 64,
      barGap: 3,
      radius: 8,
      legendPosition: 'top',
      barTable: true,
    },
  ],
];

type Props = {
  kind: Kind;
  settings: Settings;
  onChange: (s: Settings) => void;
};
type Keys<T> = {
  [K in keyof Settings]: Settings[K] extends T ? K : never;
}[keyof Settings];

export function Controls({ kind, settings: s, onChange }: Props) {
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    onChange({ ...s, [key]: value });
  const range = (
    key: Keys<number>,
    label: string,
    min: number,
    max: number,
    unit = '',
    step = 1
  ) => (
    <label className="range" htmlFor={'range-' + key}>
      <span>
        {label}
        <output htmlFor={'range-' + key}>
          {s[key]}
          {unit}
        </output>
      </span>
      <input
        id={'range-' + key}
        type="range"
        min={min}
        max={max}
        step={step}
        value={s[key]}
        onChange={(e) => set(key, Number(e.target.value))}
      />
    </label>
  );
  const toggle = (key: Keys<boolean>, label: string) => (
    <label className="toggle">
      {label}
      <input
        type="checkbox"
        checked={s[key]}
        onChange={(e) => set(key, e.target.checked)}
      />
    </label>
  );
  const select = <K extends Keys<string>>(
    key: K,
    label: string,
    options: [Settings[K], string][]
  ) => (
    <div className="choice">
      <label htmlFor={'choice-' + key}>{label}</label>
      <select
        id={'choice-' + key}
        value={s[key]}
        onChange={(e) => set(key, e.target.value as Settings[K])}
      >
        {options.map(([v, name]) => (
          <option key={v} value={v}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
  const palette = chartPalette(kind, s);
  const theme = chartThemes[s.theme];
  const hasMarkers = ['line', 'area', 'radar', 'composed'].includes(kind);
  const cartesian = ['line', 'area', 'bar', 'scatter', 'composed'].includes(
    kind
  );
  const hasGrid = cartesian || kind === 'radar';
  const details = [
    {
      key: 'tooltipBackground',
      label: 'Фон карточки подсказки',
      path: 'tooltip.contentStyle.background',
      paint: theme.tooltip?.contentStyle?.background,
    },
    {
      key: 'cursorStroke',
      label: 'Пунктир при наведении',
      path: 'cursor.stroke',
      paint: theme.cursor?.stroke,
    },
    {
      key: 'cursorFill',
      label: 'Полоса при наведении',
      path: 'cursor.fill',
      paint: theme.cursor?.fill,
    },
    {
      key: 'gridStroke',
      label: 'Линии сетки',
      path: 'grid.stroke',
      paint: theme.grid?.stroke,
    },
  ] as const;
  const hasSeries = ['line', 'area', 'bar', 'radar', 'composed'].includes(kind);
  const emptyPie = kind === 'pie' && s.pieEmpty;
  // Кольцо в лаборатории только в раскладках карточки: они считают кольцо от
  // высоты карточки, проценты радиусов и зазор в градусах там не действуют,
  // вместо них толщина и зазор в пикселях.
  const cardPie = kind === 'pie';
  // Простые графики: свой вид по умолчанию, карточки 250 и 510 px, текущий месяц
  const simple = ['line', 'area', 'bar', 'composed'].includes(kind);
  return (
    <aside className="panel controls">
      <header>
        <h2>Параметры</h2>
        {/* Вид по умолчанию это вид дизайн-системы: все настройки как при первом открытии */}
        <button
          className="text"
          onClick={() => onChange({ ...initialSettings(kind), theme: s.theme })}
        >
          Вернуть вид по умолчанию
        </button>
      </header>
      {kind === 'pie' && !emptyPie && (
        <fieldset>
          <legend>Кольцо</legend>
          <div className="choice">
            <label htmlFor="choice-donutLook">Направление</label>
            <select
              id="choice-donutLook"
              value={s.donutLook}
              onChange={(e) => {
                const look = e.target.value as DonutLook;
                onChange({ ...s, ...donutLooks[look].settings, donutLook: look });
              }}
            >
              {settingOptions.donutLook.map(([look, label]) => (
                <option key={look} value={look}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <p className="control-note">{donutLooks[s.donutLook].note}</p>
          {toggle('donutCompare', 'Четыре выбранных рядом')}
          {select('donutCard', 'Ширина', settingOptions.donutCard)}
          {select('donutData', 'Данные', settingOptions.donutData)}
          {range('donutMax', 'Долей вместе с «Прочим»', 3, 7)}
          {select('donutTone', 'Цвета долей', settingOptions.donutTone)}
          {select('donutLayout', 'Раскладка', settingOptions.donutLayout)}
          {range('donutThick', 'Толщина кольца', 6, 32, ' px')}
          {range('donutSpacing', 'Зазор между долями', 0, 12, ' px')}
        </fieldset>
      )}
      {simple && (
        <fieldset>
          <legend>Карточка</legend>
          {select('cardWidth', 'Ширина', settingOptions.cardWidth)}
          {select('currentMonth', 'Текущий месяц', settingOptions.currentMonth)}
          {select('planTone', 'Цвет плана', settingOptions.planTone)}
          {toggle('planCompare', 'Все цвета плана рядом')}
        </fieldset>
      )}
      {kind === 'bar' && (
        <fieldset>
          <legend>Направление</legend>
          <div className="series-filters">
            {barDirections.map(([name, preset]) => (
              <button
                key={name}
                type="button"
                className="text"
                onClick={() =>
                  onChange({ ...initialSettings(kind), ...preset, theme: s.theme })
                }
              >
                {name}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend>Геометрия</legend>
        {['line', 'area', 'radar', 'treemap', 'composed'].includes(kind) &&
          range(
            'width',
            kind === 'treemap' ? 'Граница ячейки' : 'Толщина линии',
            1,
            8,
            ' px'
          )}
        {['line', 'area', 'composed'].includes(kind) &&
          select('curve', 'Кривая', settingOptions.curve)}
        {hasMarkers && (
          <>{select('dash', 'Штрих «План»', settingOptions.dash)}</>
        )}
        {kind === 'composed' &&
          range('barSize', 'Ширина столбца', 4, 32, ' px')}
        {kind === 'radial' && (
          <>
            {range('sweep', 'Размах дуги', 90, 360, '°', 15)}
            {range('barSize', 'Толщина полосы', 4, 24, ' px')}
            {toggle('track', 'Дорожка цели')}
          </>
        )}
        {kind === 'funnel' && (
          <>
            {toggle('funnelLabels', 'Подписи этапов')}
            {toggle('reversed', 'Развернуть воронку')}
            {select('tip', 'Последний этап', settingOptions.tip)}
          </>
        )}
        {['area', 'radar', 'scatter'].includes(kind) &&
          range('opacity', 'Плотность заливки', 0, 1, '', 0.05)}
        {['bar', 'area'].includes(kind) &&
          (kind === 'area' || s.barMode === 'grouped') &&
          toggle('stacked', 'Накопление')}
        {kind === 'bar' && (
          <>
            {select('barMode', 'Раскладка', settingOptions.barMode)}
            {range('barFill', 'Ширина в категории, 0 = в px', 0, 90, '%', 2)}
            {s.barFill === 0 &&
              range('barSize', 'Ширина столбца', 4, 48, ' px')}
            {s.barMode === 'overlap' &&
              range('frontWidth', 'Ширина первого ряда', 0.3, 1, '', 0.02)}
            {['stacked', 'percent'].includes(s.barMode) &&
              range('segmentGap', 'Зазор между частями', 0, 6, ' px')}
            {range('radius', 'Скругление', 0, 16, ' px')}
            {select('corners', 'Скруглять', settingOptions.corners)}
            {s.barData !== 'structure' &&
              select('planFill', 'Заливка «План»', settingOptions.planFill)}
            {toggle('horizontal', 'Горизонтально')}
          </>
        )}
        {kind === 'radar' &&
          select('gridType', 'Форма сетки', settingOptions.gridType)}
        {kind === 'scatter' && (
          <>
            {select('shape', 'Маркер', settingOptions.shape)}
            {range('maxArea', 'Площадь маркера', 100, 900, ' px²', 10)}
          </>
        )}
        {kind === 'treemap' &&
          range('ratio', 'Пропорция ячеек', 0.5, 4, '', 0.1)}
        {kind === 'area' && (
          <>
            {toggle('gradient', 'Градиент заливки')}
            {!s.stacked &&
              select('areaBase', 'Основание области', settingOptions.areaBase)}
          </>
        )}
        {[
          'line',
          'area',
          'bar',
          'composed',
          'scatter',
          'radar',
          'radial',
          'pie',
        ].includes(kind) &&
          !emptyPie &&
          !cardPie &&
          toggle('valueLabels', 'Подписи значений')}
        {kind === 'bar' && (
          <>
            {s.barMode === 'grouped' &&
              range('barGap', 'Зазор внутри группы', 0, 24, ' px')}
            {range('minSize', 'Минимальная длина', 0, 12, ' px')}
            {toggle('barTrack', 'Фон столбцов')}
            {s.barMode !== 'percent' &&
              range('targetValue', 'Линия плана, 0 = нет', 0, 120, '', 5)}
          </>
        )}
        {kind === 'composed' &&
          range('radius', 'Скругление столбцов', 0, 16, ' px')}
        {((kind === 'pie' && !emptyPie) || kind === 'radial') && (
          <>
            {range(
              'cornerRadius',
              kind === 'pie'
                ? 'Скругление углов секторов'
                : 'Скругление концов дуги',
              0,
              32,
              ' px'
            )}
            {kind === 'radial' &&
              range('outerRadius', 'Внешний радиус', 1 + s.innerRadius, 100, '%')}
          </>
        )}
        {kind === 'funnel' &&
          range('borderWidth', 'Толщина обводки', 0, 8, ' px')}
        {kind === 'radial' && (
          <>
            {range('startAngle', 'Начальный угол', 0, 360, '°')}
            {range(
              'innerRadius',
              'Внутренний радиус',
              0,
              s.outerRadius - 1,
              '%'
            )}
          </>
        )}
        {kind === 'radar' && (
          <>
            {range('outerRadius', 'Радиус профиля', 40, 90, '%')}
            {range('startAngle', 'Начальный угол', 0, 360, '°')}
            {range('scaleMax', 'Верхняя граница шкалы', 90, 200, '', 5)}
            {s.grid && toggle('spokes', 'Лучи сетки')}
          </>
        )}
        {kind === 'scatter' && (
          <>
            {range('minArea', 'Минимальная площадь', 4, 90, ' px²')}
            {select(
              'connection',
              'Соединение точек',
              settingOptions.connection
            )}
          </>
        )}
        {kind === 'treemap' && (
          <>
            {range('cornerRadius', 'Скругление плиток', 0, 24, ' px')}
            {toggle('tileLabels', 'Подписи плиток')}
            {s.tileLabels &&
              range(
                'labelMinWidth',
                'Ширина плитки для подписи',
                45,
                180,
                ' px',
                5
              )}
          </>
        )}
        {kind === 'funnel' && s.funnelLabels && (
          <>
            {select(
              'labelPosition',
              'Положение подписей',
              settingOptions.labelPosition
            )}
            {select('labelField', 'Текст подписи', settingOptions.labelField)}
          </>
        )}
        {((kind === 'treemap' && s.tileLabels) ||
          (kind === 'funnel' && s.funnelLabels)) &&
          range('fontSize', 'Размер подписи', 10, 22, ' px')}
        {range('height', 'Высота графика', 220, 440, ' px', 10)}
        {!['treemap', 'pie', 'radial', 'funnel'].includes(kind) &&
          toggle('grid', 'Сетка')}
      </fieldset>
      <>
        {hasMarkers && (
          <fieldset>
            <legend>Точки и наведение</legend>
            {select('dotShape', 'Форма точки', settingOptions.dotShape)}
            {select(
              'activeDotAppearance',
              'Появление точки',
              settingOptions.activeDotAppearance
            )}
            {s.motion &&
              s.activeRadius > 0 &&
              s.activeDotAppearance !== 'none' &&
              range(
                'activeDotDuration',
                'Длительность эффекта точки',
                100,
                1000,
                ' мс',
                50
              )}
            {range('activeRadius', 'Радиус при наведении', 0, 12, ' px')}
            {toggle('dots', 'Маркеры точек')}
            {kind === 'line' &&
              !s.dots &&
              toggle('lastDot', 'Точка на последнем значении')}
            {s.dots && (
              <>
                {range('dotRadius', 'Радиус точки', 1, 8, ' px')}
                {toggle('hollowDots', 'Полые точки')}
              </>
            )}
          </fieldset>
        )}
        {kind === 'bar' && (
          <fieldset>
            <legend>Выделение</legend>
            {select('barFocus', 'Выделенный столбец', settingOptions.barFocus)}
            {s.barFocus !== 'none' && (
              <>
                {toggle('muteOthers', 'Приглушать остальные')}
                {s.muteOthers &&
                  range('mutedOpacity', 'Насыщенность остальных', 0.08, 0.6, '', 0.02)}
                {toggle('labelChip', 'Подпись выбранного жирным голубым')}
              </>
            )}
          </fieldset>
        )}
        {/* У кольца легенды и подсказки Recharts нет: список и плашка в раскладке карточки */}
        {!cardPie && (
        <fieldset>
          <legend>Легенда и подсказка</legend>
          {select('legendPosition', 'Легенда', settingOptions.legendPosition)}
          {toggle('tooltipEnabled', 'Показывать подсказку')}
          {s.tooltipEnabled && (
            <>
              {select('trigger', 'Открывать подсказку', settingOptions.trigger)}
              {select(
                'tooltipPosition',
                'Положение подсказки',
                settingOptions.tooltipPosition
              )}
              {select(
                'tooltipAppearance',
                'Появление подсказки',
                settingOptions.tooltipAppearance
              )}
              {s.tooltipPosition === 'follow' &&
                toggle('tooltipSmooth', 'Плавное движение за курсором')}
              {s.motion &&
                (s.tooltipAppearance !== 'none' ||
                  (s.tooltipPosition === 'follow' && s.tooltipSmooth)) &&
                range(
                  'tooltipDuration',
                  'Длительность эффекта подсказки',
                  100,
                  1000,
                  ' мс',
                  50
                )}
              {s.tooltipPosition === 'follow' &&
                range('offset', 'Отступ от курсора', 0, 32, ' px')}
              {/* Единица в подсказке есть всегда, выбор только про отклонение от плана */}
              {kind !== 'scatter' &&
                kind !== 'radial' &&
                hasSeries &&
                select(
                  'tooltipKind',
                  'Содержимое подсказки',
                  settingOptions.tooltipKind.filter(([value]) => value !== 'standard')
                )}
              {kind === 'bar' &&
                toggle('sharedTip', 'Сравнивать столбцы категории')}
            </>
          )}
        </fieldset>
        )}
      </>
      {!cardPie && (
      <fieldset className="line-detail-colors">
        <legend>
          {hasGrid ? 'Цвета подсказки и сетки' : 'Цвет подсказки'}
        </legend>
        <dl className="palette-list">
          {details.map(
            ({ key, label, path, paint }) =>
              (key !== 'gridStroke' || hasGrid) &&
              (key !== 'cursorStroke' ||
                ['area', 'composed', 'line', 'scatter'].includes(kind)) &&
              (key !== 'cursorFill' || kind === 'bar') &&
              typeof paint === 'string' && (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>
                    <PaintRow
                      theme={s.theme}
                      paint={s[key] || paint}
                      label={label}
                      onChange={(value) => set(key, value)}
                    />
                    <code className="paint-path">chartTheme.{path}</code>
                    {s[key] && (
                      <button
                        type="button"
                        className="text"
                        onClick={() => set(key, '')}
                        aria-label={'Вернуть токен · ' + label}
                      >
                        Вернуть токен
                      </button>
                    )}
                  </dd>
                </div>
              )
          )}
        </dl>
      </fieldset>
      )}
      {hasSeries && (
        <fieldset>
          <legend>Видимые серии</legend>
          <div className="series-filters">
            {(['actual', 'plan'] as const).map((key) => {
              const actual = key === 'actual';
              const checked = actual ? s.showActual : s.showPlan;
              const other = actual ? s.showPlan : s.showActual;
              const swatch = palette[actual ? 0 : 1].paint;
              return (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={checked && !other}
                    onChange={(e) =>
                      set(actual ? 'showActual' : 'showPlan', e.target.checked)
                    }
                  />
                  <i style={{ background: swatch }} aria-hidden="true" />
                  {actual ? 'Факт' : 'План'}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend>Палитра SDDS</legend>
        {kind === 'line' && toggle('lineOverride', 'Свой цвет «Факт»')}
        <dl className="palette-list">
          {palette.map(({ label, paint, outline, edit }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <PaintRow
                  paint={paint}
                  label={label}
                  theme={s.theme}
                  onChange={edit ? (value) => set(edit, value) : undefined}
                />
              </dd>
              {outline && outline !== paint && (
                <>
                  <dt className="paint-outline">Контур · {label}</dt>
                  <dd>
                    <PaintRow paint={outline} label={label} theme={s.theme} />
                  </dd>
                </>
              )}
            </div>
          ))}
        </dl>
        <p className="control-note palette-sources">
          <a href={sddsSource}>Токены SDDS 0.2.1</a>
          <a href={tableSource}>Цвета таблицы</a>
        </p>
      </fieldset>
      {['line', 'area', 'bar', 'pie'].includes(kind) && (
        <fieldset>
          <legend>Данные</legend>
          {(kind === 'line' || kind === 'area') && (
            <>
              {select('period', 'Период', settingOptions.period)}
              {toggle('lineMissing', 'Пропуск в июне')}
              {s.lineMissing &&
                toggle('connectNulls', 'Соединить через пропуск')}
            </>
          )}
          {kind === 'bar' && (
            <>
              {select('barData', 'Данные', settingOptions.barData)}
              {s.barData === 'monthly' && toggle('barMixed', 'Смешанные знаки')}
              {select('barSort', 'Порядок', settingOptions.barSort)}
              {toggle('barTable', 'Таблица под графиком')}
            </>
          )}
          {kind === 'pie' && toggle('pieEmpty', 'Все доли равны нулю')}
        </fieldset>
      )}
      {cartesian && (
        <fieldset>
          <legend>Оси и сетка</legend>
          {toggle('xVisible', 'Показывать ось X')}
          {toggle('yVisible', 'Показывать ось Y')}
          {s.xVisible && (
            <>
              {select('xSide', 'Положение оси X', settingOptions.xSide)}
              {range('xAngle', 'Наклон подписей X', -60, 60, '°', 5)}
            </>
          )}
          {s.yVisible &&
            select('ySide', 'Положение оси Y', settingOptions.ySide)}
          {toggle('reverseX', 'Обратный порядок X')}
          {toggle('reverseY', 'Обратный порядок Y')}
          {(s.xVisible || s.yVisible) &&
            range('axisFont', 'Шрифт шкал', 9, 18, ' px')}
          {s.grid && (
            <>
              {select(
                'gridDirection',
                'Линии сетки',
                settingOptions.gridDirection
              )}
              {select('gridPattern', 'Штрих сетки', settingOptions.gridPattern)}
              {range('gridWidth', 'Толщина сетки', 1, 4, ' px')}
              {simple && (
                <>
                  {range('gridOpacity', 'Насыщенность сетки', 0.05, 1, '', 0.05)}
                  {s.gridDirection === 'soft' &&
                    range('gridEvery', 'Вертикальные линии через, мес.', 1, 6)}
                  {range('gridMinWidth', 'Сетка в графике шире, px', 0, 600, '', 10)}
                </>
              )}
            </>
          )}
        </fieldset>
      )}
      {!emptyPie && (
        <fieldset>
          <legend>Движение</legend>
          {toggle('motion', 'Анимация')}
          {s.motion && (
            <>
              {range('delay', 'Задержка запуска', 0, 1200, ' мс', 50)}
              {range('duration', 'Длительность', 150, 1800, ' мс', 50)}
              {select('easing', 'Переход', settingOptions.easing)}
              {kind === 'line' && (
                <p className="control-note">
                  При сдвиге периода точки сопоставляются по <code>id</code>.
                  Учитывается системная настройка сокращения движения.
                </p>
              )}
            </>
          )}
        </fieldset>
      )}
    </aside>
  );
}
