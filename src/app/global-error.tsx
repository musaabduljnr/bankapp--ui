"use client"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#F5F7FA", color: "#0A0D14", fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, sans-serif" }}>
        <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
          <h1 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>Something went wrong</h1>
          <p style={{ fontSize: "14px", color: "#64748B", maxWidth: "320px", marginBottom: "20px", wordBreak: "break-word" }}>
            {error?.message || "A critical error occurred. Please reload the app."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              backgroundColor: "#0A0D14",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "9999px",
              padding: "12px 24px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload app
          </button>
        </div>
      </body>
    </html>
  )
}
