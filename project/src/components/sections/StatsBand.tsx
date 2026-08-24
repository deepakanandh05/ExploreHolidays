import React from 'react';
import Section from '../ui/Section';
import StatCounter from '../ui/StatCounter';
import { stats } from '../../data/stats';

const StatsBand: React.FC = () => (
  <Section tone="forest" size="tight">
    <div className="grid grid-cols-2 gap-y-12 divide-white/10 md:grid-cols-4 md:divide-x">
      {stats.map((stat, i) => (
        <div key={stat.label} className={i > 0 ? 'md:pl-10' : ''}>
          <StatCounter
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        </div>
      ))}
    </div>
  </Section>
);

export default StatsBand;
