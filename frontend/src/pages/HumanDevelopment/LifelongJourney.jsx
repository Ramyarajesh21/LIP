import { useLocale } from '../../locale.jsx';
import { useSearchParams } from 'react-router-dom';
import { useLayoutEffect, useState } from 'react';
import content from '../../data/lifelongJourney.json';
import { Blocks, DevelopmentContent, Expandable, Topic } from './DevelopmentContent.jsx';
import s from './LifelongJourney.module.css';

function Timeline({ stages, requested }) {
  const valid = Number.isInteger(requested) && requested >= 1 && requested <= stages.length;
  const [active, setActive] = useState(valid ? requested - 1 : 0);
  useLayoutEffect(() => {
    if (valid) document.getElementById('life-stage')?.scrollIntoView({behavior:'instant'});
  }, [valid, requested]);
  const stage = stages[active];
  return (
    <div className={s.timeline}>
      <div className={s.stages}>
        {stages.map(({ title }, i) => (
          <button type="button" key={i} aria-label={title} aria-pressed={i === active}
            aria-controls="life-stage" onClick={() => setActive(i)}>
            <b>{String(i + 1).padStart(2, '0')}</b>
            <span>{title.split(' – ').at(-1)}</span>
          </button>
        ))}
      </div>
      <div id="life-stage" className={s.panel}>
        <h3 aria-live="polite">{stage.title}</h3>
        <Blocks lines={stage.body} />
      </div>
    </div>
  );
}

export function LifelongJourney() {
  const [params] = useSearchParams();
  const { language: lang } = useLocale();
  const stage = Number(params.get('stage'));
  return (
    <DevelopmentContent key={lang} content={content}>
      {parts => <>
        <Topic section={parts[1]}><Timeline key={stage} requested={stage} stages={parts[1].panels} /></Topic>
        <div className={s.context}>
          <Topic section={parts[2]} />
          <Topic section={parts[3]} />
        </div>
        <Topic section={parts[4]} className={s.learning} />
        {parts.slice(5, 7).map(section => <Expandable key={section.title} section={section} className={s.more} />)}
      </>}
    </DevelopmentContent>
  );
}
