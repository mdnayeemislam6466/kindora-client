
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { authClient } from "@/lib/auth-client";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      toast.error("Name must contain at least 2 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      password.length < 6
    ) {
      toast.error(
        "Password needs uppercase, lowercase and at least 6 characters."
      );
      return;
    }

    if (password !== confirm) {
      toast.error("Passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      const result = await authClient.signUp.email({
        name: normalizedName,
        email: normalizedEmail,
        password,
        image: image.trim() || undefined,
      });

      if (result.error) {
        toast.error(result.error.message || "Registration failed.");
        return;
      }

      toast.success("Your Kindora account is ready!");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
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
            JOIN THE GOOD
          </p>

          <h1 className="mt-3 text-3xl font-black">
            Create your account
          </h1>

          <label className="mt-4 block text-sm font-semibold">
            Full name
            <input
              className="field mt-2"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              required
              disabled={busy}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold">
            Email
            <input
              className="field mt-2"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={busy}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold">
            Photo URL (optional)
            <input
              className="field mt-2"
              type="url"
              autoComplete="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              disabled={busy}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold">
            Password
            <input
              className="field mt-2"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              disabled={busy}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold">
            Confirm password
            <input
              className="field mt-2"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
              disabled={busy}
            />
          </label>

          <button
            type="submit"
            disabled={busy}
            className="btn btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Creating account..." : "Create account"}
          </button>

          <p className="mt-6 text-center text-sm opacity-70">
            Already registered?{" "}
            <Link
              className="font-bold text-emerald-700"
              href="/login"
            >
              Log in
            </Link>
          </p>
        </form>
      </main>
    </>
  );
}
