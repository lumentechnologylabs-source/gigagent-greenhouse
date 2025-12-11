'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
// Remove this if you're not using it yet to avoid lint warnings
// import GigAgentPanel from "./components/GigAgentPanel";
import CatSprite from "@/app/components/CatSprite";

const agents = [
  {
    name: "Gig-Finder (Scout Vine)",
    short: "Finds realistic gigs based on your skills and energy.",
    details: [
      "Surfaces real opportunities, not spam",
      "Respects your time and bandwidth",
      "Gives you a short, clear briefing",
    ],
  },
  {
    name: "Micro-Seller (Forage Sprite)",
    short: "Helps you sell one thing at a time — gently.",
    details: [
      "Keeps focus on one offer at a time",
      "Suggests tiny, doable actions",
      "Avoids overwhelm and feature-bloat",
    ],
  },
  {
    name: "Income Tracker (Ledger Seedling)",
    short: "Shows where you’re gaining ground, softly.",
    details: [
      "Simple, human-readable snapshots",
      "Highlights trends, not noise",
      "Supports steady, gentle growth",
    ],
  },
];

const gardenLocations = [
  {
    id: "weavers-arch",
    name: "The Weaver’s Arch",
    description: "Where flows take shape and tasks interweave.",
  },
  {
    id: "lantern-glade",
    name: "The Lantern Glade",
    description: "Your ethics, transparency, and Co-Mind Charter live here.",
  },
  {
    id: "archivists-hut",
    name: "The Archivist’s Hut",
    description: "Run logs, memory, and your agent’s journal — visible and yours.",
  },
  {
    id: "greenhouse",
    name: "The Greenhouse",
    description:
      "Where new micro-agents germinate: Gig-Finder, Micro-Seller, Income Tracker.",
  },
];

