"use client";

import { useCallback } from "react";
import { useSoundEngine, type Instrument } from "./useSoundEngine";

const KEY_MAP: {
  key: string;
  instrument: Instrument;
  note: string;
  label?: string;
}[] = [
  { key: "a", instrument: "piano", note: "ds3", label: "A" },
  { key: "s", instrument: "piano", note: "as3", label: "S" },
  { key: "d", instrument: "piano", note: "cs4", label: "D" },
  { key: "f", instrument: "piano", note: "a4", label: "F" },
  { key: "j", instrument: "guitar", note: "g3", label: "J" },
  { key: "k", instrument: "guitar", note: "b3", label: "K" },
  { key: "l", instrument: "guitar", note: "d4", label: "L" },
  { key: ";", instrument: "guitar", note: "a3", label: ";" },
];

export default function TypewriterAlcove() {
  const { ready, error, play } = useSoundEngine();

  const handleKeyPress = useCallback(
    (kbdKey: string) => {
      const mapping = KEY_MAP.find(
        (m) => m.key.toLowerCase() === kbdKey.toLowerCase()
      );
      if (!mapping) return;
      play(mapping.instrument, mapping.note);
    },
    [play]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4">
      <header className="mb-6">
        <h1 className="text-3xl font-semibold tracking-tight">
          Typewriter Alcove
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          {error && <span className="text-red-400">Error: {error}</span>}
          {!error && !ready && "Loading sounds…"}
          {!error && ready && "Tap a key to play piano & guitar notes."}
        </p>
      </header>

      <div className="grid grid-cols-4 gap-4">
        {KEY_MAP.map((m) => (
          <button
            key={m.key}
            type="button"
            disabled={!ready}
            onMouseDown={() => handleKeyPress(m.key)}
            className="px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/60
                       hover:bg-slate-800 disabled:opacity-40
                       font-mono text-lg"
          >
            {m.label ?? m.key.toUpperCase()}
            <div className="mt-1 text-[0.7rem] text-slate-400">
              {m.instrument} · {m.note}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
