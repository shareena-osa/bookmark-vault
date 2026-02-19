"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import type { User } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

type Bookmark = Database["public"]["Tables"]["bookmarks"]["Row"];

interface BookmarkManagerProps {
  user: User;
}

function getFaviconLetter(title: string, url: string) {
  const t = title?.trim();
  if (t) return t[0].toUpperCase();
  try {
    return new URL(url).hostname[0].toUpperCase();
  } catch {
    return "B";
  }
}

const gradients = [
  "linear-gradient(135deg,#6366f1,#8b5cf6)",
  "linear-gradient(135deg,#10b981,#059669)",
  "linear-gradient(135deg,#f59e0b,#ef4444)",
  "linear-gradient(135deg,#3b82f6,#06b6d4)",
  "linear-gradient(135deg,#ec4899,#8b5cf6)",
  "linear-gradient(135deg,#14b8a6,#3b82f6)",
];

function hashGradient(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return gradients[Math.abs(hash) % gradients.length];
}

export default function BookmarkManager({ user }: BookmarkManagerProps) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState("");
  const supabase = createClient();

  useEffect(() => {
    fetchBookmarks();

    const channel = supabase
      .channel("bookmarks-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          if (payload.eventType === "INSERT") {
            setBookmarks((prev) => [payload.new as Bookmark, ...prev]);
          } else if (payload.eventType === "DELETE") {
            setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id));
          } else if (payload.eventType === "UPDATE") {
            setBookmarks((prev) =>
              prev.map((b) => (b.id === payload.new.id ? (payload.new as Bookmark) : b))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.id]);

  const fetchBookmarks = async () => {
    try {
      const { data, error } = await supabase
        .from("bookmarks")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      setBookmarks(data || []);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBookmark = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    setAdding(true);
    try {
      const { error } = await supabase.from("bookmarks").insert({
        title: title.trim(),
        url: url.trim(),
        user_id: user.id,
      });
      if (error) throw error;
      setTitle("");
      setUrl("");
    } catch (error: unknown) {
      console.error("Error adding bookmark:", error);
      const err = error as { message?: string; code?: string };
      const message = err?.message || "Unknown error";
      const hint =
        err?.code === "42P01"
          ? "The bookmarks table doesn't exist. Run supabase-setup.sql in Supabase SQL Editor."
          : err?.code === "42501"
            ? "Permission denied. Check RLS policies in Supabase."
            : "Make sure you ran supabase-setup.sql in Supabase SQL Editor.";
      alert(`Failed to add bookmark: ${message}\n\n${hint}`);
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteBookmark = async (id: string) => {
    if (!confirm("Are you sure you want to delete this bookmark?")) return;
    try {
      const { error } = await supabase
        .from("bookmarks")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);
      if (error) throw error;
    } catch (error) {
      console.error("Error deleting bookmark:", error);
      alert("Failed to delete bookmark. Please try again.");
    }
  };

  const filtered = bookmarks.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.url.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 24px",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "3px solid rgba(99,102,241,0.2)",
            borderTop: "3px solid #6366f1",
            borderRadius: "50%",
            animation: "spin-slow 0.8s linear infinite",
          }}
        />
        <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
          Loading your bookmarks…
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Add Bookmark Form */}
      <div className="glass-card animate-fade-in-up" style={{ padding: "28px 32px" }}>
        {/* Section header */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: "17px", fontWeight: 700 }}>Add Bookmark</h2>
            <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "1px" }}>
              Save a new link to your vault
            </p>
          </div>
        </div>

        <form onSubmit={handleAddBookmark} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label htmlFor="title" className="form-label">Title</label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. GitHub, MDN Docs…"
                className="input-field"
                required
              />
            </div>
            <div>
              <label htmlFor="url" className="form-label">URL</label>
              <input
                id="url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="input-field"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={adding || !title.trim() || !url.trim()}
            className="btn-primary"
            style={{ alignSelf: "flex-end", minWidth: "160px" }}
          >
            {adding ? (
              <>
                <div className="spinner" />
                Saving…
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
                Save Bookmark
              </>
            )}
          </button>
        </form>
      </div>

      {/* Bookmarks List */}
      <div
        className="glass-card animate-fade-in-up"
        style={{ padding: "28px 32px", animationDelay: "80ms" }}
      >
        {/* List header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <h2 style={{ fontSize: "17px", fontWeight: 700 }}>
              Your Collection
            </h2>
            <span className="badge">{bookmarks.length} saved</span>
          </div>

          {/* Search */}
          {bookmarks.length > 0 && (
            <div style={{ position: "relative" }}>
              <svg
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                }}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search bookmarks…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
                style={{ paddingLeft: "36px", width: "220px", padding: "9px 14px 9px 36px" }}
              />
            </div>
          )}
        </div>

        <div className="divider" style={{ marginTop: 0, marginBottom: "16px" }} />

        {bookmarks.length === 0 ? (
          <div className="empty-state">
            <div
              style={{
                width: "64px",
                height: "64px",
                margin: "0 auto 20px",
                background: "rgba(99,102,241,0.1)",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <p style={{ fontSize: "16px", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "8px" }}>
              No bookmarks yet
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Add your first link above to start building your vault.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
              No results for &ldquo;<strong>{search}</strong>&rdquo;
            </p>
          </div>
        ) : (
          <div className="stagger" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {filtered.map((bookmark) => {
              const letter = getFaviconLetter(bookmark.title, bookmark.url);
              const grad = hashGradient(bookmark.id);
              let hostname = "";
              try {
                hostname = new URL(bookmark.url).hostname.replace("www.", "");
              } catch { }

              return (
                <div key={bookmark.id} className="bookmark-item">
                  {/* Favicon */}
                  <div
                    className="favicon-circle"
                    style={{ background: grad }}
                  >
                    {letter}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <a
                      href={bookmark.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        display: "block",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#a5b4fc")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                    >
                      {bookmark.title}
                    </a>
                    <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "4px" }}>
                      {hostname && (
                        <span
                          style={{
                            fontSize: "12px",
                            color: "var(--text-muted)",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: "260px",
                          }}
                        >
                          🔗 {hostname}
                        </span>
                      )}
                      <span style={{ fontSize: "11px", color: "var(--text-muted)", flexShrink: 0 }}>
                        {new Date(bookmark.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                    <a
                      href={bookmark.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "7px 12px",
                        background: "rgba(99,102,241,0.1)",
                        border: "1px solid rgba(99,102,241,0.2)",
                        borderRadius: "9px",
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "#a5b4fc",
                        textDecoration: "none",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.2)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(99,102,241,0.1)";
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      Visit
                    </a>
                    <button
                      onClick={() => handleDeleteBookmark(bookmark.id)}
                      className="btn-danger"
                      aria-label="Delete bookmark"
                      style={{ padding: "7px 10px" }}
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
