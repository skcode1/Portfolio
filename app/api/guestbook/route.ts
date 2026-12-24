import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export type GuestbookNote = {
  id: string;
  name: string;
  message: string;
  color: string;
  rotate: number;
  createdAt: string;
};

const DATA_FILE = path.join(process.cwd(), "data", "guestbook.json");
const NOTE_COLORS = [
  "bg-[#F5E6D3] text-[#1A1918]",
  "bg-[#EAD7C5] text-[#1A1918]",
  "bg-[#E8D5B7] text-[#1A1918]",
  "bg-[#F2DFCA] text-[#1A1918]",
  "bg-[#E2CEB8] text-[#1A1918]",
];

async function readNotes(): Promise<GuestbookNote[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const notes = await readNotes();
  return NextResponse.json({ notes });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim().slice(0, 48);
    const message = String(body?.message ?? "").trim().slice(0, 240);

    if (!name || !message) {
      return NextResponse.json(
        { error: "Name and message are required." },
        { status: 400 }
      );
    }

    const notes = await readNotes();
    const newNote: GuestbookNote = {
      id: crypto.randomUUID(),
      name,
      message,
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      rotate: Number(((Math.random() - 0.5) * 4).toFixed(2)), // -2deg to +2deg
      createdAt: new Date().toISOString(),
    };

    const updated = [newNote, ...notes].slice(0, 100);

    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(updated, null, 2), "utf8");
    } catch {
      // Read-only filesystem fallback: client still persists note in localStorage
    }

    return NextResponse.json({ note: newNote }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Could not save note." },
      { status: 500 }
    );
  }
}
