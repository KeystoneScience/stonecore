'use client';

import Link from 'next/link';
import { useEffect, useMemo, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';

import { Gradient } from '@/lib/stripeGradient';

import './not-found.css';

const ROWS = 6;
const COLUMNS = 15;

export default function NotFound() {
  useEffect(() => {
    const gradient = new Gradient();
    gradient.initGradient('#gradient-canvas');

    return () => {
      gradient.pause();
      gradient.disconnect();
    };
  }, []);

  const showGrid = false;

  const gridCells = useMemo(
    () =>
      Array.from({ length: ROWS * COLUMNS }, (_, index) => {
        const row = Math.floor(index / COLUMNS);
        const column = (index % COLUMNS) + 1;
        const delay = (row + column) / ROWS;
        return { id: index, delay };
      }),
    []
  );

  return (
    <div className="not-found-page">
      <canvas id="gradient-canvas" data-transition-in data-js-darken-top />
      <div className="acid-noise" aria-hidden="true" />

      {showGrid && (
        <div className="grid-overlay" aria-hidden="true">
          <div className="grid">
            {gridCells.map((cell) => (
              <div
                key={cell.id}
                style={{ '--pulse-delay': cell.delay } as CSSProperties}
              />
            ))}
          </div>
        </div>
      )}

      <div className="not-found-content">
        <h1>404</h1>
        <h2>You drifted beyond the edge.</h2>
        <p>Let’s drop back into reality.</p>

        <Link href="/" className="not-found-action group">
          Go Home
          <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
