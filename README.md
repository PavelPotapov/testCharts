# Исследование библиотек графиков

[Интерактивный стенд Recharts](https://pavelpotapov.github.io/testCharts/) · [Исследование кастомизации и API](charts-lab/RESEARCH.md) · [Запуск и проверка размера импорта](charts-lab/README.md)

Проект для сравнения размеров бандлов трех библиотек графиков:
- **Recharts**
- **Nivo**
- **Ant Design Charts**

## Как дорабатывать шаблоны

[Все шаблоны](https://pavelpotapov.github.io/testCharts/#templates) · [Динамика](https://pavelpotapov.github.io/testCharts/#templates-trend) · [Факт и план](https://pavelpotapov.github.io/testCharts/#templates-plan) · [Состав целого](https://pavelpotapov.github.io/testCharts/#templates-structure) · [Показатели KPI](https://pavelpotapov.github.io/testCharts/#templates-indicators) · [В фокусе](https://pavelpotapov.github.io/testCharts/#templates-focus)

Галерею и разделы собирает [`Templates.tsx`](charts-lab/src/Templates.tsx), маршруты страниц настроек зарегистрированы в [`main.tsx`](charts-lab/src/main.tsx). Правила работы с проектом собраны в [`AGENTS.md`](AGENTS.md).

| Шаблон | Карточка в галерее | Компонент | Демо-данные | Страница настроек |
| --- | --- | --- | --- | --- |
| Сравнение двух рядов | [`TemplateTrendPair`](charts-lab/src/trend/TemplateTrendPair.tsx) | [`TrendPairCard`](charts-lab/src/trend/TrendPairCard.tsx) | [`trend/demo-data.ts`](charts-lab/src/trend/demo-data.ts) | [`TrendPairDetails`](charts-lab/src/trend/TrendPairDetails.tsx) |
| Подписи у концов линий | [`TemplateLineVariants`](charts-lab/src/trend/TemplateLineVariants.tsx) | [`EndLabelsCard`](charts-lab/src/ends/EndLabelsCard.tsx) | [`ends/demo-data.ts`](charts-lab/src/ends/demo-data.ts), [пример со своими данными](charts-lab/src/ends/demo-external.tsx) | [`LineVariantDetails`](charts-lab/src/trend/LineVariantDetails.tsx) |
| Изменение от начала года | [`TemplateLineVariants`](charts-lab/src/trend/TemplateLineVariants.tsx) | [`BaselineChangeCard`](charts-lab/src/change/BaselineChangeCard.tsx) | [`change/demo-data.ts`](charts-lab/src/change/demo-data.ts), [пример со своими данными](charts-lab/src/change/demo-external.tsx) | [`LineVariantDetails`](charts-lab/src/trend/LineVariantDetails.tsx) |
| Шкала по данным | [`TemplateLineVariants`](charts-lab/src/trend/TemplateLineVariants.tsx) | [`RangeScaleCard`](charts-lab/src/scale/RangeScaleCard.tsx) | [`scale/demo-data.ts`](charts-lab/src/scale/demo-data.ts), [пример со своими данными](charts-lab/src/scale/demo-external.tsx) | [`LineVariantDetails`](charts-lab/src/trend/LineVariantDetails.tsx) |
| Прогноз пунктиром | [`TemplateLineVariants`](charts-lab/src/trend/TemplateLineVariants.tsx) | [`ForecastCard`](charts-lab/src/forecast/ForecastCard.tsx) через [`ForecastExample`](charts-lab/src/forecast/ForecastExample.tsx) | [`forecast/demo-data.ts`](charts-lab/src/forecast/demo-data.ts), [внешний прогноз](charts-lab/src/forecast/demo-provided.tsx) | [`LineVariantDetails`](charts-lab/src/trend/LineVariantDetails.tsx) |
| Факт по периодам и общий план | [`TemplatePeriodPlan`](charts-lab/src/period-plan/TemplatePeriodPlan.tsx) | [`PeriodPlanCard`](charts-lab/charts/period-plan.tsx) · `@chart-lab/charts/period-plan` | [`period-plan/demo-data.ts`](charts-lab/src/period-plan/demo-data.ts) | [`PeriodPlanDetails`](charts-lab/src/period-plan/PeriodPlanDetails.tsx) |
| Отклонение от темпа и разрыв с планом | [`TemplateArea`](charts-lab/src/area/TemplateArea.tsx) | [`PaceAreaCard` и `GapAreaCard`](charts-lab/src/area/AreaPlanCard.tsx) | [`area/demo-data.ts`](charts-lab/src/area/demo-data.ts) | [`area/main.tsx`](charts-lab/src/area/main.tsx) |
| Кольцо и полосы долей | [`TemplateComposition`](charts-lab/src/composition/TemplateComposition.tsx) | [`CompositionRingCard`](charts-lab/src/composition/CompositionRingCard.tsx), [`CompositionSharesCard`](charts-lab/src/composition/CompositionSharesCard.tsx) | [`composition/demo-data.ts`](charts-lab/src/composition/demo-data.ts) | [`CompositionDetails`](charts-lab/src/composition/CompositionDetails.tsx) |
| Число, изменение, мини-график и выполнение плана | [`TemplateKpis`](charts-lab/src/kpi/TemplateKpis.tsx) | [`KpiCard`](charts-lab/charts/kpi.tsx) через [`KpiPreview`](charts-lab/src/kpi/KpiPreview.tsx) | [`kpi/demo-data.ts`](charts-lab/src/kpi/demo-data.ts) | [`KpiDetails`](charts-lab/src/kpi/KpiDetails.tsx) |

Чтобы добавить пример существующего шаблона, добавьте набор в файл демо-данных и зарегистрируйте его в списке вариантов «Данные», который используют галерея и страница настроек. Общий вид и поведение меняйте в компоненте карточки и его стилях. Настройки, относящиеся только к предпросмотру, добавляйте на странице настроек.

Для «Изменения от начала года» импортируйте `BaselineChangeCard` и тип `BaselineChangeData` из `./src/change/BaselineChangeCard` в стенде `charts-lab`. Передайте `title`, `year`, `unit`, `label` и месячные значения `months` в виде пар `{ month, value }`. `currentMonth` задаёт отчётный месяц, а базой сравнения служит январь. В примере «Операционный результат» значение выросло с −20 млн ₽ в январе до 10 млн ₽ в ноябре, то есть на +30 млн ₽, или 150% от модуля январского значения. [Контракт и правила расчёта](charts-lab/README.md#изменение-от-начала-года)

Для «Шкалы по данным» импортируйте `RangeScaleCard` и тип `RangeScaleData` из `./src/scale/RangeScaleCard` в стенде `charts-lab`. Карточка строит шкалу по минимуму и максимуму с января по отчётный месяц. Пример «Время ответа» показывает дробные значения в миллисекундах и разрыв в июне. [Свойства карточки и пример TSX](charts-lab/README.md#шкала-по-данным)

Дашборд «В фокусе» собирает те же компоненты в сетку [`FocusScreen`](charts-lab/src/focus-screen/FocusScreen.tsx). Состав, порядок и параметры виджетов задаёт [`focus-screen/demo.tsx`](charts-lab/src/focus-screen/demo.tsx). По умолчанию ячейка 250 × 250 px, зазор 10 px, два XS занимают один слот S. Режим 240 px с зазором 12 px позволяет сравнить раскладку с исходным макетом. [Экран «В фокусе»](https://pavelpotapov.github.io/testCharts/#templates-focus)

Мозаика `TreemapCard` доступна в «Составе целого» и на дашборде в размере M. Она использует модель данных кольца и полос долей. [Размер и настройки мозаики](https://pavelpotapov.github.io/testCharts/#templates-composition-mosaic)

Начинайте новую задачу с ветки от свежего `main`. Из корня репозитория выполните `git fetch origin` и `git switch -c codex/template-example origin/main`, подставив имя своей ветки. Запустите стенд по [инструкции лаборатории](charts-lab/README.md#локальный-запуск). Проверьте карточку в галерее и на странице настроек во всех доступных размерах и обеих темах. Переключите данные, измените настройки и вернитесь в галерею. Если компонент есть в «В фокусе», проверьте его и там при ячейках 240 и 250 px. Из `charts-lab` выполните `pnpm build`, а при правках расчётов также `pnpm test:model`.

## Структура проекта

```
├── recharts-project/     # Проект с Recharts (workspace)
├── nivo-project/         # Проект с Nivo (workspace)
├── ant-charts-project/   # Проект с Ant Design Charts (workspace)
├── package.json          # Корневой package.json с workspaces и общими зависимостями
└── compare-bundles.js    # Скрипт для сравнения размеров
```

**Структура зависимостей:**
- Общие зависимости (React, Vite, TypeScript) - в корневом `package.json`
- Специфичные библиотеки графиков - в `package.json` каждого workspace
- Общие зависимости объявлены как `peerDependencies` в подпроектах

## Установка и запуск

Проект использует npm workspaces (монорепозиторий). Все общие зависимости (React, Vite, TypeScript) установлены в корне, специфичные библиотеки графиков - в каждом подпроекте.

### 1. Установка зависимостей

**Одна команда для всех проектов:**

```bash
npm install
```

Или используйте явную команду:

```bash
npm run install:all
```

Эта команда установит все зависимости (общие в корне, специфичные в каждом workspace) для всех трех проектов одновременно.

### 2. Сборка всех проектов

**Вариант 1: Сборка всех проектов одной командой (рекомендуется)**

```bash
npm run build:all
```

**Вариант 2: Сборка по отдельности**

```bash
npm run build:recharts
npm run build:nivo
npm run build:ant
```

Или вручную:
```bash
cd recharts-project && npm run build && cd ..
cd nivo-project && npm run build && cd ..
cd ant-charts-project && npm run build && cd ..
```

### 3. Сравнение размеров бандлов

После сборки всех проектов запустите скрипт сравнения:

```bash
npm run compare
```

Или напрямую:
```bash
node compare-bundles.js
```

Скрипт покажет таблицу с размерами бандлов для каждого проекта.

## Разработка

Для запуска в режиме разработки:

```bash
# Из корня проекта
npm run dev -w recharts-project
npm run dev -w nivo-project
npm run dev -w ant-charts-project

# Или из папки проекта
cd recharts-project  # или nivo-project, или ant-charts-project
npm run dev
```

## Что включено в каждый проект

- **Bar Chart** - пример столбчатой диаграммы
- **Line Chart** - пример линейного графика
- Минимальная конфигурация Vite для production сборки

