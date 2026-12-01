/// <reference types="vite/client" />
import { useState } from 'react';
import source from './demo-provided.tsx?raw';
import './demo-usage.css';

const example = source.replace("'./ForecastCard'", "'./src/forecast/ForecastCard'").trim();

export function ForecastUsage() {
  const [message, setMessage] = useState('');

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(example);
      setMessage('Код скопирован');
    } catch {
      setMessage('Буфер обмена недоступен. Выделите и скопируйте код вручную.');
    }
  }

  return (
    <section className="template-size-section forecast-usage" aria-labelledby="forecast-usage-heading">
      <h2 id="forecast-usage-heading">Пример с внешним прогнозом</h2>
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
      <div className="forecast-usage-actions">
        <button type="button" className="template-detail-reset" onClick={copyExample}>Скопировать TSX</button>
        <span role="status">{message}</span>
      </div>
      <pre className="forecast-usage-code" tabIndex={0} aria-label="Пример TSX"><code>{example}</code></pre>
    </section>
  );
}
