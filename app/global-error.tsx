"use client";
// tamtam inspected 2026-05-21

import { useEffect } from "react";

export const dynamic = "force-dynamic";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[global-error]", error);
  }, [error]);

  return (
    <html>
      <body
        style={{
          margin: 0,
          padding: 24,
          background: "#0b1020",
          color: "#e5e7eb",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ fontSize: 18, margin: "0 0 12px" }}>Something went wrong</h1>
        <pre
          data-testid="global-error-message"
          style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", fontSize: 13, margin: "0 0 16px" }}
        >
          {error?.name ? `${error.name}: ` : ""}
          {error?.message || "Unknown error"}
          {error?.digest ? `\ndigest: ${error.digest}` : ""}
        </pre>
        <button onClick={() => reset()} style={{ marginRight: 12, padding: "8px 14px" }}>
          Try again
        </button>
        <button onClick={() => window.location.reload()} style={{ padding: "8px 14px" }}>
          Reload page
        </button>
      </body>
    </html>
  );
}
