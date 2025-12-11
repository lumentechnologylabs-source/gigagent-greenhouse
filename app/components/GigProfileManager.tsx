"use client";

import { useState } from "react";
import {
  useGigProfiles,
  GigProfile,
  GigProfileMode,
} from "@/app/hooks/useGigProfiles";

type GigProfileManagerProps = {
  onUseProfile?: (profile: GigProfile) => void;
};

export default function GigProfileManager({ onUseProfile }: GigProfileManagerProps) {
  const {
    profiles,
    selectedProfileId,
    createProfile,
    updateProfile,
    deleteProfile,
    selectProfile,
    exportProfile,
    importProfile,
  } = useGigProfiles();

  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newKeywords, setNewKeywords] = useState("");
  const [newLimit, setNewLimit] = useState("10");
  const [newMode, setNewMode] = useState<GigProfileMode>("standard");

  const [importCode, setImportCode] = useState("");
  const [isImporting, setIsImporting] = useState(false);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!newRole.trim()) {
      alert("Please enter at least a role for this profile.");
      return;
    }

    const limitNum = Number(newLimit) || 10;

    const profile = createProfile({
      name: newName || newRole,
      role: newRole,
      keywords: newKeywords,
      limit: limitNum,
      mode: newMode,
    });

    setNewName("");
    setNewRole("");
    setNewKeywords("");
    setNewLimit("10");
    setNewMode("standard");
    setShowCreate(false);

    if (onUseProfile) {
      onUseProfile(profile);
    }
  }

  function handleUse(profile: GigProfile) {
    selectProfile(profile.id);
    if (onUseProfile) {
      onUseProfile(profile);
    }
  }

  function handleEdit(profile: GigProfile) {
    const name = window.prompt("Profile name:", profile.name) ?? profile.name;
    const role = window.prompt("Role:", profile.role) ?? profile.role;
    const keywords =
      window.prompt("Keywords (comma-separated):", profile.keywords) ??
      profile.keywords;
    const limitStr =
      window.prompt("Limit (number of gigs):", String(profile.limit)) ??
      String(profile.limit);
    const limit = Number(limitStr) || profile.limit;
    const mode =
      (window
        .prompt(
          "Mode (standard or micro):",
          profile.mode === "micro" ? "micro" : "standard"
        )
        ?.trim()
        .toLowerCase() as GigProfileMode) || profile.mode;

    updateProfile(profile.id, {
      name,
      role,
      keywords,
      limit,
      mode: mode === "micro" ? "micro" : "standard",
    });
  }

  function handleDelete(profile: GigProfile) {
    const ok = window.confirm(
      `Delete profile "${profile.name}"?\nThis cannot be undone.`
    );
    if (!ok) return;
    deleteProfile(profile.id);
  }

  function handleShare(profile: GigProfile) {
    const code = exportProfile(profile.id);
    if (!code) {
      alert("Could not export this profile. Please try again.");
      return;
    }
    // Simple UX: show a prompt where they can copy the code
    window.prompt(
      "Copy this profile code and share it with another wanderer:",
      code
    );
  }

  function handleImport(e: React.FormEvent) {
    e.preventDefault();
    if (!importCode.trim()) return;
    const profile = importProfile(importCode.trim());
    if (!profile) {
      alert("Could not import this profile. Please check the code.");
      return;
    }
    setImportCode("");
    setIsImporting(false);
    if (onUseProfile) {
      onUseProfile(profile);
    }
  }

  return (
    <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-950/70 p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <span>Profiles</span>
            <span className="text-xs px-2 py-0.5 rounded-full border border-emerald-500/60 text-emerald-300">
              Lanterns in the Garden
            </span>
          </h2>
          <p className="text-xs text-slate-400 max-w-md">
            Save different versions of yourself as profiles and switch between
            them when searching for gigs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="text-xs px-3 py-1.5 rounded-full border border-emerald-500/70 hover:bg-emerald-500/10"
          >
            {showCreate ? "Cancel" : "New profile"}
          </button>
          <button
            type="button"
            onClick={() => setIsImporting((v) => !v)}
            className="text-xs px-3 py-1.5 rounded-full border border-sky-500/70 hover:bg-sky-500/10"
          >
            {isImporting ? "Cancel import" : "Import profile"}
          </button>
        </div>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="mb-5 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_auto]"
        >
          <input
            className="rounded-lg bg-slate-950/70 border border-slate-700 px-3 py-2 text-xs"
            placeholder="Profile name (e.g. 'Remote Email Specialist')"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            className="rounded-lg bg-slate-950/70 border border-slate-700 px-3 py-2 text-xs"
            placeholder="Role (required)"
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
          />
          <input
            className="rounded-lg bg-slate-950/70 border border-slate-700 px-3 py-2 text-xs"
            placeholder="Keywords (comma-separated)"
            value={newKeywords}
            onChange={(e) => setNewKeywords(e.target.value)}
          />
          <div className="flex gap-2">
            <input
              type="number"
              min={1}
              max={50}
              className="w-20 rounded-lg bg-slate-950/70 border border-slate-700 px-3 py-2 text-xs"
              placeholder="Limit"
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
            />
            <select
              className="flex-1 rounded-lg bg-slate-950/70 border border-slate-700 px-3 py-2 text-xs"
              value={newMode}
              onChange={(e) =>
                setNewMode(e.target.value as GigProfileMode)
              }
            >
              <option value="standard">Standard</option>
              <option value="micro">Micro (local / creative)</option>
            </select>
          </div>

          <button
            type="submit"
            className="text-xs px-3 py-2 rounded-lg bg-emerald-500/90 text-slate-950 font-medium hover:bg-emerald-400"
          >
            Save
          </button>
        </form>
      )}

      {isImporting && (
        <form onSubmit={handleImport} className="mb-5 space-y-2">
          <label className="text-xs text-slate-300">
            Paste a profile code to import:
          </label>
          <textarea
            className="w-full rounded-lg bg-slate-950/70 border border-slate-700 px-3 py-2 text-xs"
            rows={2}
            value={importCode}
            onChange={(e) => setImportCode(e.target.value)}
          />
          <button
            type="submit"
            className="text-xs px-3 py-1.5 rounded-lg bg-sky-500/90 text-slate-950 font-medium hover:bg-sky-400"
          >
            Import
          </button>
        </form>
      )}

      {profiles.length === 0 ? (
        <p className="text-xs text-slate-400">
          No profiles yet. Create one to save your current setup as a lantern in
          the Garden.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {profiles.map((profile) => {
            const isSelected = profile.id === selectedProfileId;
            const modeLabel =
              profile.mode === "micro" ? "Micro / local" : "Standard";

            return (
              <div
                key={profile.id}
                className={`rounded-xl border px-3 py-3 text-xs ${
                  isSelected
                    ? "border-emerald-400/80 bg-slate-900/80"
                    : "border-slate-800 bg-slate-950/60"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🏮</span>
                      <h3 className="font-semibold text-slate-50">
                        {profile.name}
                      </h3>
                    </div>
                    <p className="text-slate-300 mt-1">
                      {profile.role || "No role set"}
                    </p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-slate-700 text-slate-400">
                    {modeLabel}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">
                  {profile.keywords || "No keywords yet"}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleUse(profile)}
                      className="px-2.5 py-1 rounded-full border border-emerald-500/70 text-[11px] text-emerald-300 hover:bg-emerald-500/10"
                    >
                      {isSelected ? "Using" : "Use"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEdit(profile)}
                      className="px-2.5 py-1 rounded-full border border-slate-700 text-[11px] text-slate-300 hover:bg-slate-700/30"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleShare(profile)}
                      className="px-2.5 py-1 rounded-full border border-sky-500/70 text-[11px] text-sky-300 hover:bg-sky-500/10"
                    >
                      Share
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(profile)}
                      className="px-2.5 py-1 rounded-full border border-rose-500/70 text-[11px] text-rose-300 hover:bg-rose-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
