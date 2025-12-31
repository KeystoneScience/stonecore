'use client';

import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

type PianoAlongPathProps = {
  /** SVG path data. Example: "M 20 120 C 200 -40 360 280 540 120" */
  d: string;

  /** Number of white keys to render (52 for a full 88-key piano). */
  numWhiteKeys?: number;

  /** Starting white note name for interval patterning (‘A’ matches real left edge A0, ‘C’ is fine visually). */
  startOn?: 'A' | 'C';

  /** Ribbon thickness in px (visual “height” of keys normal to the path). */
  thickness?: number;

  /** Width of each white key along the path; if omitted, it’s pathLength / numWhiteKeys. */
  whiteKeySpan?: number;

  /** Black key width as a fraction of white key span (0–1). */
  blackWidthRatio?: number;

  /** Black key depth as a fraction of thickness (0–1). */
  blackDepth?: number;

  /** Styles */
  whiteFill?: string;
  whiteStroke?: string;
  blackFill?: string;
  blackStroke?: string;
  strokeWidth?: number;

  /** Optional debug: show the input path. */
  showPath?: boolean;

  /** Optional className for the outer <svg>. */
  className?: string;
};

type Quad = [number, number, number, number, number, number, number, number];

const DEFAULTS = {
  numWhiteKeys: 52,
  startOn: 'A' as const,
  thickness: 80,
  blackWidthRatio: 0.62,
  blackDepth: 0.64,
  whiteFill: '#ffffff',
  whiteStroke: 'rgba(0,0,0,0.16)',
  blackFill: '#1a1a1a',
  blackStroke: 'rgba(0,0,0,0.35)',
  strokeWidth: 1,
};

const NOTE_ORDER_A = ['A', 'B', 'C', 'D', 'E', 'F', 'G'] as const;
const NOTE_ORDER_C = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;

/** Fractions (within the interval i -> i+1 along the path) where a black key sits after a white note. */
const BLACK_FRACTIONS: Record<string, number | null> = {
  A: 0.6, // A# sits ~60% toward B
  B: null, // no B#
  C: 0.6, // C#
  D: 0.4, // D#
  E: null, // no E#
  F: 0.6, // F#
  G: 0.5, // G#
};

