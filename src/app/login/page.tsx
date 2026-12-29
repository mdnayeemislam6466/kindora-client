
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { authClient } from "@/lib/auth-client";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      toast.error("Enter your email and password.");
      return;
    }

    setBusy(true);

    try {
      const result = await authClient.signIn.email({
        email: normalizedEmail,
        password,
      });

      if (result.error) {
        toast.error(result.error.message || "Login failed.");
        return;
      }

      toast.success("Welcome back!");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function googleLogin() {
    setGoogleBusy(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      toast.error("Google login failed. Please try again.");
      setGoogleBusy(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="container-wide grid min-h-[75vh] place-items-center py-12">
        <form
          onSubmit={submit}
          className="card w-full max-w-md p-8"
        >
          <p className="text-xs font-black uppercase tracking-widest text-emerald-700">
            WELCOME BACK
          </p>

          <h1 className="mt-3 text-3xl font-black">
            Log in to Kindora
          </h1>

          <label className="mt-7 block text-sm font-semibold">
            Email
            <input
              className="field mt-2"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              disabled={busy || googleBusy}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold">
            Password
            <input
              className="field mt-2"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={busy || googleBusy}
            />
          </label>

          <button
            type="submit"
            disabled={busy || googleBusy}
            className="btn btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Signing in..." : "Log in"}
          </button>

          <button
            type="button"
            onClick={googleLogin}
            disabled={busy || googleBusy}
            className="btn btn-soft mt-3 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {googleBusy ? "Connecting to Google..." : "Continue with Google"}
          </button>

          <p className="mt-6 text-center text-sm opacity-70">
            New to Kindora?{" "}
            <Link
              className="font-bold text-emerald-700"
              href="/register"
            >
              Create account
            </Link>
          </p>
        </form>
      </main>
    </>
  );
}
