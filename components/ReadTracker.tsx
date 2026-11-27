"use client";

import { useEffect } from "react";

export default function ReadTracker({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      const reads: string[] = JSON.parse(localStorage.getItem("arietta-reads") || "[]");
      if (!reads.includes(slug)) {
        localStorage.setItem("arietta-reads", JSON.stringify([...reads, slug]));
      }
    } catch {}
  }, [slug]);
  return null;
}