export function PianoAlongPath(props: PianoAlongPathProps) {
  const {
    d,
    numWhiteKeys = DEFAULTS.numWhiteKeys,
    startOn = DEFAULTS.startOn,
    thickness = DEFAULTS.thickness,
    whiteKeySpan,
    blackWidthRatio = DEFAULTS.blackWidthRatio,
    blackDepth = DEFAULTS.blackDepth,
    whiteFill = DEFAULTS.whiteFill,
    whiteStroke = DEFAULTS.whiteStroke,
    blackFill = DEFAULTS.blackFill,
    blackStroke = DEFAULTS.blackStroke,
    strokeWidth = DEFAULTS.strokeWidth,
    showPath = false,
    className,
  } = props;

  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  const [whites, setWhites] = useState<Quad[]>([]);
  const [blacks, setBlacks] = useState<Quad[]>([]);
  const [viewBox, setViewBox] = useState<string>('0 0 1200 400');

  // Utility: compute a point, tangent and normal on the path at length s.
  function geoAt(path: SVGPathElement, s: number) {
    const total = path.getTotalLength();
    const clamp = (value: number) => Math.max(0, Math.min(total, value));
    const delta = 0.5; // px step for finite difference tangent
    const position = path.getPointAtLength(clamp(s));
    const next = path.getPointAtLength(clamp(s + delta));
    const previous = path.getPointAtLength(clamp(s - delta));
    const tangentX = next.x - previous.x;
    const tangentY = next.y - previous.y;
    const tangentLength = Math.hypot(tangentX, tangentY) || 1e-6;
    const unitX = tangentX / tangentLength;
    const unitY = tangentY / tangentLength;
    // Normal: rotate tangent by -90deg (right-hand)
    const normalX = -unitY;
    const normalY = unitX;
    return {
      p: position,
      t: { x: unitX, y: unitY },
      n: { x: normalX, y: normalY },
    };
  }

  /** Build a quad polygon between s0 and s1 offsets (+/- halfDepth along normal). */
  function makeQuadCentered(path: SVGPathElement, s0: number, s1: number, halfDepth: number): Quad {
    const start = geoAt(path, s0);
    const end = geoAt(path, s1);
    const a1x = start.p.x + start.n.x * halfDepth;
    const a1y = start.p.y + start.n.y * halfDepth;
    const b1x = end.p.x + end.n.x * halfDepth;
    const b1y = end.p.y + end.n.y * halfDepth;
    const b2x = end.p.x - end.n.x * halfDepth;
    const b2y = end.p.y - end.n.y * halfDepth;
    const a2x = start.p.x - start.n.x * halfDepth;
    const a2y = start.p.y - start.n.y * halfDepth;
    return [a1x, a1y, b1x, b1y, b2x, b2y, a2x, a2y];
  }

  /** Build a quad anchored at `anchorOffset` along the normal and extruded by `depth` toward the given orientation. */
  function makeQuadFromEdge(
    path: SVGPathElement,
    s0: number,
    s1: number,
    anchorOffset: number,
    depth: number,
    orientation: 1 | -1,
  ): Quad {
    const start = geoAt(path, s0);
    const end = geoAt(path, s1);
    const startAnchorX = start.p.x + start.n.x * anchorOffset;
    const startAnchorY = start.p.y + start.n.y * anchorOffset;
    const endAnchorX = end.p.x + end.n.x * anchorOffset;
    const endAnchorY = end.p.y + end.n.y * anchorOffset;
    const startInnerX = startAnchorX + start.n.x * depth * orientation;
    const startInnerY = startAnchorY + start.n.y * depth * orientation;
    const endInnerX = endAnchorX + end.n.x * depth * orientation;
    const endInnerY = endAnchorY + end.n.y * depth * orientation;
    return [startAnchorX, startAnchorY, endAnchorX, endAnchorY, endInnerX, endInnerY, startInnerX, startInnerY];
  }

  /** Compute everything once the path is in the DOM. */
  useLayoutEffect(() => {
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!path || !svg) {
      return;
    }

    const total = path.getTotalLength();
    const span = whiteKeySpan ?? total / numWhiteKeys;

    // Build white key boundaries along the path
    const boundaries: number[] = [];
    for (let index = 0; index <= numWhiteKeys; index += 1) {
      boundaries.push(Math.min(index * span, total));
    }

    const halfWhite = thickness / 2;
    const whiteQuads: Quad[] = [];
    for (let index = 0; index < numWhiteKeys; index += 1) {
      whiteQuads.push(makeQuadCentered(path, boundaries[index], boundaries[index + 1], halfWhite));
    }

    // Determine where black keys go (between white i and i+1 based on note name)
    const order = startOn === 'A' ? NOTE_ORDER_A : NOTE_ORDER_C;
    const blackQuads: Quad[] = [];
    const blackWidth = span * blackWidthRatio;
    const blackDepthPixels = thickness * blackDepth;
    const anchorOffset = -halfWhite;
    const orientation: 1 | -1 = 1;

    for (let index = 0; index < numWhiteKeys - 1; index += 1) {
      const note = order[index % 7];
      if (BLACK_FRACTIONS[note] == null) {
        continue;
      }
      const minBoundary = boundaries[index] + 0.001;
      const maxBoundary = boundaries[Math.min(index + 2, boundaries.length - 1)] - 0.001;
      const seam = boundaries[index + 1];
      const halfWidth = blackWidth / 2;
      let startOffset = seam - halfWidth;
      let endOffset = seam + halfWidth;

      if (startOffset < minBoundary) {
        const shift = minBoundary - startOffset;
        startOffset += shift;
        endOffset += shift;
      }

      if (endOffset > maxBoundary) {
        const shift = endOffset - maxBoundary;
        startOffset -= shift;
        endOffset -= shift;
      }

      const s0 = Math.max(minBoundary, startOffset);
      const s1 = Math.min(maxBoundary, endOffset);
      if (s1 > s0) {
        blackQuads.push(makeQuadFromEdge(path, s0, s1, anchorOffset, blackDepthPixels, orientation));
      }
    }

    // Compute bounding box of all polygons to set the viewBox neatly
    const allQuads = [...whiteQuads, ...blackQuads];
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const quad of allQuads) {
      for (let index = 0; index < 8; index += 2) {
        minX = Math.min(minX, quad[index]);
        maxX = Math.max(maxX, quad[index]);
        minY = Math.min(minY, quad[index + 1]);
        maxY = Math.max(maxY, quad[index + 1]);
      }
    }
    // Pad a bit for strokes
    const pad = Math.max(8, strokeWidth * 4);
    if (Number.isFinite(minX)) {
      setViewBox(`${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`);
    }

    setWhites(whiteQuads);
    setBlacks(blackQuads);
  }, [
    d,
    numWhiteKeys,
    startOn,
    thickness,
    whiteKeySpan,
    blackWidthRatio,
    blackDepth,
    strokeWidth,
  ]);

  const whitePolys = useMemo(
    () =>
      whites.map((quad, index) => (
        <polygon
          key={`w-${index}`}
          points={`${quad[0]},${quad[1]} ${quad[2]},${quad[3]} ${quad[4]},${quad[5]} ${quad[6]},${quad[7]}`}
          fill={whiteFill}
          stroke={whiteStroke}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
          shapeRendering="geometricPrecision"
        />
      )),
    [whites, whiteFill, whiteStroke, strokeWidth],
  );

  const blackPolys = useMemo(
    () =>
      blacks.map((quad, index) => (
        <polygon
          key={`b-${index}`}
          points={`${quad[0]},${quad[1]} ${quad[2]},${quad[3]} ${quad[4]},${quad[5]} ${quad[6]},${quad[7]}`}
          fill={blackFill}
          stroke={blackStroke}
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
          shapeRendering="geometricPrecision"
        />
      )),
    [blacks, blackFill, blackStroke, strokeWidth],
  );

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox={viewBox}
      width="100%"
      height="auto"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Curved piano keyboard"
    >
      {/* Hidden measuring path (optionally visible for debugging) */}
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke={showPath ? 'rgba(0,0,0,0.15)' : 'none'}
        strokeDasharray={showPath ? '6 6' : undefined}
      />
      {/* Draw whites first, then blacks for layering */}
      <g>{whitePolys}</g>
      <g>{blackPolys}</g>
    </svg>
  );
}
