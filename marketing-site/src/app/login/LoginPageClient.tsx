"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Building2, Mail, ShieldCheck } from "lucide-react";
import { AuraLogo } from "@/components/ui/AuraLogo";

const RESERVED_SLUGS = new Set([
  "www",
  "app",
  "crm",
  "api",
  "admin",
  "platform",
  "auth",
  "login",
  "signup",
  "mail",
  "smtp",
  "ftp",
  "cdn",
  "assets",
  "static",
  "status",
  "support",
  "docs",
  "staging",
  "dev",
  "test",
  "localhost",
  "staff",
  "customer",
  "booking",
]);

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HOST_RE =
  /^(?:https?:\/\/)?([a-z0-9]+(?:-[a-z0-9]+)*)\.aurashinecrm\.com(?:\/.*)?$/i;

function isValidSalonSlug(slug: string): boolean {
  return (
    slug.length >= 2 &&
    slug.length <= 63 &&
    SLUG_RE.test(slug) &&
    !RESERVED_SLUGS.has(slug)
  );
}

type LoginMode = "email" | "workspace";

export default function LoginPageClient() {
  const [mode, setMode] = useState<LoginMode>("email");
  const [identifier, setIdentifier] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (mode === "email") {
      const value = identifier.trim();
      if (!value) {
        setError("Please enter your email, Login ID, or salon URL.");
        return;
      }

      const hostMatch = HOST_RE.exec(value);
      if (hostMatch) {
        const slug = hostMatch[1].toLowerCase();
        if (isValidSalonSlug(slug)) {
          setSubmitting(true);
          window.location.assign(`https://${slug}.aurashinecrm.com/login`);
          return;
        }
      }

      setSubmitting(true);
      window.location.assign("https://app.aurashinecrm.com/login");
      return;
    }

    const rawSlug = workspace
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\.aurashinecrm\.com(?:\/.*)?$/, "")
      .replace(/\/.*$/, "");

    if (!rawSlug) {
      setError("Please enter your salon URL name.");
      return;
    }

    if (!isValidSalonSlug(rawSlug)) {
      setError(
        "Enter a valid salon URL name (2–63 lowercase letters, numbers, or hyphens)."
      );
      return;
    }

    setSubmitting(true);
    window.location.assign(`https://${rawSlug}.aurashinecrm.com/login`);
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7F4FF] via-white to-[#EFEAFF] px-4 pt-28 pb-16 sm:px-6 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#6F4FD8]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#2D176F]/10 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl border border-[#E5DCFA] bg-white p-7 shadow-[0_24px_60px_rgba(45,23,111,0.10)] sm:p-9">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-40 items-center justify-center rounded-2xl bg-[#2D176F] px-4 py-2 shadow-[0_12px_28px_rgba(45,23,111,0.22)]">
              <AuraLogo alt="AuraShine CRM" width={132} height={44} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1E1535]">
              Log In to AuraShine CRM
            </h1>
            <p className="mt-1.5 text-sm text-[#5B5272]">
              Access your salon, spa, or wellness workspace
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Sign-in method"
            className="mb-6 grid grid-cols-2 gap-1 rounded-2xl bg-[#F3EEFD] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "email"}
              onClick={() => {
                setMode("email");
                setError("");
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                mode === "email"
                  ? "bg-white text-[#2D176F] shadow-sm"
                  : "text-[#5B5272] hover:text-[#2D176F]"
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email / Login ID
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "workspace"}
              onClick={() => {
                setMode("workspace");
                setError("");
              }}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                mode === "workspace"
                  ? "bg-white text-[#2D176F] shadow-sm"
                  : "text-[#5B5272] hover:text-[#2D176F]"
              }`}
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Salon URL
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === "email" ? (
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-sm font-semibold text-[#1E1535]"
                >
                  Email or Login ID
                </label>
                <input
                  id="email"
                  name="email"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  value={identifier}
                  onChange={(event) => {
                    setIdentifier(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your email or Login ID"
                  className="h-12 w-full rounded-xl border border-[#D8CEF2] bg-[#FCFBFF] px-4 text-sm text-[#1E1535] placeholder-[#8E85A6] outline-none transition focus:border-[#6F4FD8] focus:bg-white focus:ring-4 focus:ring-[#6F4FD8]/15"
                />
              </div>
            ) : (
              <div>
                <label
                  htmlFor="workspace"
                  className="mb-1.5 block text-sm font-semibold text-[#1E1535]"
                >
                  Your Salon URL
                </label>
                <div className="flex h-12 items-center overflow-hidden rounded-xl border border-[#D8CEF2] bg-[#FCFBFF] transition focus-within:border-[#6F4FD8] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6F4FD8]/15">
                  <input
                    id="workspace"
                    name="workspace"
                    type="text"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    autoFocus
                    value={workspace}
                    onChange={(event) => {
                      setWorkspace(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="your-salon"
                    className="h-full w-full min-w-0 bg-transparent px-4 text-sm text-[#1E1535] placeholder-[#8E85A6] outline-none"
                  />
                  <span className="shrink-0 border-l border-[#E5DCFA] bg-[#F5F1FE] px-3 py-3 text-xs font-semibold text-[#5B5272]">
                    .aurashinecrm.com
                  </span>
                </div>
              </div>
            )}

            {error ? (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2D176F] to-[#6F4FD8] px-5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(111,79,216,0.30)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(111,79,216,0.38)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span>{submitting ? "Redirecting…" : "Log In"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-3 border-t border-[#EFE9FC] pt-5 text-center text-sm">
            <a
              href="https://app.aurashinecrm.com/login"
              className="font-semibold text-[#6F4FD8] transition hover:text-[#2D176F] hover:underline"
            >
              Forgot Password?
            </a>
            <p className="text-[#5B5272]">
              Don&apos;t have an account?{" "}
              <a
                href="https://app.aurashinecrm.com/signup?trial=15"
                className="font-semibold text-[#2D176F] transition hover:text-[#6F4FD8] hover:underline"
              >
                Start 15-Day Free Trial
              </a>
            </p>
          </div>
        </div>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-[#6B6282]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#6F4FD8]" aria-hidden="true" />
          Protected by tenant-isolated HTTPS security
        </p>
      </div>
    </section>
  );
}
