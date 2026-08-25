import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface TypedHeadlineProps {
  /** Cycled in order. Use \n where the line should break. */
  lines: string[];
  className?: string;
}

const TYPE_MS = 55; // per character, typing
const ERASE_MS = 26; // per character, deleting — faster, as a real backspace is
const HOLD_MS = 2200; // finished line sits on screen
const SWITCH_MS = 320; // beat between one line clearing and the next starting

/**
 * A headline that types itself out, holds, deletes and moves to the next line.
 *
 * Two things this has to get right beyond the effect itself:
 *
 * 1. Height. Every candidate line is rendered invisibly into the same grid cell
 *    as the visible one, so the box is always as tall as the tallest line at the
 *    current width. Without that the block grows a line mid-word and shoves the
 *    buttons underneath it down the page — and it would do it on every loop.
 *    Measuring the longest *string* instead would not survive wrapping.
 *
 * 2. Being readable when it is not animating. The cycling text is hidden from
 *    assistive tech and the heading carries a fixed accessible name instead;
 *    otherwise a screen reader is handed a heading that rewrites itself every
 *    few seconds. Anyone who asked for less motion just gets the first line,
 *    set statically.
 */
const TypedHeadline: React.FC<TypedHeadlineProps> = ({ lines, className }) => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const full = lines[index];
    const atEnd = count === full.length;
    const atStart = count === 0;

    const delay = deleting
      ? atStart
        ? SWITCH_MS
        : ERASE_MS
      : atEnd
        ? HOLD_MS
        : TYPE_MS;

    const timer = window.setTimeout(() => {
      if (!deleting && !atEnd) setCount((c) => c + 1);
      else if (!deleting && atEnd) setDeleting(true);
      else if (deleting && !atStart) setCount((c) => c - 1);
      else {
        setDeleting(false);
        setIndex((i) => (i + 1) % lines.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [count, deleting, index, lines, reduceMotion]);

  const shown = reduceMotion ? lines[0] : lines[index].slice(0, count);

  return (
    <h1 aria-label={lines[0].replace('\n', ' ')} className={cn('grid', className)}>
      {/* Height reservation — see note above. */}
      {lines.map((line) => (
        <span
          key={line}
          aria-hidden
          className="invisible col-start-1 row-start-1 whitespace-pre-line"
        >
          {line}
        </span>
      ))}

      <span aria-hidden className="col-start-1 row-start-1 whitespace-pre-line">
        {shown}
        {!reduceMotion && (
          <span className="ml-1 inline-block h-[0.78em] w-[0.055em] translate-y-[0.06em] animate-caret bg-leaf align-middle" />
        )}
      </span>
    </h1>
  );
};

export default TypedHeadline;
