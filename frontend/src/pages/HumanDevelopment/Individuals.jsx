import { HeartPulse, Brain, Heart, Users, Home, ShieldCheck, Compass, HandHeart, Handshake, Globe2 } from 'lucide-react';
import content from '../../data/individuals.json';
import { Blocks, DevelopmentContent, Expandable, Topic } from './DevelopmentContent.jsx';
import s from './Individuals.module.css';

const icons = [HeartPulse, Brain, Heart, Users, Home, ShieldCheck, Compass, HandHeart, Handshake, Globe2];

function Pathway({ section }) {
  return (
    <Topic section={section}>
      <div className={s.path}>
        {section.panels.map(({ title, body }) => (
          <div key={title}><h3>{title}</h3><Blocks lines={body} /></div>
        ))}
      </div>
    </Topic>
  );
}

export function Individuals() {
  return (
    <DevelopmentContent content={content}>
      {parts => <>
        <Topic section={parts[1]} className={s.reflection} />
        <Topic section={parts[2]}>
          <div className={s.dimensions}>
            {parts[2].panels.map((panel, i) => (
              <Expandable key={i} section={panel} icon={icons[i]} />
            ))}
          </div>
        </Topic>
        <Topic section={parts[3]} className={s.habits}>
          {parts[3].panels.map((panel, i) => <Expandable key={i} section={panel} />)}
        </Topic>
        <Topic section={parts[4]} />
        <Pathway section={parts[5]} />
        <div className={s.support}>
          <Topic section={parts[6]} />
          <Topic section={parts[7]} />
        </div>
        <Pathway section={parts[8]} />
        <Topic section={parts[9]} className={s.reflection} />
      </>}
    </DevelopmentContent>
  );
}
