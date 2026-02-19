import { createClient } from "@/utils/supabase/server";
import BookmarkManager from "@/components/BookmarkManager";
import AuthButton from "@/components/AuthButton";

export default async function Home({
  searchParams,
}: {
  searchParams: { error?: string; error_description?: string };
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const error = searchParams?.error;
  const errorDescription = searchParams?.error_description;

  if (!user) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          padding: "24px",
        }}
      >
        {/* Decorative orbs */}
        <div
          style={{
            position: "fixed",
            top: "15%",
            left: "10%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "fixed",
            bottom: "10%",
            right: "8%",
            width: "250px",
            height: "250px",
            background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Login card */}
        <div
          className="glass-card animate-fade-in-up"
          style={{
            maxWidth: "420px",
            width: "100%",
            padding: "48px 40px",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Logo icon */}
          <div
            className="animate-float"
            style={{
              width: "72px",
              height: "72px",
              margin: "0 auto 28px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              borderRadius: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 12px 40px rgba(99,102,241,0.4)",
            }}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </div>

          <h1
            style={{
              fontSize: "28px",
              fontWeight: 800,
              marginBottom: "10px",
              letterSpacing: "-0.5px",
            }}
          >
            <span className="gradient-text">Bookmark Vault</span>
          </h1>

          <p
            style={{
              fontSize: "15px",
              color: "var(--text-secondary)",
              marginBottom: "32px",
              lineHeight: 1.6,
            }}
          >
            Your personal space to save, organize,
            <br />
            and revisit the web — beautifully.
          </p>

          {error && (
            <div className="alert-error" style={{ marginBottom: "24px", textAlign: "left" }}>
              <p style={{ fontWeight: 600, marginBottom: "4px" }}>Authentication Error</p>
              <p style={{ opacity: 0.8 }}>{errorDescription || error}</p>
            </div>
          )}

          <AuthButton />

          <p
            style={{
              marginTop: "24px",
              fontSize: "12px",
              color: "var(--text-muted)",
            }}
          >
            Secure sign-in powered by Google OAuth &amp; Supabase
          </p>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        position: "relative",
        padding: "32px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <header
          className="glass-card animate-fade-in-up"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 28px",
            marginBottom: "28px",
            borderRadius: "18px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 20px rgba(99,102,241,0.35)",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div>
              <h1
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  letterSpacing: "-0.3px",
                }}
              >
                <span className="gradient-text">Bookmark Vault</span>
              </h1>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "1px" }}>
                Your personal collection
              </p>
            </div>
          </div>
          <AuthButton />
        </header>

        <BookmarkManager user={user} />
      </div>
    </main>
  );
}
