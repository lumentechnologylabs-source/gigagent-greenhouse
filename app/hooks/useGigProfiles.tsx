import { useEffect, useState } from "react";

const STORAGE_KEY = "gigagent:profiles";
const SELECTED_KEY = "gigagent:selectedProfileId";

export type GigProfileMode = "standard" | "micro";

export type GigProfile = {
  id: string;
  name: string;
  role: string;
  keywords: string;
  limit: number;
  mode: GigProfileMode;
  createdAt: number;
  updatedAt: number;
};

export type GigProfileInput = {
  name: string;
  role: string;
  keywords: string;
  limit?: number;
  mode?: GigProfileMode;
};

type UseGigProfilesResult = {
  profiles: GigProfile[];
  selectedProfile: GigProfile | null;
  selectedProfileId: string | null;
  createProfile: (input: GigProfileInput) => GigProfile;
  updateProfile: (id: string, updates: Partial<GigProfileInput>) => void;
  deleteProfile: (id: string) => void;
  selectProfile: (id: string | null) => void;
  exportProfile: (id: string) => string | null;
  importProfile: (serialized: string) => GigProfile | null;
};

function safeParseProfiles(raw: string | null): GigProfile[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function useGigProfiles(): UseGigProfilesResult {
  const [profiles, setProfiles] = useState<GigProfile[]>([]);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(
    null
  );

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const rawProfiles = window.localStorage.getItem(STORAGE_KEY);
      const storedProfiles = safeParseProfiles(rawProfiles);
      setProfiles(storedProfiles);

      const rawSelected = window.localStorage.getItem(SELECTED_KEY);
      if (rawSelected && storedProfiles.some((p) => p.id === rawSelected)) {
        setSelectedProfileId(rawSelected);
      } else if (storedProfiles.length > 0) {
        // default to first if nothing selected
        setSelectedProfileId(storedProfiles[0].id);
      }
    } catch (err) {
      console.error("[GigProfiles] Failed to load profiles:", err);
    }
  }, []);

  // Persist profiles when they change
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    } catch (err) {
      console.error("[GigProfiles] Failed to save profiles:", err);
    }
  }, [profiles]);

  // Persist selectedProfileId when it changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (selectedProfileId) {
        window.localStorage.setItem(SELECTED_KEY, selectedProfileId);
      } else {
        window.localStorage.removeItem(SELECTED_KEY);
      }
    } catch (err) {
      console.error("[GigProfiles] Failed to save selected profile:", err);
    }
  }, [selectedProfileId]);

  const selectedProfile =
    profiles.find((p) => p.id === selectedProfileId) ?? null;

  function createProfile(input: GigProfileInput): GigProfile {
    const now = Date.now();
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `profile-${now}-${Math.random().toString(36).slice(2, 8)}`;

    const profile: GigProfile = {
      id,
      name: input.name.trim() || "Untitled profile",
      role: input.role.trim(),
      keywords: input.keywords.trim(),
      limit: input.limit ?? 10,
      mode: input.mode ?? "standard",
      createdAt: now,
      updatedAt: now,
    };

    setProfiles((prev) => [...prev, profile]);
    setSelectedProfileId(id);
    return profile;
  }

  function updateProfile(id: string, updates: Partial<GigProfileInput>): void {
    setProfiles((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...("name" in updates && updates.name !== undefined
                ? { name: updates.name.trim() || p.name }
                : {}),
              ...("role" in updates && updates.role !== undefined
                ? { role: updates.role.trim() }
                : {}),
              ...("keywords" in updates && updates.keywords !== undefined
                ? { keywords: updates.keywords.trim() }
                : {}),
              ...("limit" in updates && updates.limit !== undefined
                ? { limit: updates.limit }
                : {}),
              ...("mode" in updates && updates.mode !== undefined
                ? { mode: updates.mode }
                : {}),
              updatedAt: Date.now(),
            }
          : p
      )
    );
  }

  function deleteProfile(id: string): void {
    setProfiles((prev) => {
      const next = prev.filter((p) => p.id !== id);
      if (selectedProfileId === id) {
        setSelectedProfileId(next[0]?.id ?? null);
      }
      return next;
    });
  }

  function selectProfile(id: string | null): void {
    setSelectedProfileId(id);
  }

  // Export a single profile as a sharable string (base64 JSON)
  function exportProfile(id: string): string | null {
    const profile = profiles.find((p) => p.id === id);
    if (!profile) return null;
    try {
      const json = JSON.stringify(profile);
      const encoded =
        typeof window !== "undefined"
          ? window.btoa(json)
          : Buffer.from(json, "utf8").toString("base64");
      return encoded;
    } catch (err) {
      console.error("[GigProfiles] Failed to export profile:", err);
      return null;
    }
  }

  // Import a profile from a sharable string
  function importProfile(serialized: string): GigProfile | null {
    try {
      const json =
        typeof window !== "undefined"
          ? window.atob(serialized)
          : Buffer.from(serialized, "base64").toString("utf8");

      const raw = JSON.parse(json) as Partial<GigProfile>;

      const now = Date.now();
      const id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `profile-${now}-${Math.random().toString(36).slice(2, 8)}`;

      const profile: GigProfile = {
        id,
        name: (raw.name ?? "Imported profile").trim(),
        role: (raw.role ?? "").trim(),
        keywords: (raw.keywords ?? "").trim(),
        limit: typeof raw.limit === "number" ? raw.limit : 10,
        mode: raw.mode === "micro" ? "micro" : "standard",
        createdAt: now,
        updatedAt: now,
      };

      setProfiles((prev) => [...prev, profile]);
      setSelectedProfileId(id);

      return profile;
    } catch (err) {
      console.error("[GigProfiles] Failed to import profile:", err);
      return null;
    }
  }

  return {
    profiles,
    selectedProfile,
    selectedProfileId,
    createProfile,
    updateProfile,
    deleteProfile,
    selectProfile,
    exportProfile,
    importProfile,
  };
}
