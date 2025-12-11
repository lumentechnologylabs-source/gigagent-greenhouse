"use client";

import { useEffect, useState } from "react";

const MAX_FREE_SEARCHES = 5;
const SEARCH_COUNT_KEY = "gigagent:searchCount";

type Gig = {
  id?: string;
  title?: string;
  position?: string;
  company?: string;
  url?: string;
  score?: number;
  tags?: string[];
  source?: string;
};

interface GigAgentPanelProps {
  profile?: string;
  limit?: number;
}

export default function GigAgentPanel({
  profile = "cindy",
  limit = 10,
}: GigAgentPanelProps) {
  const [open, setOpen] = useState(false);
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [searchCount, setSearchCount] = useState(0);
  const [limitReached, setLimitReached] = useState(false);

  // Load search count from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(SEARCH_COUNT_KEY);
    if (!raw) return;
    const num = Number(raw);
    if (!Number.isNaN(num)) {
      setSearchCount(num);
      if (num >= MAX_FREE_SEARCHES) {
        setLimitReached(true);
      }
    }
  }, []);

  async function loadGigs() {
    if (limitReached) {
      alert(
        "You’ve reached your 5 free searches for now. Later, this is where we’ll invite you to upgrade or wait for a reset."
      );
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `/api/gigs?profile=${encodeURIComponent(profile)}&limit=${limit}`,
        { cache: "no-store" }
      );

      if (!res.ok) {
        throw new Error(`Backend error: ${res.status}`);
      }

      const data = await res.json();
      setGigs(data.gigs ?? []);
      setLastUpdated(new Date());

      // Increment search count on successful load
      setSearchCount((prev) => {
        const next = prev + 1;
        if (typeof window !== "undefined") {
          window.localStorage.setItem(SEARCH_COUNT_KEY, String(next));
        }
        if (next >= MAX_FREE_SEARCHES) {
          setLimitReached(true);
        }
        return next;
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message ?? "Failed to load gigs");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-gig-agent", handler);
    return () => window.removeEventListener("open-gig-agent", handler);
  }, []);

  // Load once when panel first opens
  useEffect(() => {
    if (open && gigs.length === 0 && !loading && !error) {
      void loadGigs();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const toggleOpen = () => setOpen((prev) => !prev);

  return (
    <>
      {/* Lantern button */}
      <button
        onClick={toggleOpen}
        className={[
          "fixed bottom-6 right-6 z-40",
          "rounded-full px-5 py-3",
          "bg-amber-400/80 hover:bg-amber-300",
          "border border-amber-200/80",
          "shadow-[0_0_25px_rgba(251,191,36,0.65)]",
          "text-slate-900 font-semibold tracking-wide",
          "flex items-center gap-2",
          "transition-all duration-300",
          open ? "scale-105" : "scale-100",
        ].join(" ")}
      >
        {/* Little lantern glyph */}
        <span
          className={[
            "relative flex items-center justify-center",
            "w-6 h-6 rounded-full",
            "bg-amber-200",
            "shadow-[0_0_18px_rgba(251,191,36,0.9)]",
          ].join(" ")}
        >
          <span className="absolute inset-1 rounded-full bg-amber-400/90" />
          <span className="relative text-xs font-bold text-slate-900">
            G
          </span>
        </span>
        <span>{open ? "Hide GigAgent" : "GigAgent Lantern"}</span>
      </button>

      {/* Slide-out panel */}
      <div
        className={[
          "fixed inset-y-0 right-0 z-30",
          "w-full max-w-md",
          "bg-slate-950/95 backdrop-blur-xl",
          "border-l border-slate-800/80",
          "transform transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
            <div>
              <h2 className="text-lg font-semibold text-amber-200">
                GigAgent · {profile}
              </h2>
              <p className="text-xs text-slate-400">
                Curated remote-friendly gigs from your Lantern.
              </p>
            </div>
            <button
              onClick={toggleOpen}
              className="text-slate-400 hover:text-slate-100 text-sm"
            >
              ✕
            </button>
          </div>

          {/* Controls */}
          <div className="px-5 py-3 border-b border-slate-800/80 flex items-center justify-between gap-3">
            <button
              onClick={loadGigs}
              disabled={loading || limitReached}
              className={[
                "px-3 py-1.5 rounded-md text-xs font-medium",
                "border border-amber-300/70",
                "bg-amber-400/10 hover:bg-amber-400/20",
                "text-amber-100",
                "disabled:opacity-60 disabled:cursor-not-allowed",
              ].join(" ")}
            >
              {limitReached
                ? "Free search limit reached"
                : loading
                ? "Refreshing..."
                : "Refresh list"}
            </button>
            <div className="flex flex-col items-end gap-1">
              {lastUpdated && (
                <span className="text-[10px] text-slate-500">
                  Updated{" "}
                  {lastUpdated.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              )}
              <span className="text-[10px] text-slate-500">
                Searches used: {searchCount} / {MAX_FREE_SEARCHES}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {error && (
              <div className="text-xs text-red-400 bg-red-950/40 border border-red-900/60 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            {!error && !loading && gigs.length === 0 && (
              <div className="text-xs text-slate-400 px-2 py-4">
                No gigs found yet. Try refreshing or adjusting your profile.
              </div>
            )}

            {gigs.map((gig, idx) => (
              <article
                key={gig.id ?? idx}
                className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-3 hover:border-amber-300/60 hover:bg-slate-900/70 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-50">
                      {gig.position || gig.title || "Untitled role"}
                    </h3>
                    {gig.company && (
                      <p className="text-xs text-slate-400">{gig.company}</p>
                    )}
                  </div>
                  {typeof gig.score === "number" && (
                    <div className="text-right">
                      <span className="text-[10px] uppercase tracking-wide text-slate-500">
                        Score
                      </span>
                      <div className="text-xs font-semibold text-amber-300">
                        {Math.round(gig.score)}
                      </div>
                    </div>
                  )}
                </div>

                {gig.tags && gig.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {gig.tags.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between mt-3">
                  {gig.source && (
                    <span className="text-[10px] uppercase tracking-wide text-slate-500">
                      {gig.source}
                    </span>
                  )}
                  {gig.url && (
                    <a
                      href={gig.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-medium text-amber-300 hover:text-amber-200 underline underline-offset-2"
                    >
                      View listing ↗
                    </a>
                  )}
                </div>
              </article>
            ))}

            {loading && (
              <div className="text-xs text-slate-400 px-2 py-4">
                Summoning gigs from the Lantern…
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
