import { TemplateCodeExample } from '../TemplateCodeExample';
import source from './demo-provided.tsx?raw';

const example = source.replace("'./ForecastCard'", "'./src/forecast/ForecastCard'").trim();

export function ForecastUsage() {
  return (
    <TemplateCodeExample title="Пример с внешним прогнозом" source={example}>
      <p>
        В <code>periods</code> укажите номер месяца от 1 до 12 и план <code>plan</code>.
        Карточка показывает факт <code>actual</code> до месяца <code>currentMonth</code> включительно,
        а прогноз <code>forecast</code> — за последующие месяцы.
      </p>
      <p>
        Для готовых прогнозов укажите <code>forecastMode: 'provided'</code>. Здесь октябрьский прогноз
        пропущен, а ноябрьский план равен нулю. Если опустить <code>forecastMode</code> или выбрать{' '}
        <code>'trend'</code>, карточка рассчитает прогноз по факту за последние шесть месяцев,
        включая текущий. Для расчёта нужен факт за текущий месяц и хотя бы за один месяц в этом интервале.
      </p>
    </TemplateCodeExample>
  );
}
