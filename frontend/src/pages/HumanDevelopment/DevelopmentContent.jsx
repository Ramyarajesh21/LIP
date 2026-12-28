import { useLocale } from '../../locale.jsx';
import { ChevronDown, Languages } from 'lucide-react';
import { useInView } from '../../hooks/useInView.js';
import s from './DevelopmentContent.module.css';

export function Blocks({ lines }) {
  return lines.map((line, i) => Array.isArray(line)
    ? <ul key={i}>{line.map(item => <li key={item}>{item}</li>)}</ul>
    : <p key={i}>{line}</p>);
}

export function Topic({ section, className = '', children }) {
  return (
    <AnimatedTopic section={section} className={className}>{children}</AnimatedTopic>
  );
}

function AnimatedTopic({ section, className = '', children }) {
  const ref = useInView();
  return (
    <section ref={ref} className={`stagger-reveal ${className}`}>
      <h2>{section.title}</h2>
      <Blocks lines={section.body} />
      {children}
      {section.after && <Blocks lines={section.after} />}
    </section>
  );
}

export function Expandable({ section, icon: Icon, className = '' }) {
  const ref = useInView();
  return (
    <details ref={ref} className={`stagger-reveal ${className}`}>
      <summary>
        {Icon && <Icon aria-hidden="true" />}
        <span>{section.title}</span>
        <ChevronDown size={20} aria-hidden="true" />
      </summary>
      <Blocks lines={section.body} />
    </details>
  );
}

export function DevelopmentContent({ content, children }) {
  const { language: lang, setLanguage: setLang } = useLocale();
  const ref = useInView();
  const { title, brand, motto, sections } = content[lang];
  const next = lang === 'en' ? 'ta' : 'en';
  return (
    <article lang={lang} className={s.page}>
      <div className={s.inner}>
        <header ref={ref} className="stagger-reveal">
          <button type="button" lang={next} onClick={() => setLang(next)}>
            <Languages size={18} aria-hidden="true" />{next === 'ta' ? 'தமிழ்' : 'English'}
          </button>
          <h1>{title}</h1>
          <p>{brand}</p>
          {motto && <p>{motto}</p>}
          <Topic section={sections[0]} />
        </header>
        {children(sections)}
        <Topic className={s.closing} section={sections.at(-1)} />
      </div>
    </article>
  );
}
