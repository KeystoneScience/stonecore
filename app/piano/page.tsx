'use client';

import {
  ChangeEvent,
  useMemo,
  useState,
} from 'react';

import { PianoAlongPath } from '@/components/PianoAlongPath';

const PATH_PRESETS = [
  {
    id: 's-curve',
    name: 'S Curve',
    description: 'Loose S-shaped Bezier with two smooth inflection points.',
    d: 'M 20 120 C 200 -40 360 280 540 120 S 880 -40 1060 120',
  },
  {
    id: 'arc',
    name: 'Wide Arc',
    description: 'Gentle upward arc, great for sweeping hero treatments.',
    d: 'M 50 300 A 260 260 0 0 1 1010 300',
  },
  {
    id: 'squiggle',
    name: 'Playful Squiggle',
    description: 'Alternating peaks and valleys for more dramatic curvature.',
    d: 'M 20 220 C 180 60 340 380 500 220 C 660 60 820 380 980 220',
  },
  {
    id: 'straight',
    name: 'Straight Line',
    description: 'Simple horizontal baseline; useful for benchmarking spacing.',
    d: 'M 40 240 L 1040 240',
  },
  {
    id: 'wave',
    name: 'Offset Wave',
    description: 'Long wavelength sine-inspired path with asymmetrical peaks.',
    d: 'M 20 260 C 180 160 340 360 500 260 S 820 160 980 260',
  },
  {
    id: 'spiral',
    name: 'Spiral Sweep',
    description: 'Expansive spiral arc for bold hero compositions.',
    d: 'M 520 160 C 320 40 120 200 160 360 C 260 540 620 520 820 360 C 960 240 940 120 760 80',
  },
] as const;

type PathPresetId = (typeof PATH_PRESETS)[number]['id'];

const WHITE_KEY_MIN = 12;
const WHITE_KEY_INITIAL_MAX = 52;
const WHITE_KEY_INCREMENT = 12;

