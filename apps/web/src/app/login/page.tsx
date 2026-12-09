"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getSupabaseClient } from "../../lib/supabase";

const LEFT_BADGES = ["<2 sec answer", "Regional language", "Pay as you go"];

// 26 bars, tallest in the middle (bell shaped).
const WAVE_HEIGHTS = Array.from({ length: 26 }, (_, i) => {
  const mid = 12.5;
  const dist = Math.abs(i - mid) / mid;
  const factor = Math.cos((dist * Math.PI) / 2);
  return Math.round(34 + factor * 116);
});

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='64' height='64' filter='url(%23n)' opacity='0.6'/></svg>\")";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"password" | "otp">("password");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    let active = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active && data.session) {
          router.replace("/dashboard");
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const supabase = getSupabaseClient();
      if (!supabase) {
        throw new Error("Authentication is not configured. Please contact support.");
      }
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) throw signInError;
      router.push("/dashboard");
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleSendOtp() {
    setBusy(true); setError("");
    try {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error("Auth not configured");
      const { error } = await supabase.auth.signInWithOtp({ email: email.trim() });
      if (error) throw error;
      setOtpSent(true);
    } catch (e) { setError(e instanceof Error ? e.message : "Failed to send OTP"); }
    finally { setBusy(false); }
  }

  async function handleVerifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const supabase = getSupabaseClient();
      if (!supabase) throw new Error("Auth not configured");
      const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: otp.trim(), type: "email" });
      if (error) throw error;
      router.push("/dashboard"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Invalid OTP"); }
    finally { setBusy(false); }
  }

  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-hidden bg-white p-3 font-sans text-tx"
      style={{ colorScheme: "light" }}
    >
      <style>{`
        @font-face{font-family:"Season Mix";src:url("/fonts/season-mix.woff2") format("woff2");font-display:swap;font-weight:300 900;font-style:normal}
        .login-display{font-family:"Season Mix",Georgia,serif}
        @keyframes login-eq{0%{transform:scaleY(.32)}50%{transform:scaleY(1)}100%{transform:scaleY(.32)}}
        .login-eq-bar{transform-origin:bottom;animation:login-eq 2.4s ease-in-out infinite}
        @media (prefers-reduced-motion:reduce){.login-eq-bar{animation:none}}
      `}</style>

      <div className="mx-auto flex min-h-[calc(100dvh_-_24px)] w-full flex-col gap-3 md:h-[calc(100dvh_-_24px)] md:flex-row md:gap-4">
        {/* LEFT PANEL */}
        <aside
          className="relative flex min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[20px] p-8 md:w-[32%]"
          style={{
            background:
              "linear-gradient(180deg,#ffe4c8 0%,#ffb072 18%,#f97316 42%,#c2410c 68%,#5c2410 100%)",
          }}
        >
          {/* top-left glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(80% 60% at 0% 0%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 60%)",
            }}
            aria-hidden="true"
          />
          {/* grain */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
            style={{ backgroundImage: GRAIN, backgroundSize: "64px 64px" }}
            aria-hidden="true"
          />
          {/* waveform bars */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex h-[190px] items-end justify-between gap-[3px] px-3 opacity-20 sm:gap-1.5 sm:px-4"
            aria-hidden="true"
          >
            {WAVE_HEIGHTS.map((h, i) => (
              <span
                key={i}
                className="login-eq-bar w-1.5 shrink-0 rounded-full bg-white sm:w-2"
                style={{ height: `${h}px`, animationDelay: `${(i % 8) * 0.14}s` }}
              />
            ))}
          </div>

          {/* logo */}
          <div className="relative z-10">
            <span className="text-[34px] font-extrabold tracking-[-0.02em] text-[#2c1206]">
              SwarSathi
            </span>
          </div>

          {/* bottom content */}
          <div className="relative z-10">
            <h1 className="login-display m-0 max-w-[12ch] text-[38px] font-bold leading-[1.08] text-white sm:text-[42px]">
              Every lead, answered.
            </h1>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-[1.6] text-white/85">
              The AI calling agent for Indian businesses — calls, qualifies, and books, all in one
              console.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {LEFT_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-solid border-white/40 bg-[rgba(40,15,5,0.30)] px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </aside>

        {/* RIGHT PANEL */}
        <section className="flex w-full flex-1 items-center justify-center rounded-[20px] bg-white px-4 py-8 sm:px-8 md:py-10">
          <div className="w-full max-w-[420px]">
            <h2 className="m-0 text-[30px] font-bold tracking-[-0.02em] text-tx">Welcome back</h2>
            <p className="m-0 mt-2 text-[15px] text-tx-tertiary">
              Log in to your SwarSathi console
            </p>

            <div className="mt-8 flex gap-2 rounded-[10px] bg-[#f6f6f6] p-1">
              <button
                type="button"
                onClick={() => { setMode("password"); setError(""); }}
                className={`h-9 flex-1 cursor-pointer rounded-[8px] border-0 text-[13px] font-medium transition-colors ${mode === "password" ? "bg-white text-tx shadow-sm" : "bg-transparent text-tx-tertiary hover:text-tx"}`}
              >
                Password
              </button>
              <button
                type="button"
                onClick={() => { setMode("otp"); setError(""); }}
                className={`h-9 flex-1 cursor-pointer rounded-[8px] border-0 text-[13px] font-medium transition-colors ${mode === "otp" ? "bg-white text-tx shadow-sm" : "bg-transparent text-tx-tertiary hover:text-tx"}`}
              >
                Email OTP
              </button>
            </div>

            {mode === "password" ? (
              <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="mb-2 block text-[13px] font-medium text-tx-secondary">Email</span>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="h-12 w-full rounded-[10px] border border-solid border-[#e6e6e6] bg-white px-3.5 pr-11 text-[15px] text-tx outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9a9a] focus:border-[#e2521f] focus:shadow-[0_0_0_3px_rgba(226,82,31,0.12)]"
                    />
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9a9a9a]">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2.5" />
                        <path d="m4 7 8 6 8-6" />
                      </svg>
                    </span>
                  </div>
                </label>

                <label className="block">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[13px] font-medium text-tx-secondary">Password</span>
                    <a href="#" className="no-underline text-[13px] font-medium text-[#e2521f] hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="h-12 w-full rounded-[10px] border border-solid border-[#e6e6e6] bg-white px-3.5 pr-11 text-[15px] text-tx outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9a9a] focus:border-[#e2521f] focus:shadow-[0_0_0_3px_rgba(226,82,31,0.12)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 appearance-none place-items-center rounded-md border-0 bg-transparent text-[#9a9a9a] transition-colors hover:text-tx focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2521f]"
                    >
                      {showPassword ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 3l18 18" />
                          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                          <path d="M9.9 5.2A9.6 9.6 0 0 1 12 5c6 0 9.5 7 9.5 7a16 16 0 0 1-3.2 4" />
                          <path d="M6.2 6.2C3.8 7.9 2.5 12 2.5 12S6 19 12 19a9.6 9.6 0 0 0 3.2-.5" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </label>

                {error ? (
                  <div
                    className="rounded-[10px] border border-solid border-[#ffd6d6] bg-[#fff5f5] px-3.5 py-3 text-[13px] leading-[1.5] text-[#c02020]"
                    role="alert"
                  >
                    {error}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={busy}
                  className="mt-1 h-12 w-full cursor-pointer rounded-[10px] border-0 bg-[#e2521f] text-[15px] font-semibold text-white transition-colors hover:bg-[#c94618] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2521f]"
                >
                  {busy ? "Please wait..." : "Log in"}
                </button>
              </form>
            ) : (
              <div className="mt-6 flex flex-col gap-5">
                <label className="block">
                  <span className="mb-2 block text-[13px] font-medium text-tx-secondary">Email</span>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="h-12 w-full rounded-[10px] border border-solid border-[#e6e6e6] bg-white px-3.5 pr-11 text-[15px] text-tx outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9a9a] focus:border-[#e2521f] focus:shadow-[0_0_0_3px_rgba(226,82,31,0.12)]"
                    />
                    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9a9a9a]">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2.5" />
                        <path d="m4 7 8 6 8-6" />
                      </svg>
                    </span>
                  </div>
                </label>

                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={busy || !email.trim()}
                  className="h-12 w-full cursor-pointer rounded-[10px] border-0 bg-[#e2521f] text-[15px] font-semibold text-white transition-colors hover:bg-[#c94618] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2521f]"
                >
                  {busy ? "Please wait..." : "Send OTP"}
                </button>

                {otpSent ? (
                  <form className="flex flex-col gap-5" onSubmit={handleVerifyOtp}>
                    <label className="block">
                      <span className="mb-2 block text-[13px] font-medium text-tx-secondary">OTP</span>
                      <input
                        type="text"
                        required
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="Enter the OTP"
                        value={otp}
                        onChange={(event) => setOtp(event.target.value)}
                        className="h-12 w-full rounded-[10px] border border-solid border-[#e6e6e6] bg-white px-3.5 text-[15px] text-tx outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9a9a] focus:border-[#e2521f] focus:shadow-[0_0_0_3px_rgba(226,82,31,0.12)]"
                      />
                    </label>
                    <button
                      type="submit"
                      disabled={busy || !otp.trim()}
                      className="h-12 w-full cursor-pointer rounded-[10px] border-0 bg-[#e2521f] text-[15px] font-semibold text-white transition-colors hover:bg-[#c94618] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2521f]"
                    >
                      {busy ? "Please wait..." : "Verify OTP"}
                    </button>
                  </form>
                ) : null}

                {error ? (
                  <div
                    className="rounded-[10px] border border-solid border-[#ffd6d6] bg-[#fff5f5] px-3.5 py-3 text-[13px] leading-[1.5] text-[#c02020]"
                    role="alert"
                  >
                    {error}
                  </div>
                ) : null}
              </div>
            )}

            <div className="my-6 flex items-center gap-3 text-[12px] font-medium text-[#9a9a9a]">
              <span className="h-px flex-1 bg-[#ececec]" />
              OR
              <span className="h-px flex-1 bg-[#ececec]" />
            </div>

            <button
              type="button"
              className="mx-auto flex h-11 w-auto appearance-none items-center justify-center gap-2.5 rounded-full border border-solid border-[#e6e6e6] bg-white px-5 text-[15px] font-medium text-tx transition-colors duration-200 hover:bg-[#f7f7f7]"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z" />
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.9v2.33A9 9 0 0 0 9 18z" />
                <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.16.28-1.7V4.97H.9A9 9 0 0 0 0 9c0 1.45.35 2.82.9 4.03l3.05-2.33z" />
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .9 4.97l3.05 2.33C4.66 5.17 6.65 3.58 9 3.58z" />
              </svg>
              Continue with Google
            </button>

            <p className="m-0 mt-4 text-center text-[12px] leading-[1.6] text-[#9a9a9a]">
              By continuing with Google, you agree to the SwarSathi{" "}
              <a href="#" className="text-[#9a9a9a] underline hover:text-[#666]">
                Terms of Service
              </a>{" "}
              &amp;{" "}
              <a href="#" className="text-[#9a9a9a] underline hover:text-[#666]">
                Privacy Policy
              </a>
              .
            </p>

            <p className="m-0 mt-8 text-center text-[14px] text-tx-tertiary">
              New to SwarSathi?{" "}
              <Link href="/register" className="no-underline font-semibold text-[#e2521f] hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
