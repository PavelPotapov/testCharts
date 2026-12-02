import { TemplateCodeExample } from '../TemplateCodeExample';
import source from './demo-external.tsx?raw';

const example = source.replace("'./EndLabelsCard'", "'./src/ends/EndLabelsCard'").trim();

export function EndLabelsUsage() {
  return (
    <TemplateCodeExample title="Пример со своими данными" source={example}>
      <p>
        Передайте подписи периодов в <code>periods</code> и значения каждого ряда в том же порядке
        в <code>series[].values</code>. У каждого ряда должен быть свой стабильный <code>id</code>.
        Значение <code>null</code> оставляет разрыв в линии.
      </p>
      <p>
        Карточка показывает значение за последний период и сравнивает его с первым. Итог доступен,
        когда за нужный период есть значения всех рядов. Для доли выбранного ряда значения должны
        быть неотрицательными, а их сумма должна быть больше нуля.
      </p>
    </TemplateCodeExample>
  );
}
