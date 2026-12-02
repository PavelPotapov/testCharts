import { TemplateCodeExample } from '../TemplateCodeExample';
import source from './demo-external.tsx?raw';

const example = source.replace("'./RangeScaleCard'", "'./src/scale/RangeScaleCard'").trim();

export function RangeScaleUsage() {
  return (
    <TemplateCodeExample title="Пример со своими данными" source={example}>
      <p>
        Укажите номер месяца от 1 до 12 в <code>months[].month</code> и значение
        в <code>months[].value</code>. Значение <code>null</code> оставляет разрыв в линии.
      </p>
      <p>
        Здесь к ноябрю время ответа составляет 42,45 мс. Это на 0,25 мс больше, чем в октябре,
        и на 0,65 мс больше, чем в январе.
      </p>
    </TemplateCodeExample>
  );
}
