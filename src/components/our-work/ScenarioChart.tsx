'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { StockPitch } from '@/lib/data/pitches';

export const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

const LEFT = 58; // price axis
const TOP = 16;
const BOTTOM = 36; // dates
const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];

// Laid out like a stock chart, using only numbers from the memo: one line from the share price to
// each 12-month scenario. The most likely scenario is red.
export function ScenarioChart({ pitch, price }: { pitch: StockPitch; price: number }) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.3 });
  const still = useReducedMotion();
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setSize({ w: entry.contentRect.width, h: entry.contentRect.height }));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const { scenarios, target, date } = pitch;
  const { w, h } = size;
  const max = Math.max(price, target ?? 0, ...scenarios.map((s) => s.price));
  const step = STEPS.find((s) => max / s <= 5) ?? max;
  const top = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);

  const right = w - (w < 480 ? 88 : 112); // scenario names sit past the end of the lines
  const y = (value: number) => TOP + (1 - value / top) * (h - TOP - BOTTOM);
  const prices = scenarios.map((s) => s.price);
  const likely = scenarios.reduce((a, b) => (b.probability > a.probability ? b : a));
  const ordered = [...scenarios.filter((s) => s !== likely), likely]; // red line on top
  const endDate = date.replace(/\d{4}/, (year) => String(Number(year) + 1));

  const show = seen || still;
  const draw = { duration: still ? 0 : 1.1, ease: 'easeOut' as const };
  const fade = { duration: still ? 0 : 0.4, delay: still ? 0 : 0.8 };
  const summary = [
    `${pitch.company}: ${money(price)} a share in ${date}.`,
    ...scenarios.map((s) => `${s.name} case ${money(s.price)}, ${s.probability}% chance.`),
    target ? `Price target ${money(target)}.` : '',
  ].join(' ');

  return (
    <div ref={box} className="h-[340px] sm:h-[400px]">
      {w > 0 && (
        <svg width={w} height={h} role="img" aria-label={summary} className="block overflow-visible fill-[var(--foreground)] text-sm">
          {ticks.map((tick) => (
            <g key={tick}>
              <line x1={LEFT} x2={right} y1={y(tick)} y2={y(tick)} stroke="var(--border)" />
              {Math.abs(y(tick) - y(price)) > 20 && (
                <text x={LEFT - 12} y={y(tick)} dy="0.35em" textAnchor="end" className="fill-[var(--muted)]">
                  {money(tick)}
                </text>
              )}
            </g>
          ))}
          <text x={LEFT} y={h - 8} className="fill-[var(--muted)]">
            {date}
          </text>
          <text x={right} y={h - 8} textAnchor="end" className="fill-[var(--muted)]">
            {endDate}
          </text>

          <g key={pitch.ticker}>
            <motion.polygon
              points={`${LEFT},${y(price)} ${right},${y(Math.max(...prices))} ${right},${y(Math.min(...prices))}`}
              fill="var(--color-primary)"
              initial={{ opacity: 0 }}
              animate={{ opacity: show ? 0.07 : 0 }}
              transition={fade}
            />
            {target && (
              <>
                <line x1={LEFT} x2={right} y1={y(target)} y2={y(target)} stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="6 4" />
                <text x={right - 10} y={y(target) - 9} textAnchor="end" className="font-semibold">
                  Price target {money(target)}
                </text>
              </>
            )}
            {ordered.map((s) => {
              const color = s === likely ? 'var(--color-primary)' : 'var(--muted)';
              return (
                <g key={s.name}>
                  <motion.path
                    d={`M${LEFT},${y(price)}L${right},${y(s.price)}`}
                    fill="none"
                    stroke={color}
                    strokeWidth={s === likely ? 3 : 2}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: show ? 1 : 0 }}
                    transition={draw}
                  />
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={fade}>
                    <circle cx={right} cy={y(s.price)} r={5} fill={color} stroke="var(--background)" strokeWidth={2} />
                    <text x={right + 14} y={y(s.price)} className="text-base font-semibold">
                      {s.name} {money(s.price)}
                    </text>
                    <text x={right + 14} y={y(s.price) + 18} className="fill-[var(--muted)]">
                      {s.probability}% chance
                    </text>
                  </motion.g>
                </g>
              );
            })}
          </g>

          {/* Share price tag on the axis, as on a stock chart */}
          <circle cx={LEFT} cy={y(price)} r={5} stroke="var(--background)" strokeWidth={2} />
          <rect x={0} y={y(price) - 12} width={LEFT - 8} height={24} rx={4} />
          <text x={(LEFT - 8) / 2} y={y(price)} dy="0.35em" textAnchor="middle" className="fill-[var(--background)] font-semibold">
            {money(price)}
          </text>
        </svg>
      )}
    </div>
  );
}
