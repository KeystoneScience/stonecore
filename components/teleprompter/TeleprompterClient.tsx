'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Pause, Play, RotateCcw, Sparkles, Pencil, Check } from 'lucide-react';

import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

const starterScript = `Welcome! Click the pencil to paste your script, then press Play to auto-scroll.\n\nWhile presenting: keep your eyes near the top edge of the viewer, tap Pause to take a breath, and Reset to snap back to the beginning.`;

export function TeleprompterClient() {
  const searchParams = useSearchParams();
  const isEmbed = searchParams?.get('embed') === '1';

  const viewerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const scrollPosRef = useRef<number>(0);
  const lastTimeRef = useRef<number | null>(null);

  const [script, setScript] = useState<string>(starterScript);
  const [speed, setSpeed] = useState<number>(4);
  const [fontSize, setFontSize] = useState<number>(20);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const wordsCount = useMemo(() =>
    script.trim().length === 0 ? 0 : script.trim().split(/\s+/).length,
  [script]);

  const resetScroll = useCallback(() => {
    setIsPlaying(false);
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    lastTimeRef.current = null;
    scrollPosRef.current = 0;
    viewerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Load script from ?text= when present (works for embeds too).
  useEffect(() => {
    const textParam = searchParams?.get('text') ?? null;
    if (textParam !== null) {
      setScript(textParam);
      lastTimeRef.current = null;
      scrollPosRef.current = 0;
      viewerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // On the standard page, keep the URL in sync with the current script so it can be copy-pasted.
  useEffect(() => {
    if (isEmbed) return;
    const handle = window.setTimeout(() => {
      const url = new URL(window.location.href);
      if (script.trim()) {
        url.searchParams.set('text', script);
      } else {
        url.searchParams.delete('text');
      }
      window.history.replaceState(null, '', url.toString());
    }, 350);

    return () => window.clearTimeout(handle);
  }, [script, isEmbed]);

  useEffect(() => () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }
    lastTimeRef.current = null;
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }

    const step = (timestamp: number) => {
      const viewer = viewerRef.current;
      if (!viewer) {
        setIsPlaying(false);
        return;
      }

      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
        frameRef.current = requestAnimationFrame(step);
        return;
      }

      const deltaMs = Math.max(0, timestamp - lastTimeRef.current);
      lastTimeRef.current = timestamp;

      // Map slider (1–10) to pixels per second using a gentle curve for more gradation at the low end.
      const speedFactor = Math.pow(speed / 10, 1.4); // emphasizes differences between 1–4
      const pixelsPerSecond = 3 + speedFactor * 42; // ~3px/s at 1, up to ~45px/s at 10

      const increment = (pixelsPerSecond * deltaMs) / 1000; // pixels this frame
      const nextTop = Math.min(
        scrollPosRef.current + increment,
        viewer.scrollHeight - viewer.clientHeight,
      );

      scrollPosRef.current = nextTop;
      viewer.scrollTop = nextTop;

      const atBottom = Math.ceil(nextTop + viewer.clientHeight) >= viewer.scrollHeight;
      if (atBottom) {
        setIsPlaying(false);
        lastTimeRef.current = null;
        frameRef.current = null;
        return;
      }
      frameRef.current = requestAnimationFrame(step);
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [isPlaying, speed]);

  useEffect(() => {
    scrollPosRef.current = 0;
    viewerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    lastTimeRef.current = null;
  }, [script]);

  const handlePlay = () => {
    if (!script.trim()) return;
    if (isEditing) return;
    setIsPlaying(true);
  };

  const handlePause = () => setIsPlaying(false);

  const toggleEditing = () => {
    if (isEditing) {
      // Finish editing
      setIsEditing(false);
      setIsPlaying(false);
      lastTimeRef.current = null;
      scrollPosRef.current = 0;
      viewerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    // Enter editing mode
    setIsPlaying(false);
    setIsEditing(true);
  };

  const speedLabel = useMemo(() => {
    if (speed <= 2) return 'Slow';
    if (speed <= 5) return 'Medium';
    if (speed <= 8) return 'Fast';
    return 'Rapid';
  }, [speed]);

  const fontSizeLabel = `${fontSize}px`;

  return (
    <div className={isEmbed ? 'bg-white' : 'bg-neutral-50'}>
      {!isEmbed && <SiteHeader />}

      <main className={`${isEmbed ? 'pt-6' : 'pt-28'} pb-14 px-4 md:px-10`}>
        <div className="max-w-5xl mx-auto space-y-8">
          {!isEmbed && (
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-green-700 bg-green-50 border border-green-100 px-3 py-1 rounded-full w-fit">
                <Sparkles size={16} /> Notion-ready teleprompter
              </p>
              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900">Drop this into Notion with /embed</h1>
                <p className="text-lg text-neutral-700 max-w-3xl">
                  Paste this page&apos;s URL into a Notion Embed block to get a lightweight teleprompter. Add <code className="bg-neutral-100 px-1.5 py-0.5 rounded">?embed=1</code> to hide the site chrome. Use the pencil to paste or update your script, then hit Play.
                </p>
              </div>
            </div>
          )}

          <section className="bg-white shadow-[0_18px_45px_-28px_rgba(17,17,17,0.35)] border border-neutral-200 rounded-2xl p-4 md:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-green-700">
                <Sparkles size={16} /> Live Viewer
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <span className="inline-flex h-2 w-2 rounded-full bg-green-500" aria-hidden />
                {isPlaying ? 'Auto-scroll running' : 'Idle'} · {wordsCount} words
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlay}
                disabled={isEditing || !script.trim()}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-green-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                style={isEditing || !script.trim() ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
              >
                <Play size={16} /> Play
              </button>
              <button
                type="button"
                onClick={handlePause}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Pause size={16} /> Pause
              </button>
              <button
                type="button"
                onClick={resetScroll}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <RotateCcw size={16} /> Reset
              </button>
              <button
                type="button"
                onClick={toggleEditing}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {isEditing ? <Check size={16} /> : <Pencil size={16} />}
                {isEditing ? 'Done' : 'Edit script'}
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <label className="flex flex-col gap-2 text-sm text-neutral-700">
                <div className="flex items-center justify-between">
                  <span>Speed</span>
                  <span className="font-semibold text-neutral-900">{speedLabel}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={speed}
                  onChange={(event) => setSpeed(Number(event.target.value))}
                  className="accent-green-500"
                  aria-label="Scroll speed"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-neutral-700">
                <div className="flex items-center justify-between">
                  <span>Font size</span>
                  <span className="font-semibold text-neutral-900">{fontSizeLabel}</span>
                </div>
                <input
                  type="range"
                  min={16}
                  max={32}
                  step={1}
                  value={fontSize}
                  onChange={(event) => setFontSize(Number(event.target.value))}
                  className="accent-green-500"
                  aria-label="Font size"
                />
              </label>
            </div>

            <div className="relative">
              {isEditing ? (
                <textarea
                  value={script}
                  onChange={(event) => setScript(event.target.value)}
                  autoFocus
                  className="w-full h-[420px] md:h-[480px] rounded-xl border border-neutral-200 bg-white px-4 md:px-5 py-4 leading-relaxed shadow-inner focus:outline-none focus:ring-2 focus:ring-green-100"
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
                  placeholder="Type or paste your script..."
                />
              ) : (
                <div
                  ref={viewerRef}
                  onScroll={(event) => {
                    scrollPosRef.current = event.currentTarget.scrollTop;
                  }}
                  className="relative h-[420px] md:h-[480px] overflow-y-auto rounded-xl border border-neutral-200 bg-neutral-50 px-4 md:px-5 py-5 leading-relaxed shadow-inner"
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}
                >
                  {script.trim() ? script : 'Tap Edit to paste your script.'}
                </div>
              )}
            </div>
          </section>

          {!isEmbed && (
            <section className="bg-white border border-dashed border-neutral-200 rounded-2xl p-5 md:p-6 shadow-[0_18px_45px_-28px_rgba(17,17,17,0.25)]">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-neutral-900">Embed steps for Notion</h3>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-neutral-700">
                    <li>Copy this page URL: <span className="font-semibold text-neutral-900">https://stonecore.io/teleprompter</span></li>
                    <li>In Notion, type <code className="bg-neutral-100 px-1.5 py-0.5 rounded">/embed</code> and paste the URL.</li>
                    <li>Add <code className="bg-neutral-100 px-1.5 py-0.5 rounded">?embed=1</code> to hide site chrome. Click the pencil inside the widget to paste your script.</li>
                  </ol>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white px-4 py-3 text-sm font-semibold shadow-lg">
                  Tip: resize the Embed block so the viewer is tall enough for smooth reading.
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {!isEmbed && <SiteFooter />}
    </div>
  );
}