export default function PianoTestPage() {
  const [presetId, setPresetId] = useState<PathPresetId>(PATH_PRESETS[0].id);
  const [thickness, setThickness] = useState(84);
  const [numWhiteKeys, setNumWhiteKeys] = useState(WHITE_KEY_INITIAL_MAX);
  const [whiteKeySliderMax, setWhiteKeySliderMax] = useState(WHITE_KEY_INITIAL_MAX);
  const [blackWidthRatio, setBlackWidthRatio] = useState(0.6);
  const [blackDepth, setBlackDepth] = useState(0.62);
  const [startOn, setStartOn] = useState<'A' | 'C'>('A');
  const [showPath, setShowPath] = useState(false);

  const selectedPreset = useMemo(
    () => PATH_PRESETS.find((preset) => preset.id === presetId) ?? PATH_PRESETS[0],
    [presetId],
  );

  const handlePresetChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setPresetId(event.target.value as PathPresetId);
  };

  const handleThicknessChange = (event: ChangeEvent<HTMLInputElement>) => {
    setThickness(Number(event.target.value));
  };

  const handleWhiteKeysChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = Number(event.target.value);
    setNumWhiteKeys(nextValue);
    setWhiteKeySliderMax((previousMax) =>
      nextValue >= previousMax ? previousMax + WHITE_KEY_INCREMENT : previousMax,
    );
  };

  const handleBlackWidthChange = (event: ChangeEvent<HTMLInputElement>) => {
    setBlackWidthRatio(Number(event.target.value));
  };

  const handleBlackDepthChange = (event: ChangeEvent<HTMLInputElement>) => {
    setBlackDepth(Number(event.target.value));
  };

  const formatPercent = (value: number) => `${Math.round(value * 100)}%`;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex flex-col gap-12 px-6 py-12 lg:flex-row lg:px-10 lg:py-16 xl:px-16">
        <section className="flex-1 space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold sm:text-4xl">Curved Piano Keys</h1>
            <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
              Drop-in SVG/React component that drapes a full piano keyboard along any path. Tweak the
              controls to explore different layouts and styling options before integrating the component into
              the rest of the site.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl shadow-black/40 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <h2 className="text-xl font-medium sm:text-2xl">{selectedPreset.name}</h2>
                <p className="text-sm text-slate-400 sm:text-base">{selectedPreset.description}</p>
              </div>
              <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs uppercase tracking-wide text-slate-400">
                {numWhiteKeys} white keys
              </span>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-8">
              <PianoAlongPath
                d={selectedPreset.d}
                thickness={thickness}
                numWhiteKeys={numWhiteKeys}
                startOn={startOn}
                blackWidthRatio={blackWidthRatio}
                blackDepth={blackDepth}
                showPath={showPath}
              />
            </div>
          </div>
        </section>

        <aside className="w-full max-w-xl grow space-y-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl shadow-black/40 sm:p-8">
          <div className="space-y-2">
            <h2 className="text-lg font-medium text-slate-100 sm:text-xl">Tuning Panel</h2>
            <p className="text-sm text-slate-400 sm:text-base">
              Adjust how the ribbon lays on the curve. All controls map directly to the component props.
            </p>
          </div>

          <div className="space-y-5 text-sm sm:text-base">
            <div className="space-y-2">
              <label className="block font-medium text-slate-200" htmlFor="path-select">
                Path preset
              </label>
              <select
                id="path-select"
                value={presetId}
                onChange={handlePresetChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-slate-100 shadow-inner shadow-black/40 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              >
                {PATH_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <label className="block font-medium text-slate-200" htmlFor="thickness">
                Ribbon thickness
              </label>
              <input
                id="thickness"
                type="range"
                min={48}
                max={128}
                step={1}
                value={thickness}
                onChange={handleThicknessChange}
                className="w-full accent-sky-500"
              />
              <p className="text-sm text-slate-400">Current: {thickness}px</p>
            </div>

            <div className="space-y-3">
              <label className="block font-medium text-slate-200" htmlFor="white-keys">
                White keys
              </label>
              <input
                id="white-keys"
                type="range"
                min={WHITE_KEY_MIN}
                max={whiteKeySliderMax}
                step={1}
                value={numWhiteKeys}
                onChange={handleWhiteKeysChange}
                className="w-full accent-sky-500"
              />
              <p className="text-sm text-slate-400">Current: {numWhiteKeys}</p>
            </div>

            <div className="space-y-3">
              <label className="block font-medium text-slate-200" htmlFor="black-width">
                Black width ratio
              </label>
              <input
                id="black-width"
                type="range"
                min={0.4}
                max={0.8}
                step={0.01}
                value={blackWidthRatio}
                onChange={handleBlackWidthChange}
                className="w-full accent-sky-500"
              />
              <p className="text-sm text-slate-400">Current: {formatPercent(blackWidthRatio)}</p>
            </div>

            <div className="space-y-3">
              <label className="block font-medium text-slate-200" htmlFor="black-depth">
                Black depth ratio
              </label>
              <input
                id="black-depth"
                type="range"
                min={0.4}
                max={0.8}
                step={0.01}
                value={blackDepth}
                onChange={handleBlackDepthChange}
                className="w-full accent-sky-500"
              />
              <p className="text-sm text-slate-400">Current: {formatPercent(blackDepth)}</p>
            </div>

            <fieldset className="space-y-2">
              <legend className="font-medium text-slate-200">Starting note</legend>
              <div className="flex gap-3">
                {(['A', 'C'] as const).map((note) => (
                  <label
                    key={note}
                    className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-slate-200"
                  >
                    <input
                      type="radio"
                      name="start-note"
                      value={note}
                      checked={startOn === note}
                      onChange={() => setStartOn(note)}
                      className="accent-sky-500"
                    />
                    <span>{note}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="flex items-center gap-3 text-slate-200">
              <input
                type="checkbox"
                checked={showPath}
                onChange={(event) => setShowPath(event.target.checked)}
                className="accent-sky-500"
              />
              <span>Show source path</span>
            </label>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">
              <p className="font-semibold uppercase tracking-wide text-slate-300">Developer Notes</p>
              <ul className="mt-2 list-disc space-y-1 pl-4">
                <li>Piano geometry recalculates whenever props change (client-only).</li>
                <li>Use `vector-effect="non-scaling-stroke"` to keep seams crisp when scaling.</li>
                <li>For custom paths, keep curvature gradual to avoid overlapping quads.</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