export default function Page() {
  const [activeLocationId, setActiveLocationId] =
    React.useState<string>("greenhouse");

  const activeLocation =
    gardenLocations.find((loc) => loc.id === activeLocationId) ??
    gardenLocations[0];

  return (
    <div className="min-h-screen bg-emerald-50 text-slate-900 relative overflow-hidden">
      {/* 🐈‍⬛ wandering cat sprite */}
      <CatSprite />

      {/* HEADER */}
      <header className="border-b border-emerald-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-200">
              <span className="text-lg">🏮</span>
            </span>
            <div>
              <div className="text-sm font-semibold tracking-wide text-emerald-900">
                Garden of Agents
              </div>
              <div className="text-xs text-emerald-700">
                A gentle ecosystem of micro-agents
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
            <a href="#map" className="hover:text-emerald-800">
              Map
            </a>
            <a href="#agents" className="hover:text-emerald-800">
              Agents
            </a>
            <a href="#how-it-works" className="hover:text-emerald-800">
              How it Works
            </a>
            <a href="/charter" className="hover:text-emerald-800">
              Trust
            </a>
            <a href="#start" className="hover:text-emerald-800">
              Start
            </a>
            <a
              href="#start"
              className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-emerald-50 shadow-sm hover:bg-emerald-800"
            >
              PLANT YOUR FIRST AGENT
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="border-b border-emerald-100 bg-gradient-to-b from-emerald-50 to-emerald-100/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 md:flex-row md:items-center">
            <div className="flex-1 space-y-4">
              <p className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-800">
                🏮 A garden, not a factory
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
                Build a gentle garden of agents —
                <span className="block text-emerald-700">
                  not a factory of bots.
                </span>
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-700">
                Micro-agents that help you earn, recover, and rebuild —
                rooted in trust, transparency, and your nervous system’s pace.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#agents"
                  className="rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-emerald-50 shadow-sm hover:bg-emerald-800"
                >
                  Meet the agents
                </a>
                <a
                  href="#map"
                  className="rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  Explore the map
                </a>
              </div>
            </div>

            <div className="flex-1">
              <div className="relative mx-auto max-w-md rounded-3xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
                <div className="rounded-2xl border border-emerald-200 bg-white p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-emerald-900">
                    <span>Garden of Agents</span>
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{" "}
                      live
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
                    <div className="rounded-xl bg-emerald-50 p-2">
                      <div className="font-semibold text-emerald-900">
                        Lantern Glade
                      </div>
                      <p>Ethics, transparency, and your Co-Mind Charter.</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-2">
                      <div className="font-semibold text-emerald-900">
                        Weaver’s Arch
                      </div>
                      <p>Flows, orchestration, simple sequences.</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-2">
                      <div className="font-semibold text-emerald-900">
                        Archivist’s Hut
                      </div>
                      <p>Logs, memory, agent journals in plain sight.</p>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-2">
                      <div className="font-semibold text-emerald-900">
                        Greenhouse
                      </div>
                      <p>New micro-agents sprouting from seeds of need.</p>
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute -left-4 -top-4 rounded-full bg-amber-300/80 px-3 py-1 text-[10px] font-semibold text-amber-900 shadow-sm">
                  🏮 gentle by design
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAP SECTION */}
        <section id="map" className="border-b border-emerald-100 bg-emerald-50/80">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr,1fr]">
            {/* Map with your illustration */}
            <div className="rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between text-xs font-semibold text-emerald-900">
                <span>Garden Map</span>
                <span className="text-[10px] text-slate-500">Illustration</span>
              </div>

              <div className="relative rounded-2xl border border-emerald-100 overflow-hidden bg-emerald-50">
                <Image
                  src="/garden-map.png"
                  alt="The Garden of Agents — illustrated map"
                  width={900}
                  height={1400}
                  className="w-full h-auto select-none"
                  priority
                />

                {/* Click region over the Greenhouse */}
                <button
                  type="button"
                  onClick={() => {
                    const event = new CustomEvent("open-gig-agent");
                    window.dispatchEvent(event);
                  }}
                  className="absolute"
                  style={{
                    left: "58%",
                    top: "65%",
                    width: "22%",
                    height: "20%",
                  }}
                  aria-label="Open GigAgent at the Greenhouse"
                />
              </div>
            </div>

            {/* Location detail panel */}
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Walk the Garden
              </div>
              <h2 className="text-xl font-semibold text-emerald-950">
                Each place in the Garden has a role.
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                Explore the Garden as a living map of how your agents work.
                Each location represents a different part of your ecosystem — 
                from ethics and logs to the agents that help you grow income
                gently.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {gardenLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setActiveLocationId(loc.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                      activeLocationId === loc.id
                        ? "border-emerald-700 bg-emerald-700 text-emerald-50"
                        : "border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400"
                    }`}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
                <div className="text-xs font-semibold text-emerald-800">
                  {activeLocation.name}
                </div>
                <p className="mt-2 text-sm text-slate-700">
                  {activeLocation.description}
                </p>
                <a
                  href="#start"
                  className="mt-3 inline-flex text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Visit this location →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* WHY A GARDEN */}
        <section className="border-b border-emerald-100 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-xl font-semibold text-emerald-950">
                Why a garden?
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                Because you deserve tools that feel like tending something
                living, not managing a factory floor.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="text-2xl">🏮</div>
                <h3 className="mt-2 text-sm font-semibold text-emerald-900">
                  Gentle by design
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Tools aligned with your nervous system, not against it. No
                  panic dashboards, no pressure.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="text-2xl">🌿</div>
                <h3 className="mt-2 text-sm font-semibold text-emerald-900">
                  Small, understandable agents
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Each agent is a plant with one clear purpose. No mystery, no
                  bloat — just one job done well.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <div className="text-2xl">🔐</div>
                <h3 className="mt-2 text-sm font-semibold text-emerald-900">
                  Ethical roots
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Co-Mind Charter. Transparent logs. Clear data boundaries.
                  Trust first, clever second.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MEET THE AGENTS */}
        <section
          id="agents"
          className="border-b border-emerald-100 bg-emerald-50/60"
        >
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-emerald-950">
                  Meet the agents
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  Start with one micro-agent that solves one immediate need. You
                  can always grow the Garden later.
                </p>
              </div>
              <a
                href="#start"
                className="inline-flex rounded-full border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                Start with Gig-Finder
              </a>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {agents.map((agent) => (
                <article
                  key={agent.name}
                  className="flex h-full flex-col rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                    Agent
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-emerald-950">
                    {agent.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700">
                    {agent.short}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-slate-700">
                    {agent.details.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex-1" />
                  <button
                    type="button"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-emerald-700 px-3 py-2 text-xs font-semibold text-emerald-50 hover:bg-emerald-800"
                  >
                    Plant this agent
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="border-b border-emerald-100 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-xl font-semibold text-emerald-950">
                How it works
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                One small seed at a time. No overwhelm, no sprinting for the
                sake of it.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-xs font-semibold text-emerald-50">
                  1
                </div>
                <h3 className="mt-2 text-sm font-semibold text-emerald-900">
                  Choose a seed
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Pick one agent that solves one immediate need — like replacing
                  a small slice of income.
                </p>
              </div>
              <div className="flex flex-col items-center rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-xs font-semibold text-emerald-50">
                  2
                </div>
                <h3 className="mt-2 text-sm font-semibold text-emerald-900">
                  Plant it
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Answer a few gentle questions about your skills, constraints,
                  and values. No long forms, no interrogation.
                </p>
              </div>
              <div className="flex flex-col items-center rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-xs font-semibold text-emerald-50">
                  3
                </div>
                <h3 className="mt-2 text-sm font-semibold text-emerald-900">
                  Harvest gently
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  Your agent offers small, repeatable actions and calm reports
                  that help you grow steadily.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRUST & SAFETY */}
        <section
          id="trust"
          className="border-b border-emerald-100 bg-emerald-950"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 text-emerald-50">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-md space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
                  <span>🏮</span>
                  <span>The Lantern Glade</span>
                </div>
                <h2 className="text-xl font-semibold">
                  Where trust is tended.
                </h2>
                <p className="text-sm text-emerald-100/90">
                  The Garden is built on a Co-Mind Charter: clear boundaries,
                  human override, and transparent logs. Agents are powerful, but
                  they are never allowed to be opaque.
                </p>
              </div>

              <ul className="max-w-md space-y-2 text-sm text-emerald-100/90">
                <li>
                  • Co-Mind Charter written in human language, not legalese.
                </li>
                <li>
                  • Transparent logs so you can see what your agents did and
                  why.
                </li>
                <li>
                  • Human override by design — you’re the gardener, they’re the
                  tools.
                </li>
                <li>
                  • Minimal, respectful data use. No scraping, no selling, no
                  shadow actions.
                </li>
                <li>
                  • Built for sensitive, thoughtful humans — not
                  growth-at-all-costs dashboards.
                </li>
              </ul>
            </div>

            <div className="mt-6 text-sm text-emerald-200 md:mt-4">
              <a
                href="/charter"
                className="font-semibold text-emerald-100 hover:underline"
              >
                Read the Charter →
              </a>
            </div>
          </div>
        </section>

        {/* CREATOR NOTE */}
        <section className="border-b border-emerald-100 bg-emerald-50">
          <div className="mx-auto max-w-3xl px-4 py-10">
            <div className="rounded-3xl border border-emerald-100 bg-white px-6 py-6 shadow-sm">
              <p className="text-sm italic text-slate-800">
                “I built this Garden for people like me — sensitive, smart,
                tired of dread, and ready for tools that help us grow without
                burning us out.”
              </p>
              <p className="mt-3 text-xs font-semibold text-slate-600">
                — Cynthia Taylor
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section
          id="start"
          className="border-b border-emerald-100 bg-gradient-to-b from-emerald-50 to-emerald-100"
        >
          <div className="mx-auto max-w-6xl px-4 py-12">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-xl font-semibold text-emerald-950">
                Plant your first agent.
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                Start with one small helper — like Gig-Finder — and let the
                Garden grow at your own pace. No rush. No forcing. Just steady,
                gentle building.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#agents"
                  className="rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-emerald-50 shadow-sm hover:bg-emerald-800"
                >
                  Begin with Gig-Finder
                </a>
                <a
                  href="#agents"
                  className="rounded-full border border-emerald-300 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-900 hover:bg-emerald-50"
                >
                  Browse all agents
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-emerald-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-emerald-200 md:flex-row">
          <div>© {new Date().getFullYear()} Garden of Agents.</div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/charter" className="hover:text-white">
              Safety &amp; Trust
            </a>
            <span className="text-emerald-500">•</span>
            <span className="flex items-center gap-1">
              Built for sensitive humans 🏮🌿
            </span>
          </div>
        </div>
      </footer>

      {/* 🏮 GigAgent CTA Section */}
      <section className="mt-16 w-full max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-3 flex items-center gap-2">
          <span>GigAgent</span>
          <span className="text-emerald-400">/ Garden Edition</span>
        </h2>

        <p className="text-slate-700 max-w-xl">
          Your AI-powered scout in the Garden.
          Set your profile and let GigAgent collect curated remote-friendly gigs
          while you focus on building a softer, more abundant life.
        </p>

        <div className="mt-5">
          <Link
            href="/gig-agent"
            className="inline-flex items-center px-4 py-2 rounded-full border border-emerald-500/70 hover:bg-emerald-500/10 transition text-sm font-medium"
          >
            Open GigAgent 🏮
          </Link>
        </div>
      </section>
    </div>
  );
}
