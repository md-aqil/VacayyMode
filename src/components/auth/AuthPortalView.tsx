"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { StatePanel } from "@/components/ui";
import { HERO_IMAGES } from "@/lib/mock-data";

function AuthPortalContent({
  initialTab = "signin",
}: {
  initialTab?: "signin" | "register" | "reset";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginAs } = useStorefront();

  const isResetExpired = searchParams.get("expired") === "1";
  const isAgentPending = searchParams.get("agent_pending") === "1";

  const [portalContext, setPortalContext] = useState<"traveler" | "agent">("traveler");
  const [authTab, setAuthTab] = useState<"signin" | "register" | "reset">(initialTab);
  const [signinMode, setSigninMode] = useState<"password" | "otp">("password");
  const [resetRequested, setResetRequested] = useState(false);

  const [email, setEmail] = useState("thanawat.s@siamhorizon.co.th");
  const [regFirst, setRegFirst] = useState("");
  const [regLast, setRegLast] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [otpSeconds, setOtpSeconds] = useState(45);
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["4", "8", "2", "9", "1", "0"]);

  useEffect(() => {
    if (!otpSent || otpSeconds <= 0) return;
    const t = setInterval(() => setOtpSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [otpSent, otpSeconds]);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (portalContext === "agent") {
      loginAs("B2B_AGENT", email, "Thanawat Srisai");
      router.push("/agent/statements");
    } else {
      loginAs("B2C_CUSTOMER", email, "Thanawat Srisai");
      router.push("/my-bookings");
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${regFirst || "Priya"} ${regLast || "Srisai"}`.trim();
    loginAs("B2C_CUSTOMER", regEmail || "priya@example.com", fullName);
    router.push("/my-bookings");
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs("B2B_AGENT", email, "Thanawat Srisai");
    router.push("/agent/statements");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 py-lg bg-canvas">
      {/* Minimal Return Bar */}
      <div className="w-full max-w-5xl mb-md flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-xs text-deep-ocean-teal hover:underline">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            arrow_back
          </span>
          <span className="font-label text-label-md">Back to VacayyMode</span>
        </Link>
        <span className="font-body text-body-sm text-muted-slate">256-Bit Encrypted Access</span>
      </div>

      {/* SPLIT-SCREEN EDITORIAL CARD */}
      <main className="w-full max-w-5xl bg-surface rounded-md border border-ice-border shadow-ocean overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT PANEL */}
        <aside className="lg:col-span-5 relative bg-deep-ocean-teal text-on-primary p-xl flex flex-col justify-between gap-xl overflow-hidden min-h-96">
          <img
            src={HERO_IMAGES.homeHero}
            alt="Andaman coastal cliffs"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-ocean-teal/85 via-deep-ocean-teal/75 to-midnight-lagoon/95" />

          <svg
            className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
            viewBox="0 0 450 600"
            fill="none"
            aria-hidden="true"
          >
            <path d="M40 500 C 160 360, 280 410, 390 140" stroke="#E6F2FF" strokeWidth="2" strokeDasharray="6 8" />
            <circle cx="390" cy="140" r="5" fill="#FF5A36" />
          </svg>

          <div className="relative z-10 flex flex-col gap-lg">
            <div className="flex items-center">
              <BrandLogo surface="dark" />
            </div>

            <div className="flex flex-col gap-sm">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Welcome Back to <span className="font-display italic text-coral-tint">VacayyMode</span>
              </h1>
              <p className="font-display italic text-headline-sm text-surface-tint">
                Thailand Is Better When You Explore More.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-surface-tint">
              Select Portal Context
            </span>
            <div className="grid grid-cols-2 gap-xs p-xs rounded-full sea-glass">
              <button
                type="button"
                onClick={() => setPortalContext("traveler")}
                className={
                  portalContext === "traveler"
                    ? "py-xs px-sm rounded-full bg-surface text-deep-ocean-teal transition-colors duration-state-change"
                    : "py-xs px-sm rounded-full text-on-primary hover:bg-surface/10 transition-colors duration-state-change"
                }
              >
                <span className="font-label text-label-md">Traveler (B2C)</span>
              </button>
              <button
                type="button"
                onClick={() => setPortalContext("agent")}
                className={
                  portalContext === "agent"
                    ? "py-xs px-sm rounded-full bg-surface text-deep-ocean-teal transition-colors duration-state-change"
                    : "py-xs px-sm rounded-full text-on-primary hover:bg-surface/10 transition-colors duration-state-change"
                }
              >
                <span className="font-label text-label-md">B2B Travel Agent</span>
              </button>
            </div>
            <p className="font-body text-body-sm text-surface-tint">
              {portalContext === "agent"
                ? "Manage net B2B rates, client quotations, credit wallet & statements."
                : "Access instant bookings, vouchers, and PointPlus rewards."}
            </p>
          </div>
        </aside>

        {/* RIGHT PANEL */}
        <section className="lg:col-span-7 p-xl flex flex-col justify-between gap-lg">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-wrap items-center gap-sm border-b border-ice-border pb-sm">
              <button
                type="button"
                onClick={() => setAuthTab("signin")}
                className={
                  authTab === "signin"
                    ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                    : "px-md py-xs rounded-full bg-canvas text-muted-slate hover:text-deep-slate"
                }
              >
                <span className="font-label text-label-md">Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                className={
                  authTab === "register"
                    ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                    : "px-md py-xs rounded-full bg-canvas text-muted-slate hover:text-deep-slate"
                }
              >
                <span className="font-label text-label-md">Create Account</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("reset")}
                className={
                  authTab === "reset"
                    ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                    : "px-md py-xs rounded-full bg-canvas text-muted-slate hover:text-deep-slate"
                }
              >
                <span className="font-label text-label-md">Reset / Agent Setup</span>
              </button>
            </div>

            {authTab === "signin" && (
              <div className="flex flex-col gap-md">
                <div className="inline-flex p-xs rounded-full bg-canvas border border-ice-border self-start">
                  <button
                    type="button"
                    onClick={() => setSigninMode("password")}
                    className={
                      signinMode === "password"
                        ? "px-md py-xs rounded-full bg-surface text-deep-ocean-teal shadow-sm"
                        : "px-md py-xs rounded-full text-muted-slate"
                    }
                  >
                    <span className="font-label text-label-md">Password Login</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSigninMode("otp")}
                    className={
                      signinMode === "otp"
                        ? "px-md py-xs rounded-full bg-surface text-deep-ocean-teal shadow-sm"
                        : "px-md py-xs rounded-full text-muted-slate"
                    }
                  >
                    <span className="font-label text-label-md">6-Digit Email OTP</span>
                  </button>
                </div>

                {signinMode === "password" ? (
                  <form onSubmit={handleSignIn} className="flex flex-col gap-md">
                    <div className="flex flex-col gap-xs">
                      <label htmlFor="login-email" className="font-label text-label-md text-deep-slate">
                        Email Address
                      </label>
                      <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <label htmlFor="login-pass" className="font-label text-label-md text-deep-slate">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => setAuthTab("reset")}
                          className="text-deep-ocean-teal hover:underline"
                        >
                          <span className="font-label text-label-sm">Forgot Password?</span>
                        </button>
                      </div>
                      <input
                        id="login-pass"
                        type="password"
                        required
                        defaultValue="••••••••••••"
                        className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-xs py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-lg">
                        {portalContext === "agent" ? "Sign In to B2B Agent Portal" : "Sign In to Portal"}
                      </span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleSignIn} className="flex flex-col gap-md">
                    <div className="flex flex-col gap-xs">
                      <label htmlFor="otp-email" className="font-label text-label-md text-deep-slate">
                        Email Address
                      </label>
                      <div className="flex gap-sm">
                        <input
                          id="otp-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex-1 rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setOtpSent(true);
                            setOtpSeconds(45);
                          }}
                          className="px-md py-sm rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon shrink-0"
                        >
                          <span className="font-label text-label-md">{otpSent ? "OTP Sent" : "Send OTP"}</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md text-deep-slate">Enter 6-Digit Code</span>
                        <span className="font-body text-body-sm text-muted-slate tabular-nums">
                          Resend in 00:{String(otpSeconds).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="grid grid-cols-6 gap-sm">
                        {otpDigits.map((digit, idx) => (
                          <input
                            key={idx}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => {
                              const next = [...otpDigits];
                              next[idx] = e.target.value;
                              setOtpDigits(next);
                            }}
                            aria-label={`OTP digit ${idx + 1}`}
                            className="text-center rounded-sm border-ice-border bg-canvas font-headline text-title-md text-deep-slate py-sm"
                          />
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-xs py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-lg">Verify &amp; Sign In</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {authTab === "register" && (
              <form onSubmit={handleRegister} className="flex flex-col gap-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="reg-first" className="font-label text-label-md text-deep-slate">
                      First Name
                    </label>
                    <input
                      id="reg-first"
                      type="text"
                      required
                      value={regFirst}
                      onChange={(e) => setRegFirst(e.target.value)}
                      placeholder="Priya"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="reg-last" className="font-label text-label-md text-deep-slate">
                      Last Name
                    </label>
                    <input
                      id="reg-last"
                      type="text"
                      required
                      value={regLast}
                      onChange={(e) => setRegLast(e.target.value)}
                      placeholder="Srisai"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="reg-email" className="font-label text-label-md text-deep-slate">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="priya@example.com"
                    className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="reg-phone" className="font-label text-label-md text-deep-slate">
                    Phone Number
                  </label>
                  <div className="flex gap-xs">
                    <select
                      aria-label="Country code"
                      className="w-28 rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-sm"
                    >
                      <option>+66 TH</option>
                      <option>+1 US</option>
                      <option>+44 UK</option>
                      <option>+65 SG</option>
                    </select>
                    <input
                      id="reg-phone"
                      type="tel"
                      placeholder="81 234 5678"
                      className="flex-1 rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="reg-pass" className="font-label text-label-md text-deep-slate">
                      Password
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      required
                      placeholder="Create password"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="reg-confirm" className="font-label text-label-md text-deep-slate">
                      Confirm Password
                    </label>
                    <input
                      id="reg-confirm"
                      type="password"
                      required
                      placeholder="Repeat password"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-xs py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Create VacayyMode Account</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>
            )}

            {authTab === "reset" && (
              isResetExpired ? (
                <StatePanel
                  icon="link_off"
                  eyebrow="Reset Link Expired"
                  title="This password reset token is invalid or expired."
                  description="For security, password reset links expire after 15 minutes or single use. Request a fresh reset email below."
                  tone="amber"
                  compact
                  primaryAction={{
                    label: resetRequested ? "Reset Email Resent" : "Send New Reset Link",
                    onClick: () => setResetRequested(true),
                    icon: resetRequested ? "check_circle" : "mail",
                    disabled: resetRequested,
                  }}
                  secondaryAction={{ label: "Back to Sign In", href: "/login", icon: "login" }}
                />
              ) : isAgentPending ? (
                <StatePanel
                  icon="verified_user"
                  eyebrow="B2B Application Submitted"
                  title="Your travel agency account is pending approval."
                  description="Our partner onboarding desk is verifying your TAT license and credit terms (typically within 24 hours). You can browse public rates while verification completes."
                  tone="teal"
                  compact
                  primaryAction={{ label: "Browse Live Hotels", href: "/hotels/search", icon: "hotel" }}
                  secondaryAction={{ label: "Back to Sign In", href: "/login", icon: "login" }}
                />
              ) : (
                <form onSubmit={handleReset} className="flex flex-col gap-md">
                  <div className="p-md rounded-sm bg-surface-tint text-on-surface-tint">
                    <p className="font-body text-body-md">
                      Set a new password for your VacayyMode account or activate your newly onboarded B2B Travel Agent credentials.
                    </p>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="reset-new" className="font-label text-label-md text-deep-slate">
                      New Password
                    </label>
                    <input
                      id="reset-new"
                      type="password"
                      required
                      placeholder="Minimum 10 characters"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="reset-confirm" className="font-label text-label-md text-deep-slate">
                      Confirm New Password
                    </label>
                    <input
                      id="reset-confirm"
                      type="password"
                      required
                      placeholder="Re-enter new password"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-xs py-md rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon transition-colors duration-state-change"
                  >
                    <span className="font-label text-label-lg">Save Password &amp; Continue</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </form>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export function AuthPortalView(props: { initialTab?: "signin" | "register" | "reset" }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas p-xl font-body text-muted-slate">Loading portal access...</div>}>
      <AuthPortalContent {...props} />
    </Suspense>
  );
}
