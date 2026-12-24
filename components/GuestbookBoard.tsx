"use client";

import { useEffect, useState, type FormEvent } from "react";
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
        <h2 className="sub-heading text-[#1A1918] dark:text-[#F4F4F5]">
          Guestbook{" "}
          <span className="text-[#5A3A22] dark:text-[#C89B74]">Board.</span>
        </h2>
        <p className="mt-1.5 text-[14.5px] text-[#5C5650] dark:text-[#A1A1AA]">
          Leave a quick note, thought, or hello — it gets pinned straight to the
          board.
        </p>
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 rounded-2xl border border-[#5A3A22]/15 bg-[#F6F5F1] p-5 dark:border-white/10 dark:bg-[#121215]"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={48}
            placeholder="Your name"
            className="rounded-lg border border-[#5A3A22]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#1A1918] placeholder:text-[#6B6560] focus:border-[#5A3A22] focus:outline-none dark:border-white/15 dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#C89B74] sm:col-span-3"
          />
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={240}
            placeholder="Write a note to pin on the board..."
            className="rounded-lg border border-[#5A3A22]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#1A1918] placeholder:text-[#6B6560] focus:border-[#5A3A22] focus:outline-none dark:border-white/15 dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#C89B74] sm:col-span-7"
          />
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-lg bg-[#1A1918] px-4 py-2.5 text-[13.5px] font-medium text-[#ECEBE6] transition-opacity hover:opacity-85 disabled:opacity-50 dark:bg-[#C89B74] dark:text-[#09090B] sm:col-span-2"
          >
            {submitting ? "Pinning..." : "Pin Note →"}
          </button>
        </div>

        {error && (
          <p className="mt-2.5 text-[12.5px] text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </form>

      {/* Sticky Board */}
      <div className="min-h-[220px] rounded-2xl border border-dashed border-[#5A3A22]/25 bg-[#E7E2D8]/50 p-6 dark:border-white/15 dark:bg-[#121215]/60">
        {!loaded ? (
          <p className="py-12 text-center font-mono text-[12px] text-[#6B6560] dark:text-[#71717A]">
            Loading board...
          </p>
        ) : notes.length === 0 ? (
          <div className="flex min-h-[160px] flex-col items-center justify-center text-center">
            <p className="font-amatic text-[32px] font-bold tracking-[0.06em] text-[#5A3A22] dark:text-[#C89B74]">
              No notes pinned yet.
            </p>
            <p className="mt-1 text-[13.5px] text-[#5C5650] dark:text-[#A1A1AA]">
              Be the first to leave a sticky note on the board above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <article
                key={note.id}
                style={{ transform: `rotate(${note.rotate}deg)` }}
                className={`relative rounded-xl border border-[#5A3A22]/20 p-5 pt-7 shadow-[0_8px_20px_rgba(0,0,0,0.14)] transition-transform duration-200 hover:z-10 hover:rotate-0 hover:scale-[1.02] ${note.color}`}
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
  );
}
