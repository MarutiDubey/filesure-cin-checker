import { type CSSProperties, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import './ContextMeter.css';

export interface ContextItem {
  label: string;
  tokens: number;
  color?: string;
}

interface ContextMeterProps {
  items: ContextItem[];
  limit: number;
  title?: string;
  unitLabel?: string;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (item: ContextItem | null) => void;
  segments?: number;
  showRemaining?: boolean;
  radius?: number;
  duration?: number;
  surfaceColor?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
}

const DEFAULT_PALETTE = ['#15803d', '#d99b26', '#dc2626', '#0b1633'];
const amount = (n: number) => (Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0);
const format = (n: number) => n.toLocaleString('en-IN');

/**
 * Segmented radial dial meter adapted from React Bits' <ContextMeter />.
 * Uses `lucide-react` ChevronDown instead of adding `@hugeicons` as a duplicate icon set.
 */
export function ContextMeter({
  items,
  limit,
  title = 'Batch breakdown',
  unitLabel = 'entries',
  defaultOpen = true,
  onOpenChange,
  onSelect,
  segments = 48,
  showRemaining = false,
  radius = 14,
  duration = 360,
  surfaceColor = '#ffffff',
  color = '#0f172a',
  className = '',
  style,
}: ContextMeterProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [hover, setHover] = useState(-1);
  const [focused, setFocused] = useState(-1);
  const [pinned, setPinned] = useState(-1);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const max = Math.max(1, amount(limit));
  const count = Math.max(16, Math.min(96, amount(segments)));
  const data = items.map((item, i) => ({
    ...item,
    tokens: amount(item.tokens),
    color: item.color ?? DEFAULT_PALETTE[i % DEFAULT_PALETTE.length],
  }));

  let total = 0;
  const ends = data.map((item) => {
    total += item.tokens;
    return total / max;
  });

  const current = hover >= 0 ? hover : focused >= 0 ? focused : pinned;
  const chosen = current >= 0 ? data[current] : undefined;

  const percentage = (value: number) => {
    const pct = Math.round((value / max) * 100);
    return pct > 999 ? '999%+' : `${pct}%`;
  };

  const over = total > max;
  const pctText = chosen ? percentage(chosen.tokens) : percentage(data[0]?.tokens ?? total);

  const reduce = useReducedMotion();
  const time = reduce ? 0 : Math.max(0, duration) / 1000;
  const spring = time
    ? ({ type: 'spring', duration: time, bounce: 0 } as const)
    : { duration: 0 };
  const fade = { duration: time * 0.55 };

  const reset = () => {
    setHover(-1);
    setFocused(-1);
    setPinned(-1);
    if (pinned !== -1) onSelect?.(null);
  };

  const toggle = () => {
    if (open) reset();
    const next = !open;
    setOpen(next);
    onOpenChange?.(next);
  };

  const headline = chosen?.label ?? title;
  const caption = chosen
    ? `${format(chosen.tokens)} (${percentage(chosen.tokens)}) ${unitLabel}`
    : `${format(total)} ${unitLabel} analyzed`;

  return (
    <div
      className={`context-meter ${className}`.trim()}
      style={
        {
          '--cm-ink': color,
          '--cm-bg': surfaceColor,
          '--cm-radius': `${radius}px`,
          ...style,
        } as CSSProperties
      }
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.preventDefault();
          toggle();
          buttonRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      <motion.div
        initial={false}
        animate={{ width: '100%' }}
        transition={spring}
        className="context-meter__panel"
      >
        <button
          ref={buttonRef}
          type="button"
          className="context-meter__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={toggle}
          aria-label={`${title}, ${format(total)} ${unitLabel}`}
        >
          <motion.span
            className="context-meter__dial"
            initial={false}
            animate={{ width: open ? 68 : 36, height: open ? 68 : 36 }}
            transition={spring}
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" width="100%" height="100%">
              {Array.from({ length: count }, (_, i) => {
                const owner = ends.findIndex((end) => end > (i + 0.5) / count);
                const segment = owner >= 0 ? data[owner] : undefined;
                const lit = Boolean(chosen && owner === current);
                return (
                  <g key={i} transform={`rotate(${(360 * i) / count} 40 40)`}>
                    <motion.line
                      x1="40"
                      y1="3"
                      x2="40"
                      y2="12"
                      stroke={segment?.color ?? 'var(--cm-empty)'}
                      strokeWidth={Math.min(5, 138 / count)}
                      strokeLinecap="round"
                      initial={false}
                      animate={{
                        opacity: chosen && !lit ? 0.22 : 1,
                        y2: lit ? 15 : open ? 12 : 14,
                      }}
                      transition={{
                        duration: time * 0.5,
                        delay: lit ? (time * 0.14 * i) / count : 0,
                      }}
                    />
                  </g>
                );
              })}
            </svg>
            <motion.span
              className="context-meter__percent"
              initial={false}
              animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.7 }}
              transition={spring}
              style={{ color: over && !chosen ? 'var(--cm-alert)' : undefined }}
            >
              {pctText}
            </motion.span>
          </motion.span>

          <span className="context-meter__reading">
            <motion.span
              className="context-meter__detail"
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: time * 0.36, delay: open ? time * 0.18 : 0 }}
            >
              <span className="context-meter__name">{headline}</span>
              <span className="context-meter__sub">{caption}</span>
            </motion.span>
            <motion.span
              className="context-meter__name context-meter__compact"
              initial={false}
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: time * 0.24, delay: open ? 0 : time * 0.22 }}
            >
              {title} · {pctText}
            </motion.span>
          </span>

          <motion.span
            className="context-meter__chevron"
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={spring}
          >
            <ChevronDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </motion.span>
        </button>

        <motion.div
          className="context-meter__clip"
          aria-hidden={!open}
          id={panelId}
          initial={false}
          animate={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
          transition={{ ...spring, opacity: fade }}
        >
          <div className="context-meter__body">
            <div className="context-meter__list" onPointerLeave={() => setHover(-1)}>
              {data.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  tabIndex={open ? 0 : -1}
                  className="context-meter__row"
                  data-active={current === i ? '' : undefined}
                  aria-pressed={pinned === i}
                  onPointerMove={(e) => {
                    if (e.pointerType === 'mouse') setHover(i);
                  }}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(':focus-visible')) setFocused(i);
                  }}
                  onBlur={() => setFocused(-1)}
                  onClick={() => {
                    const next = pinned === i ? -1 : i;
                    setPinned(next);
                    onSelect?.(next >= 0 ? items[next] : null);
                  }}
                >
                  <span className="context-meter__swatch" style={{ background: item.color }} />
                  <span className="context-meter__item">{item.label}</span>
                  <span className="context-meter__bar">
                    <motion.span
                      initial={false}
                      animate={{
                        width: open ? `${Math.min(100, (item.tokens / max) * 100)}%` : '0%',
                        opacity: chosen && current !== i ? 0.45 : 1,
                      }}
                      className="context-meter__fill"
                      style={{ background: item.color }}
                      transition={{ ...spring, delay: open ? time * 0.04 * Math.min(i, 5) : 0 }}
                    />
                  </span>
                  <span className="context-meter__count">
                    {format(item.tokens)} ({percentage(item.tokens)})
                  </span>
                </button>
              ))}

              {(showRemaining || over) && (
                <div
                  className="context-meter__remaining"
                  onPointerEnter={() => setHover(-1)}
                  style={{ color: over ? 'var(--cm-alert)' : undefined }}
                >
                  <span>{over ? 'Over limit' : 'Available'}</span>
                  <span className="font-mono">
                    {format(Math.abs(max - total))} {unitLabel}
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
