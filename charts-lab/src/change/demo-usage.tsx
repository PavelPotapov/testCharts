import { TemplateCodeExample } from '../TemplateCodeExample';
import source from './demo-external.tsx?raw';

const example = source.replace("'./BaselineChangeCard'", "'./src/change/BaselineChangeCard'").trim();

export function BaselineChangeUsage() {
  return (
    <TemplateCodeExample title="Пример со своими данными" source={example}>
      <p>
        Укажите месяц от 1 до 12 в <code>months[].month</code>, значение показателя
        в <code>months[].value</code> и отчётный месяц в <code>currentMonth</code>.
        Значение <code>null</code> оставляет разрыв в линии.
      </p>
      <p>
        Здесь к ноябрю показатель вырос с −20 до 10 млн ₽. Изменение к январю составляет
        +30 млн ₽, или 150% от модуля январского значения.
      </p>
    </TemplateCodeExample>
  );
}
