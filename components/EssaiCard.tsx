"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { EssaiMeta } from "@/lib/essais";
import { formatDate } from "@/lib/utils";
import AudioPlayer from "@/components/AudioPlayer";

export default function EssaiCard({ essai }: { essai: EssaiMeta }) {
  const [read, setRead] = useState(false);

  useEffect(() => {
    try {
      const reads: string[] = JSON.parse(localStorage.getItem("arietta-reads") || "[]");
      setRead(reads.includes(essai.slug));
    } catch {}
  }, [essai.slug]);


  const pillStyle = {
    display: "inline-flex" as const,
    alignItems: "center",
    gap: "0.35rem",
    border: "1px solid #7a5c2e",
    borderRadius: 9999,
    padding: "0.25rem 0.65rem",
    fontSize: "0.68rem",
    letterSpacing: "0.1em",
    textTransform: "uppercase" as const,
    color: "#7a5c2e",
    fontFamily: "Inter, sans-serif",
    fontWeight: 500,
    backgroundColor: "rgba(122,92,46,0.08)",
    textDecoration: "none",
  };

  return (
    <li className="py-4 list-none">
      {/* Desktop */}
      <div className="hidden sm:flex sm:items-center sm:gap-6">
        <div className="shrink-0 w-28 flex items-center gap-2">
          <time className="text-[0.63rem] tracking-[0.12em] uppercase text-[#8a7e72]">
            {formatDate(essai.date)}
          </time>
          {read && <span className="text-[0.6rem] italic text-[#8a7e72]">Lu</span>}
        </div>
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/${essai.slug}`}
            className="font-serif text-[1.2rem] text-[#1c1a17] transition-colors duration-300"
            style={{ textDecoration: "none" }}
            onMouseEnter={e => e.currentTarget.style.color = "#7a5c2e"}
            onMouseLeave={e => e.currentTarget.style.color = "#1c1a17"}
          >
            {essai.title}
          </Link>
          <div className="flex items-center gap-2 shrink-0">
            <Link href={`/${essai.slug}`} className="hover:opacity-70 transition-opacity" style={pillStyle}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
              </svg>
              Lire
            </Link>
            <AudioPlayer src={essai.audio} />
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="sm:hidden">
        <div className="flex items-center gap-2 mb-2">
          <time className="text-[0.7rem] tracking-[0.12em] uppercase text-[#8a7e72]">
            {formatDate(essai.date)}
          </time>
          {read && <span className="text-[0.6rem] italic text-[#8a7e72]">Lu</span>}
        </div>
        <Link
          href={`/${essai.slug}`}
          className="font-serif text-[1.35rem] leading-snug text-[#1c1a17] block mb-3 transition-colors duration-300"
          style={{ textDecoration: "none" }}
          onMouseEnter={e => e.currentTarget.style.color = "#7a5c2e"}
          onMouseLeave={e => e.currentTarget.style.color = "#1c1a17"}
        >
          {essai.title}
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/${essai.slug}`} className="hover:opacity-70 transition-opacity" style={pillStyle}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            Lire
          </Link>
          <AudioPlayer src={essai.audio} />
        </div>
      </div>
    </li>
  );
}
