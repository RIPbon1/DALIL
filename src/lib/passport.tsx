"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  POINTS,
  computeAchievements,
  computeStats,
  type Achievement,
  type Entry,
  type EntryKind,
} from "@/data/logic";
import { getBusinessByCode } from "@/data/businesses";

export interface CheckInResult {
  ok: boolean;
  businessId?: string;
  destination?: string;
  already?: boolean;
  awarded?: number;
  error?: string;
}

interface PassportCtx {
  entries: Entry[];
  ready: boolean;
  synced: boolean;
  guestId: string;
  has: (kind: EntryKind, ref: string) => boolean;
  toggleDestination: (slug: string) => Promise<void>;
  toggleExperience: (id: string) => Promise<void>;
  checkIn: (code: string) => Promise<CheckInResult>;
  reset: () => Promise<void>;
  stats: ReturnType<typeof computeStats>;
  achievements: Achievement[];
}

const Ctx = createContext<PassportCtx | null>(null);
const KEY_G = "dalil_guest";
const KEY_E = "dalil_entries";

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `g${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

export function PassportProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);
  const [synced, setSynced] = useState(false);
  const [guestId, setGuestId] = useState("");

  const apply = useCallback((e: Entry[]) => {
    setEntries(e);
    try {
      localStorage.setItem(KEY_E, JSON.stringify(e));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    let id = "";
    try {
      id = localStorage.getItem(KEY_G) ?? "";
      if (!id) {
        id = newId();
        localStorage.setItem(KEY_G, id);
      }
      const cached = localStorage.getItem(KEY_E);
      if (cached) setEntries(JSON.parse(cached) as Entry[]);
    } catch {
      id = id || newId();
    }
    setGuestId(id);
    fetch(`/api/passport?guest=${encodeURIComponent(id)}`)
      .then((r) => r.json())
      .then((d: { entries: Entry[] }) => {
        apply(d.entries);
        setSynced(true);
      })
      .catch(() => setSynced(false))
      .finally(() => setReady(true));
  }, [apply]);

  const has = useCallback(
    (kind: EntryKind, ref: string) =>
      entries.some((e) => e.kind === kind && e.ref === ref),
    [entries],
  );

  const mutate = useCallback(
    async (kind: "destination" | "experience", ref: string) => {
      const on = !entries.some((e) => e.kind === kind && e.ref === ref);
      const optimistic = on
        ? [
            ...entries,
            {
              kind,
              ref,
              points: POINTS[kind],
              via: "manual",
              createdAt: new Date().toISOString(),
            } as Entry,
          ]
        : entries.filter((e) => !(e.kind === kind && e.ref === ref));
      apply(optimistic);
      try {
        const r = await fetch("/api/passport", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ guest: guestId, kind, ref, on }),
        });
        if (!r.ok) throw new Error("bad");
        const d = (await r.json()) as { entries: Entry[] };
        apply(d.entries);
        setSynced(true);
      } catch {
        setSynced(false);
      }
    },
    [entries, guestId, apply],
  );

  const toggleDestination = useCallback(
    (slug: string) => mutate("destination", slug),
    [mutate],
  );
  const toggleExperience = useCallback(
    (id: string) => mutate("experience", id),
    [mutate],
  );

  const checkIn = useCallback(
    async (code: string): Promise<CheckInResult> => {
      try {
        const r = await fetch("/api/checkin", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ guest: guestId, code }),
        });
        const d = (await r.json()) as CheckInResult & { entries?: Entry[] };
        if (d.entries) apply(d.entries);
        setSynced(true);
        return d;
      } catch {
        // Offline / API unavailable: record locally so the demo keeps working.
        const b = getBusinessByCode(code);
        if (!b) return { ok: false, error: "unknown" };
        const next = [...entries];
        const already = next.some((e) => e.kind === "business" && e.ref === b.id);
        let awarded = 0;
        const now = new Date().toISOString();
        if (!already) {
          next.push({ kind: "business", ref: b.id, points: POINTS.business, via: "qr", createdAt: now });
          awarded += POINTS.business;
        }
        if (!next.some((e) => e.kind === "destination" && e.ref === b.destination)) {
          next.push({ kind: "destination", ref: b.destination, points: POINTS.destination, via: "qr", createdAt: now });
          awarded += POINTS.destination;
        }
        apply(next);
        setSynced(false);
        return { ok: true, businessId: b.id, destination: b.destination, already, awarded };
      }
    },
    [entries, guestId, apply],
  );

  const reset = useCallback(async () => {
    apply([]);
    try {
      await fetch(`/api/passport?guest=${encodeURIComponent(guestId)}`, { method: "DELETE" });
    } catch {
      /* ignore */
    }
  }, [guestId, apply]);

  const stats = useMemo(() => computeStats(entries), [entries]);
  const achievements = useMemo(() => computeAchievements(entries), [entries]);

  const value = useMemo(
    () => ({
      entries,
      ready,
      synced,
      guestId,
      has,
      toggleDestination,
      toggleExperience,
      checkIn,
      reset,
      stats,
      achievements,
    }),
    [entries, ready, synced, guestId, has, toggleDestination, toggleExperience, checkIn, reset, stats, achievements],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePassport() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePassport must be used within PassportProvider");
  return c;
}
