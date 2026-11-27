"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStatus(res.ok ? "done" : "error");
  }

  return (
    <div style={{ textAlign: "center" }}>
      <p style={{
        fontSize: "0.65rem",
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: "#8a7e72",
        fontFamily: "Inter, sans-serif",
        fontWeight: 500,
        marginBottom: "1.2rem",
      }}>
        Recevoir les notes
      </p>

      {status === "done" ? (
        <p style={{ fontSize: "0.9rem", color: "#1c1a17", fontFamily: "var(--font-garamond), Georgia, serif", fontStyle: "italic" }}>
          C&apos;est noté.
        </p>
      ) : (
        <form
          onSubmit={submit}
          style={{
            display: "inline-flex",
            alignItems: "flex-end",
            gap: "0.8rem",
            borderBottom: "1px solid rgba(17,17,17,0.2)",
            paddingBottom: "0.4rem",
          }}
        >
          <input
            type="email"
            required
            placeholder="Votre adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              background: "none",
              border: "none",
              outline: "none",
              fontSize: "0.8rem",
              color: "#1c1a17",
              fontFamily: "Inter, sans-serif",
              width: 200,
              letterSpacing: "0.02em",
              paddingBottom: "0.1rem",
            }}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            aria-label="S'inscrire"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              color: "#1c1a17",
              display: "flex",
              alignItems: "center",
              opacity: status === "loading" ? 0.4 : 1,
              transition: "opacity 0.2s",
            }}
          >
            <svg viewBox="0 0 22 10" fill="none" width="22" height="10" aria-hidden="true">
              <path d="M0 5h20.5M16.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1"/>
            </svg>
          </button>
        </form>
      )}

      {status === "error" && (
        <p style={{ fontSize: "0.65rem", color: "#c0392b", fontFamily: "Inter, sans-serif", marginTop: "0.6rem" }}>
          Une erreur est survenue, réessaie.
        </p>
      )}
    </div>
  );
}
