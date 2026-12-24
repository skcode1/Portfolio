"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import type { GuestbookNote } from "@/app/api/guestbook/route";

const STORAGE_KEY = "portfolio_guestbook_notes";

export function GuestbookBoard() {
  const [notes, setNotes] = useState<GuestbookNote[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/guestbook", { cache: "no-store" });
        const data = res.ok ? await res.json() : { notes: [] };
        const serverNotes: GuestbookNote[] = Array.isArray(data.notes)
          ? data.notes
          : [];
        const localRaw = localStorage.getItem(STORAGE_KEY);
        const localNotes: GuestbookNote[] = localRaw
          ? JSON.parse(localRaw)
          : [];

        // Merge without duplicates, keeping newest first
        const map = new Map<string, GuestbookNote>();
        [...serverNotes, ...localNotes].forEach((n) => {
          if (n?.id && !map.has(n.id)) map.set(n.id, n);
        });
        const merged = Array.from(map.values()).sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        if (active) setNotes(merged);
      } catch {
        try {
          const localRaw = localStorage.getItem(STORAGE_KEY);
          if (active && localRaw) setNotes(JSON.parse(localRaw));
        } catch {
          // Ignore storage read errors
        }
      } finally {
        if (active) setLoaded(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanMessage) {
      setError("Please enter both your name and a short note.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, message: cleanMessage }),
      });

      const data = await res.json();
      if (!res.ok || !data?.note) {
        setError(data?.error ?? "Could not pin your note. Try again.");
        return;
      }

      const next = [data.note as GuestbookNote, ...notes];
      setNotes(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }

      setName("");
      setMessage("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-16">
      <div className="mb-6">
        <h1 className="section-heading text-[#1A1918] dark:text-[#F4F4F5]">
          Guestbook{" "}
          <span className="text-[#5A3A22] dark:text-[#C89B74]">Board.</span>
        </h1>
        <p className="section-lead mt-2 text-[#5C5650] dark:text-[#A1A1AA]">
          Leave a quick note, thought, or hello.
        </p>
      </div>

      {/* Hanging Notice Board with Pendulum Sway */}
      <div className="relative flex w-full flex-col items-center pt-8">
        {/* Fixed Brass wall pin / nail */}
        <div
          aria-hidden="true"
          className="absolute top-0 z-30 h-3.5 w-3.5 rounded-full border border-[#5A3A22]/60 bg-[#C89B74] shadow-sm dark:border-black/40"
        />

        {/* Swinging cords + Notice Board */}
        <div className="animate-board-pendulum flex w-full flex-col items-center">
          {/* Hanging cords */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 36"
            className="pointer-events-none z-10 -mt-6 h-9 w-[min(92%,620px)] text-[#5A3A22]/70 dark:text-[#C89B74]/75"
          >
            <line x1="300" y1="0" x2="60" y2="36" stroke="currentColor" strokeWidth="1.5" />
            <line x1="300" y1="0" x2="540" y2="36" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          {/* Unified Notice Board Frame */}
          <div className="relative w-full overflow-hidden rounded-2xl border border-[#5A3A22]/20 shadow-[0_18px_40px_rgba(0,0,0,0.28)] dark:border-white/10">
        {/* Corner brass mounting studs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-2.5 z-30 h-2.5 w-2.5 rounded-full border border-black/30 bg-[#C89B74] shadow-sm"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 z-30 h-2.5 w-2.5 rounded-full border border-black/30 bg-[#C89B74] shadow-sm"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-2.5 z-30 h-2.5 w-2.5 rounded-full border border-black/30 bg-[#C89B74] shadow-sm"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 z-30 h-2.5 w-2.5 rounded-full border border-black/30 bg-[#C89B74] shadow-sm"
        />

        {/* Top Composer Rail — /images/Group 3016529(1).png */}
        <div className="relative overflow-hidden border-b border-[#5A3A22]/20 dark:border-white/10">
          <Image
            src="/images/Group 3016529(1).png"
            alt="Notice board header rail"
            fill
            unoptimized
            className="pointer-events-none origin-left scale-x-[1.16] scale-y-[1.06] object-cover object-left"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/25" />

          <form
            onSubmit={handleSubmit}
            className="relative z-10 p-5 sm:px-7 sm:py-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={48}
                placeholder="Your name"
                className="rounded-lg border border-[#5A3A22]/35 bg-[#F6F5F1]/90 px-3.5 py-2.5 font-amatic text-[22px] font-bold tracking-[0.04em] text-[#1A1918] placeholder:text-[#5C5650] focus:border-[#C89B74] focus:outline-none focus:ring-2 focus:ring-[#C89B74]/40 dark:bg-[#121215]/90 dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA] sm:col-span-3"
              />
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={240}
                placeholder="Write a note to pin on the board..."
                className="rounded-lg border border-[#5A3A22]/35 bg-[#F6F5F1]/90 px-3.5 py-2.5 font-amatic text-[22px] font-bold tracking-[0.04em] text-[#1A1918] placeholder:text-[#5C5650] focus:border-[#C89B74] focus:outline-none focus:ring-2 focus:ring-[#C89B74]/40 dark:bg-[#121215]/90 dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA] sm:col-span-7"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-lg bg-[#1A1918] px-4 py-2.5 font-amatic text-[22px] font-bold tracking-[0.06em] text-[#F6F5F1] shadow-md transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-[#C89B74] dark:text-[#09090B] sm:col-span-2"
              >
                {submitting ? "Pinning..." : "Pin Note →"}
              </button>
            </div>

            {error && (
              <p className="mt-2.5 text-[13px] font-medium text-[#FEE2E2] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                {error}
              </p>
            )}
          </form>
        </div>

        {/* Bottom Pinned Notes Surface — /images/Group 3016529.png (full-bleed, no right gap) */}
        <div className="relative min-h-[260px] overflow-hidden">
          <Image
            src="/images/Group 3016529.png"
            alt="Wooden notice board"
            fill
            unoptimized
            className="pointer-events-none scale-[1.06] object-cover object-left"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/20" />

          <div className="relative z-10 p-6 sm:p-8">
            {!loaded ? (
              <p className="py-12 text-center font-mono text-[12px] text-[#F6F5F1]">
                Loading board...
              </p>
            ) : notes.length === 0 ? (
              <div className="flex min-h-[190px] flex-col items-center justify-center text-center">
                <p className="font-amatic text-[38px] font-bold tracking-[0.06em] text-[#F6F5F1] drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
                  No notes pinned yet.
                </p>
                <p className="mt-1 text-[14px] text-[#F6F5F1]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                  Be the first to leave a sticky note on the notice board above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {notes.map((note) => (
                  <article
                    key={note.id}
                    style={{ transform: `rotate(${note.rotate}deg)` }}
                    className={`relative rounded-xl border border-[#5A3A22]/25 p-5 pt-7 shadow-[0_10px_24px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.02] ${note.color}`}
                  >
                    {/* Brass thumbtack pin */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-2.5 h-3 w-3 -translate-x-1/2 rounded-full border border-[#5A3A22]/50 bg-[#C89B74] shadow-sm"
                    />
                    <p className="break-words font-amatic text-[26px] font-bold leading-[1.2] tracking-[0.03em]">
                      “{note.message}”
                    </p>
                    <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-[#5A3A22]/15 pt-2.5">
                      <span className="font-amatic text-[20px] font-bold tracking-[0.06em] text-[#5A3A22]">
                        — {note.name}
                      </span>
                      <span className="font-mono text-[10px] text-[#5C5650]">
                        {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
        </div>
      </div>
    </div>
  );
}
