"use client";

import { useState, useRef, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function EmailOTPPage() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [step, setStep] = useState<"email" | "otp">("email");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [resendCooldown, setResendCooldown] = useState(0);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const router = useRouter();
    const supabase = createClient();

    // Countdown timer for resend
    useEffect(() => {
        if (resendCooldown <= 0) return;
        const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
        return () => clearTimeout(t);
    }, [resendCooldown]);

    // Auto-focus first OTP box when step changes
    useEffect(() => {
        if (step === "otp") {
            setTimeout(() => inputRefs.current[0]?.focus(), 100);
        }
    }, [step]);

    /* ── Step 1: Send OTP ── */
    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const { error } = await supabase.auth.signInWithOtp({
            email: email.trim(),
            options: { shouldCreateUser: true },
        });

        setLoading(false);

        if (error) {
            setError(error.message);
        } else {
            setStep("otp");
            setResendCooldown(60);
        }
    };

    /* ── Step 2: Verify OTP ── */
    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = otp.join("");
        if (token.length < 6) {
            setError("Please enter the full 6-digit code.");
            return;
        }

        setLoading(true);
        setError("");

        const { error } = await supabase.auth.verifyOtp({
            email: email.trim(),
            token,
            type: "email",
        });

        setLoading(false);

        if (error) {
            setError(error.message);
            setOtp(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();
        } else {
            router.push("/");
            router.refresh();
        }
    };

    /* ── Resend OTP ── */
    const handleResend = async () => {
        if (resendCooldown > 0) return;
        setError("");
        setOtp(["", "", "", "", "", ""]);

        const { error } = await supabase.auth.signInWithOtp({
            email: email.trim(),
            options: { shouldCreateUser: true },
        });

        if (error) {
            setError(error.message);
        } else {
            setResendCooldown(60);
        }
    };

    /* ── OTP box key handling ── */
    const handleOtpChange = (index: number, value: string) => {
        const digit = value.replace(/\D/g, "").slice(-1);
        const newOtp = [...otp];
        newOtp[index] = digit;
        setOtp(newOtp);
        if (digit && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleOtpPaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
        if (pasted.length === 6) {
            setOtp(pasted.split(""));
            inputRefs.current[5]?.focus();
        }
    };

    return (
        <main
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                position: "relative",
            }}
        >
            {/* Decorative orbs */}
            <div style={{ position: "fixed", top: "15%", right: "10%", width: "280px", height: "280px", background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
            <div style={{ position: "fixed", bottom: "10%", left: "8%", width: "220px", height: "220px", background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

            <div
                className="glass-card animate-fade-in-up"
                style={{ maxWidth: "440px", width: "100%", padding: "44px 40px" }}
            >
                {/* Back button (on OTP step) */}
                {step === "otp" && (
                    <button
                        onClick={() => { setStep("email"); setOtp(["", "", "", "", "", ""]); setError(""); }}
                        style={{
                            display: "flex", alignItems: "center", gap: "6px",
                            background: "none", border: "none", cursor: "pointer",
                            color: "var(--text-muted)", fontSize: "13px", marginBottom: "24px",
                            padding: 0, transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                        Back
                    </button>
                )}

                {/* Icon */}
                <div
                    className="animate-float"
                    style={{
                        width: "64px", height: "64px", margin: "0 auto 24px",
                        background: step === "email"
                            ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                            : "linear-gradient(135deg, #10b981, #059669)",
                        borderRadius: "18px", display: "flex", alignItems: "center",
                        justifyContent: "center",
                        boxShadow: step === "email"
                            ? "0 10px 36px rgba(99,102,241,0.4)"
                            : "0 10px 36px rgba(16,185,129,0.35)",
                        transition: "all 0.4s ease",
                    }}
                >
                    {step === "email" ? (
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <polyline points="22,6 12,13 2,6" />
                        </svg>
                    ) : (
                        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    )}
                </div>

                {/* Title */}
                <h1 style={{ fontSize: "24px", fontWeight: 800, textAlign: "center", marginBottom: "8px", letterSpacing: "-0.3px" }}>
                    {step === "email" ? (
                        <span className="gradient-text">Sign in with Email</span>
                    ) : (
                        <span style={{ color: "var(--text-primary)" }}>Check your inbox</span>
                    )}
                </h1>
                <p style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "14px", marginBottom: "32px", lineHeight: 1.6 }}>
                    {step === "email"
                        ? "We'll send a 6-digit verification code to your email"
                        : <>We sent a code to <strong style={{ color: "var(--text-primary)" }}>{email}</strong></>}
                </p>

                {/* Error */}
                {error && (
                    <div className="alert-error" style={{ marginBottom: "20px" }}>
                        <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "1px" }}>
                                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                            {error}
                        </div>
                    </div>
                )}

                {/* ── STEP 1: Email form ── */}
                {step === "email" && (
                    <form onSubmit={handleSendOTP} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                        <div>
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="input-field"
                                required
                                autoFocus
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !email.trim()}
                            className="btn-primary"
                            style={{ width: "100%", justifyContent: "center" }}
                        >
                            {loading ? (
                                <><div className="spinner" /> Sending code…</>
                            ) : (
                                <>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                    Send Verification Code
                                </>
                            )}
                        </button>
                    </form>
                )}

                {/* ── STEP 2: OTP input ── */}
                {step === "otp" && (
                    <form onSubmit={handleVerifyOTP} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                        {/* 6-box OTP input */}
                        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }} onPaste={handleOtpPaste}>
                            {otp.map((digit, i) => (
                                <input
                                    key={i}
                                    ref={(el) => { inputRefs.current[i] = el; }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(i, e.target.value)}
                                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                                    style={{
                                        width: "52px",
                                        height: "60px",
                                        textAlign: "center",
                                        fontSize: "24px",
                                        fontWeight: 700,
                                        background: digit ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.04)",
                                        border: digit
                                            ? "2px solid rgba(99,102,241,0.6)"
                                            : "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: "14px",
                                        color: "var(--text-primary)",
                                        outline: "none",
                                        transition: "all 0.2s ease",
                                        fontFamily: "inherit",
                                        caretColor: "#6366f1",
                                        boxShadow: digit ? "0 0 16px rgba(99,102,241,0.2)" : "none",
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.border = "2px solid rgba(99,102,241,0.7)";
                                        e.target.style.boxShadow = "0 0 20px rgba(99,102,241,0.25)";
                                    }}
                                    onBlur={(e) => {
                                        e.target.style.border = digit
                                            ? "2px solid rgba(99,102,241,0.6)"
                                            : "1px solid rgba(255,255,255,0.1)";
                                        e.target.style.boxShadow = digit ? "0 0 16px rgba(99,102,241,0.2)" : "none";
                                    }}
                                />
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={loading || otp.join("").length < 6}
                            className="btn-primary"
                            style={{ width: "100%", justifyContent: "center" }}
                        >
                            {loading ? (
                                <><div className="spinner" /> Verifying…</>
                            ) : (
                                <>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Verify & Sign In
                                </>
                            )}
                        </button>

                        {/* Resend */}
                        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--text-muted)" }}>
                            Didn&apos;t receive it?{" "}
                            <button
                                type="button"
                                onClick={handleResend}
                                disabled={resendCooldown > 0}
                                style={{
                                    background: "none",
                                    border: "none",
                                    cursor: resendCooldown > 0 ? "not-allowed" : "pointer",
                                    color: resendCooldown > 0 ? "var(--text-muted)" : "#a5b4fc",
                                    fontWeight: 600,
                                    fontSize: "13px",
                                    padding: 0,
                                    fontFamily: "inherit",
                                    transition: "color 0.2s",
                                }}
                            >
                                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend code"}
                            </button>
                        </p>
                    </form>
                )}

                {/* Divider back to Google */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "28px 0 0" }}>
                    <div style={{ flex: 1, height: "1px", background: "var(--border-color)" }} />
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>or</span>
                    <div style={{ flex: 1, height: "1px", background: "var(--border-color)" }} />
                </div>

                <button
                    onClick={() => { window.location.href = "/auth/login"; }}
                    style={{
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                        width: "100%", marginTop: "16px", padding: "12px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: "12px", cursor: "pointer",
                        color: "var(--text-secondary)", fontSize: "14px", fontWeight: 500,
                        fontFamily: "inherit", transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                    }}
                >
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google instead
                </button>
            </div>
        </main>
    );
}
