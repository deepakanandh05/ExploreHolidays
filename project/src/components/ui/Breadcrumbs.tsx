import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

const Breadcrumbs: React.FC<{ items: Crumb[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-slate/70">
      {items.map((item, i) => (
        <li key={item.label} className="flex items-center gap-1.5">
          {item.to ? (
            <Link
              to={item.to}
              className="transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-forest">{item.label}</span>
          )}
          {i < items.length - 1 && (
            <ChevronRight size={13} className="text-stone" />
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumbs;
