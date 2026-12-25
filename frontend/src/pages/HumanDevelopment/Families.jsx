import { Sprout, Heart, Users, BookOpen, HandHeart, ShieldCheck, ChevronDown } from 'lucide-react';
import content from '../../data/families.json';
import { DevelopmentContent, Expandable, Topic } from './DevelopmentContent.jsx';
import s from './Families.module.css';

const guidance = [Sprout, Heart, Users, HandHeart, BookOpen, ShieldCheck];

function LearningSession({ section }) {
  const [intro, ...steps] = section.body;
  return (
    <section>
      <h2>{section.title}</h2>
      <p>{intro}</p>
      <div className={s.session}>
        {steps.map((step, i) => {
          const [title, ...lines] = step.split('\n');
          return (
            <details key={i}>
              <summary><span>{title}</span><ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{lines.join('\n')}</p>
            </details>
          );
        })}
      </div>
    </section>
  );
}

export function Families() {
  return (
    <DevelopmentContent content={content}>
      {parts => <>
        <Topic section={parts[1]} className={s.vision} />
        <div className={s.parents}>
          <Topic section={parts[2]} />
          <Topic section={parts[3]} />
        </div>
        <div className={s.guidance}>
          {parts.slice(4, 10).map((section, i) => (
            <Expandable key={i} section={section} icon={guidance[i]} />
          ))}
        </div>
        <Topic section={parts[10]} className={s.programmes} />
        <LearningSession section={parts[11]} />
        <div className={s.outcomes}>
          <Topic section={parts[12]} />
          <Topic section={parts[13]} />
        </div>
      </>}
    </DevelopmentContent>
  );
}
