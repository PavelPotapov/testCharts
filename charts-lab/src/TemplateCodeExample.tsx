import { useId, useState, type ReactNode } from 'react';
import './template-code.css';

export function TemplateCodeExample({ title, source, children }: {
  title: string;
  source: string;
  children: ReactNode;
}) {
  const headingId = useId();
  const [message, setMessage] = useState('');

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(source);
      setMessage('Код скопирован');
    } catch {
      setMessage('Буфер обмена недоступен. Выделите и скопируйте код вручную.');
    }
  }

  return (
    <section className="template-size-section" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {children}
      <div className="template-code-actions">
        <button type="button" className="template-detail-reset" onClick={copyExample}>Скопировать TSX</button>
        <span role="status">{message}</span>
      </div>
      <pre className="template-code-source" tabIndex={0} aria-label="Пример TSX"><code>{source}</code></pre>
    </section>
  );
}
