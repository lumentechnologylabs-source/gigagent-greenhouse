"use client";

import React, { useState } from "react";

type GigResult = {
  title: string;
  company: string;
  location?: string;
  url: string;
  source?: string;
};

type FormState = {
  role: string;
  keywords: string;
  location: string;
  minPay: string;
  maxPay: string;
  email: string;
};

const PROFILES = [
  {
    id: "starter_mode",
    label: "Starter Mode",
    description: "Safe, simple tasks to build momentum.",
  },
  {
    id: "fast_apply",
    label: "Fast Apply",
    description: "Quick-hit gigs you can apply to in minutes.",
  },
  {
    id: "creative_marketing",
    label: "Creative & Marketing",
    description: "Writing, content, social, and light design gigs.",
  },
  {
    id: "tech_data",
    label: "Tech & Data",
    description: "Research, analysis, and light technical roles.",
  },
];

const initialForm: FormState = {
  role: "",
  keywords: "",
  location: "",
  minPay: "",
  maxPay: "",
  email: "",
};

export default function GigAgentPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [results, setResults] = useState<GigResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeProfile, setActiveProfile] = useState<string>(PROFILES[0].id);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);
    setIsLoading(true);
    setResults([]);

    try {
      const res = await fetch(`/api/gigs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile: {
            preferred_roles: [form.role],
            skills: [],
            keywords: form.keywords.split(",").map((k) => k.trim()),
            disqualifiers: [],
          },
          limit: 10,
          email: form.email,
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const data = await res.json();
      setResults(data.gigs ?? data);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while fetching gigs."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------------------------------------------
  // UI RENDER – Garden Reskin
  // ---------------------------------------------------

  return (
    <div className="min-h-screen bg-garden-night text-garden-textSoft flex justify-center">
      <div className="w-full max-w-4xl px-4 py-10 md:py-12">
        {/* Header */}
        <header className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight flex items-center gap-2">
            GigAgent Greenhouse
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-garden-lantern/70 bg-garden-panel/70 text-base shadow-[0_0_12px_rgba(227,179,65,0.7)]">
              🌿
            </span>
          </h1>

          <p className="text-sm md:text-base text-garden-textMuted max-w-2xl">
            Set your preferences, then let GigAgent gather remote-friendly gigs
            for you. This is your daily courage assistant.
          </p>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4 mt-3">
            <p className="text-xs md:text-sm text-garden-textMuted">
              Using profile:{" "}
              <span className="text-garden-mint font-medium">
                {PROFILES.find((p) => p.id === activeProfile)?.label ??
                  activeProfile}
              </span>
            </p>

            <div className="space-y-1 md:space-y-0 md:flex md:items-center md:gap-3">
              <select
                id="profile-select"
                value={activeProfile}
                onChange={(e) => setActiveProfile(e.target.value)}
                className="
                  w-full md:w-60
                  rounded-lg
                  border border-garden-border
                  bg-garden-panel/95
                  px-3 py-2
                  text-sm text-garden-textSoft
                  shadow-sm
                  focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80
                  appearance-none
                "
              >
                {PROFILES.map((profile) => (
                  <option key={profile.id} value={profile.id}>
                    {profile.label}
                  </option>
                ))}
              </select>

              <p className="text-[11px] md:text-xs text-garden-textMuted max-w-xs">
                {
                  PROFILES.find((p) => p.id === activeProfile)
                    ?.description
                }
              </p>
            </div>
          </div>

          <p className="text-[11px] md:text-xs text-garden-textMuted/80 mt-1">
            Note: This early prototype pulls from a limited set of remote job
            sources and reorders them based on your selected profile.
          </p>
        </header>

        {/* Form card */}
        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-6 rounded-2xl bg-garden-panel/90 border border-garden-border/80 shadow-[0_22px_55px_rgba(0,0,0,0.75)] backdrop-blur-sm px-5 py-6 md:px-7 md:py-7"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <div>
              <label className="block text-xs md:text-sm mb-1 text-garden-textMuted">
                Target role
              </label>
              <input
                type="text"
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="e.g. Email Marketing Specialist"
                className="w-full rounded-xl bg-garden-night/60 border border-garden-border px-3.5 py-2 text-sm text-garden-textSoft placeholder:text-garden-textMuted/70 focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80 transition"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm mb-1 text-garden-textMuted">
                Keywords
              </label>
              <input
                type="text"
                name="keywords"
                value={form.keywords}
                onChange={handleChange}
                placeholder="e.g. remote, B2B, HubSpot"
                className="w-full rounded-xl bg-garden-night/60 border border-garden-border px-3.5 py-2 text-sm text-garden-textSoft placeholder:text-garden-textMuted/70 focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80 transition"
              />
            </div>

            <div>
              <label className="block text-xs md:text-sm mb-1 text-garden-textMuted">
                Location preference
              </label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. US-remote, PST-friendly"
                className="w-full rounded-xl bg-garden-night/60 border border-garden-border px-3.5 py-2 text-sm text-garden-textSoft placeholder:text-garden-textMuted/70 focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80 transition"
              />
            </div>

            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-xs md:text-sm mb-1 text-garden-textMuted">
                  Min pay
                </label>
                <input
                  type="text"
                  name="minPay"
                  value={form.minPay}
                  onChange={handleChange}
                  placeholder="e.g. 35/hr"
                  className="w-full rounded-xl bg-garden-night/60 border border-garden-border px-3.5 py-2 text-sm text-garden-textSoft placeholder:text-garden-textMuted/70 focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80 transition"
                />
              </div>

              <div className="flex-1">
                <label className="block text-xs md:text-sm mb-1 text-garden-textMuted">
                  Max pay
                </label>
                <input
                  type="text"
                  name="maxPay"
                  value={form.maxPay}
                  onChange={handleChange}
                  placeholder="e.g. 70/hr"
                  className="w-full rounded-xl bg-garden-night/60 border border-garden-border px-3.5 py-2 text-sm text-garden-textSoft placeholder:text-garden-textMuted/70 focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80 transition"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs md:text-sm mb-1 text-garden-textMuted">
              Email (optional)
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-garden-night/60 border border-garden-border px-3.5 py-2 text-sm text-garden-textSoft placeholder:text-garden-textMuted/70 focus:outline-none focus:ring-2 focus:ring-garden-mint/80 focus:border-garden-mint/80 transition"
            />
          </div>

          {error && (
            <div className="text-sm text-red-300 bg-red-950/40 border border-red-700/70 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm md:text-base font-medium
                         bg-gradient-to-r from-garden-lantern to-garden-leaf
                         text-garden-night shadow-[0_0_20px_rgba(227,179,65,0.7)]
                         hover:from-garden-mint hover:to-garden-leaf
                         hover:shadow-[0_0_26px_rgba(184,241,218,0.9)]
                         disabled:opacity-60 disabled:cursor-not-allowed
                         transition-transform transition-shadow duration-200 active:scale-[0.97]"
            >
              {isLoading ? "Gathering gigs…" : "Run GigAgent"}
            </button>
          </div>
        </form>

        {/* Results */}
        <section className="mt-10">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
            Results
          </h2>
          <p className="mt-1 text-xs md:text-sm text-garden-textMuted">
            Ranked based on your profile and filters.
          </p>

          {!isLoading && results.length === 0 && (
            <p className="mt-4 text-sm text-garden-textMuted">
              No results yet. Run GigAgent to see your gigs here.
            </p>
          )}

          <ul className="mt-5 space-y-3.5">
            {results.map((gig, idx) => (
              <li
                key={`${gig.url}-${idx}`}
                className="group relative overflow-hidden rounded-2xl border border-garden-border/90
                           bg-gradient-to-br from-garden-panel/95 via-garden-panel/90 to-garden-night/95
                           px-4 py-4 md:px-5 md:py-5
                           hover:border-garden-mint/85 hover:shadow-[0_18px_45px_rgba(0,0,0,0.8)]
                           transition-all duration-200"
              >
                <a
                  href={gig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-garden-mint hover:text-garden-lantern underline-offset-2 hover:underline font-medium text-sm md:text-base"
                >
                  {gig.title}
                </a>

                <div className="text-xs md:text-sm text-garden-textSoft mt-1">
                  {gig.company}
                  {gig.location ? ` · ${gig.location}` : ""}
                </div>

                {gig.source && (
                  <div className="text-[11px] md:text-xs text-garden-textMuted mt-1.5">
                    Source: <span className="text-garden-mint">{gig.source}</span>
                  </div>
                )}

                {/* subtle bottom glow accent */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-garden-mint/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}