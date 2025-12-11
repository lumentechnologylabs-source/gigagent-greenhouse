"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export type Instrument = "piano" | "guitar";

type BufferMap = {
  piano: Record<string, AudioBuffer[]>;
  guitar: Record<string, AudioBuffer[]>;
};

const SOUND_FILES: Record<Instrument, Record<string, string[]>> = {
  piano: {
    // low-ish
    ds3: ["ds3.wav", "ds3_2.wav", "ds3_3.wav"],
    gs3: ["gs3.wav"],
    as3: ["as3.wav"],
    // mid
    cs4: ["cs4.wav"],
    a4: ["a4.wav"],
    // high
    c5: ["c5.wav", "c5_2.wav"],
    e5: ["e5.wav"],
  },
  guitar: {
    a3: ["a3.wav", "a3_2.wav"],
    as3: ["as3.wav"],
    b3: ["b3.wav", "b3_2.wav"],
    g3: ["g3.wav", "g3_2.wav"],
    d4: ["d4.wav", "d4_2.wav", "d4_3.wav"],
  },
};

async function loadBuffer(ctx: AudioContext, url: string): Promise<AudioBuffer> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to load audio: ${url}`);
  }
  const arrayBuf = await res.arrayBuffer();
  return await ctx.decodeAudioData(arrayBuf);
}

export function useSoundEngine() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const buffersRef = useRef<BufferMap | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const AudioCtx =
      (window as any).AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const loadAll = async () => {
      try {
        const buffMap: BufferMap = { piano: {}, guitar: {} };

        for (const instrument of Object.keys(SOUND_FILES) as Instrument[]) {
          buffMap[instrument] = {};
          for (const [note, files] of Object.entries(SOUND_FILES[instrument])) {
            buffMap[instrument][note] = [];
            for (const file of files) {
              const url = `/sounds/${instrument}/${file}`;
              const buf = await loadBuffer(ctx, url);
              buffMap[instrument][note].push(buf);
            }
          }
        }

        buffersRef.current = buffMap;
        setReady(true);
      } catch (e: any) {
        console.error("SoundEngine load error:", e);
        setError(e?.message ?? "Failed to load sounds");
      }
    };

    loadAll();

    return () => {
      ctx.close();
    };
  }, []);

  const play = useCallback((instrument: Instrument, note: string) => {
    const ctx = audioCtxRef.current;
    const buffers = buffersRef.current;
    if (!ctx || !buffers) return;

    const variants = buffers[instrument]?.[note];
    if (!variants || variants.length === 0) {
      console.warn(`No buffer for ${instrument}:${note}`);
      return;
    }

    const index =
      variants.length === 1 ? 0 : Math.floor(Math.random() * variants.length);
    const buffer = variants[index];

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start();
  }, []);

  return {
    ready,
    error,
    play,
  };
}
