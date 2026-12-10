"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { getSupabaseClient } from "../../lib/supabase";

const LEFT_BADGES = ["<2 sec answer", "Regional language", "Pay as you go"];

const WAVE_HEIGHTS = Array.from({ length: 26 }, (_, i) => {
  const mid = 12.5;
  const dist = Math.abs(i - mid) / mid;
  const factor = Math.cos((dist * Math.PI) / 2);
  return Math.round(34 + factor * 116);
});

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='64' height='64' filter='url(%23n)' opacity='0.6'/></svg>\")";

const STEPS = ["Account", "Verify", "Details", "KYC", "Onboarding"];

const inputClass =
  "h-12 w-full rounded-[10px] border border-solid border-[#e6e6e6] bg-white px-3.5 text-[15px] text-tx outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#9a9a9a] focus:border-[#e2521f] focus:shadow-[0_0_0_3px_rgba(226,82,31,0.12)]";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [showReferral, setShowReferral] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const passwordChecks = [
    { label: "8+ characters", met: password.length >= 8 },
    { label: "Uppercase letter", met: /[A-Z]/.test(password) },
    { label: "Number", met: /[0-9]/.test(password) },
    { label: "Special character", met: /[^A-Za-z0-9]/.test(password) },
  ];
  const metCount = passwordChecks.filter((check) => check.met).length;
  const strengthLabel =
    metCount <= 1 ? "Weak" : metCount === 2 ? "Fair" : metCount === 3 ? "Good" : "Strong";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      const supabase = getSupabaseClient();
      if (!supabase) {
        throw new Error("Authentication is not configured. Please contact support.");
      }
      const redirectUrl =
        typeof window !== "undefined" ? `${window.location.origin}/auth/callback` : undefined;
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: { full_name: fullName.trim(), Lead_name: fullName.trim() },
        },
      });
      if (signUpError) throw signUpError;
      if (data.session) {
        router.push("/dashboard");
        router.refresh();
      } else {
        setNotice("Account created. Check your email to confirm, then log in.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not create account");
    } finally {
      setBusy(false);
    }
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
          className="relative hidden min-h-[360px] w-full flex-col justify-between overflow-hidden rounded-[20px] p-8 md:flex md:w-[32%]"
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
        <section className="flex w-full flex-1 overflow-y-auto rounded-[20px] bg-white px-4 py-8 sm:px-8 md:py-10">
          <div className="m-auto w-full max-w-[420px]">
            <div className="mb-5 flex justify-end">
              <p className="m-0 text-[14px] text-tx-tertiary">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="no-underline font-semibold text-[#e2521f] hover:underline"
                >
                  Log in
                </Link>
              </p>
            </div>

            {/* stepper */}
            <div className="mb-6 flex items-center gap-1 overflow-x-auto text-[11px] font-medium">
              {STEPS.map((step, i) => (
                <div key={step} className="flex shrink-0 items-center gap-1.5">
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full text-[11px] ${
                      i === 0 ? "bg-[#e2521f] text-white" : "bg-[#f2f2f2] text-[#9a9a9a]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={i === 0 ? "text-tx" : "text-[#9a9a9a]"}>{step}</span>
                  {i < STEPS.length - 1 ? (
                    <span className="mx-1 h-px w-4 bg-[#e6e6e6]" aria-hidden="true" />
                  ) : null}
                </div>
              ))}
            </div>

            <h2 className="m-0 text-[30px] font-bold tracking-[-0.02em] text-tx">
              Create your account
            </h2>
            <p className="m-0 mt-2 text-[15px] text-tx-tertiary">
              Enter your basic details to get started
            </p>

            <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-[13px] font-medium text-tx-secondary">
                  Full name
                </span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className={inputClass}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[13px] font-medium text-tx-secondary">
                  Work email
                </span>
                <div className="relative">
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={`${inputClass} pr-11`}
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
                <span className="mb-2 block text-[13px] font-medium text-tx-secondary">
                  Password
                </span>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={`${inputClass} pr-11`}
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

                {password ? (
                  <div className="mt-2">
                    <div className="flex gap-1" aria-hidden="true">
                      {passwordChecks.map((check, i) => (
                        <span
                          key={check.label}
                          className={`h-1 flex-1 rounded-full ${
                            i < metCount ? "bg-[#e2521f]" : "bg-[#ececec]"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="m-0 mt-1 text-[12px] text-[#9a9a9a]">Password strength: {strengthLabel}</p>
                    <ul className="m-0 mt-2 grid list-none grid-cols-2 gap-x-3 gap-y-1 p-0">
                      {passwordChecks.map((check) => (
                        <li
                          key={check.label}
                          className={`flex items-center gap-1.5 text-[12px] ${
                            check.met ? "text-tx-secondary" : "text-[#9a9a9a]"
                          }`}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={check.met ? "text-[#e2521f]" : "text-[#c4c4c4]"}
                            aria-hidden="true"
                          >
                            {check.met ? (
                              <path d="M20 6 9 17l-5-5" />
                            ) : (
                              <circle cx="12" cy="12" r="8" />
                            )}
                          </svg>
                          {check.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </label>

              <label className="block">
                <span className="mb-2 block text-[13px] font-medium text-tx-secondary">
                  Confirm password
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className={inputClass}
                />
              </label>

              {showReferral ? (
                <label className="block">
                  <span className="mb-2 block text-[13px] font-medium text-tx-secondary">
                    Referral code
                  </span>
                  <input
                    type="text"
                    placeholder="Enter referral code"
                    className={inputClass}
                  />
                </label>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowReferral(true)}
                  className="cursor-pointer self-start appearance-none border-0 bg-transparent p-0 text-[13px] font-medium text-[#e2521f] hover:underline"
                >
                  + Have a referral code?
                </button>
              )}

              {error ? (
                <div
                  className="rounded-[10px] border border-solid border-[#ffd6d6] bg-[#fff5f5] px-3.5 py-3 text-[13px] leading-[1.5] text-[#c02020]"
                  role="alert"
                >
                  {error}
                </div>
              ) : null}
              {notice ? (
                <div
                  className="rounded-[10px] border border-solid border-[#c9e9c9] bg-[#f2faf2] px-3.5 py-3 text-[13px] leading-[1.5] text-[#2f7d32]"
                  role="status"
                >
                  {notice}
                </div>
              ) : null}

              <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[1.5] text-tx-secondary">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(event) => setAgree(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#e2521f]"
                />
                <span>
                  I agree to the SwarSathi{" "}
                  <a href="#" className="font-medium text-[#e2521f] hover:underline">
                    Terms of Service
                  </a>{" "}
                  &amp;{" "}
                  <a href="#" className="font-medium text-[#e2521f] hover:underline">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={busy || !agree}
                className="mt-1 h-12 w-full cursor-pointer rounded-[10px] border-0 bg-[#e2521f] text-[15px] font-semibold text-white transition-colors hover:bg-[#c94618] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e2521f]"
              >
                {busy ? "Please wait..." : "Continue →"}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3 text-[12px] font-medium text-[#9a9a9a]">
              <span className="h-px flex-1 bg-[#ececec]" />
              OR SIGN UP WITH
              <span className="h-px flex-1 bg-[#ececec]" />
            </div>

            <button
              type="button"
              disabled
              title="Google sign-up coming soon"
              className="mx-auto flex h-11 w-auto cursor-not-allowed appearance-none items-center justify-center gap-2.5 rounded-full border border-solid border-[#e6e6e6] bg-white px-5 text-[15px] font-medium text-tx opacity-60"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62z" />
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.9v2.33A9 9 0 0 0 9 18z" />
                <path fill="#FBBC05" d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.16.28-1.7V4.97H.9A9 9 0 0 0 0 9c0 1.45.35 2.82.9 4.03l3.05-2.33z" />
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .9 4.97l3.05 2.33C4.66 5.17 6.65 3.58 9 3.58z" />
              </svg>
              Google sign-up coming soon
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
