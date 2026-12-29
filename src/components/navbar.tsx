
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Leaf, ChevronDown } from "lucide-react";

import { ThemeToggle } from "./theme-toggle";
import { authClient } from "@/lib/auth-client";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  async function logout() {
    setOpen(false);
    await authClient.signOut();
    window.location.href = "/";
  }

  function closeDropdown(event: React.MouseEvent<HTMLAnchorElement>) {
    const details = event.currentTarget.closest("details");
    details?.removeAttribute("open");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-[var(--bg)]/90 backdrop-blur">
      <div className="container-wide flex h-[76px] items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-black tracking-tight"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-white">
            <Leaf size={20} />
          </span>
          kindora<span className="text-emerald-700">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          <Link
            href="/events"
            className="transition hover:text-emerald-700"
          >
            Upcoming events
          </Link>

          <Link
            href="/#how"
            className="transition hover:text-emerald-700"
          >
            How it works
          </Link>

          <Link
            href="/#about"
            className="transition hover:text-emerald-700"
          >
            About
          </Link>

          <Link
            href="/#gallery"
            className="transition hover:text-emerald-700"
          >
            Gallery
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          {user ? (
            <>
              <Link href="/create-event" className="btn btn-primary">
                Create event
              </Link>

              {/* Accessible Profile Dropdown */}
              <details className="group relative">
                <summary
                  className="flex h-10 w-10 cursor-pointer list-none items-center justify-center overflow-hidden rounded-full bg-emerald-100 outline-none ring-2 ring-transparent transition hover:ring-emerald-600 focus-visible:ring-emerald-600"
                  aria-label="Open profile menu"
                  title={user.name || "My profile"}
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-bold text-emerald-800">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </span>
                  )}
                </summary>

                <div className="absolute right-0 top-12 z-50 hidden w-56 rounded-2xl border border-emerald-900/10 bg-[var(--bg)] p-2 shadow-xl group-open:block">
                  <div className="border-b border-emerald-900/10 px-3 py-3">
                    <p className="truncate text-sm font-bold">
                      {user.name}
                    </p>
                    <p className="truncate text-xs opacity-60">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    href="/profile"
                    onClick={closeDropdown}
                    className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-emerald-500/10"
                  >
                    My profile
                  </Link>

                  <Link
                    href="/create-event"
                    onClick={closeDropdown}
                    className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-emerald-500/10"
                  >
                    Create event
                  </Link>

                  <Link
                    href="/manage-events"
                    onClick={closeDropdown}
                    className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-emerald-500/10"
                  >
                    Manage events
                  </Link>

                  <Link
                    href="/joined-events"
                    onClick={closeDropdown}
                    className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-emerald-500/10"
                  >
                    Joined events
                  </Link>

                  <button
                    onClick={logout}
                    className="mt-1 w-full rounded-lg px-3 py-2.5 text-left text-sm text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/30"
                  >
                    Logout
                  </button>
                </div>
              </details>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary">
              Log in <span>↗</span>
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-xl p-2 transition hover:bg-emerald-500/10"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div
          id="mobile-navigation"
          className="container-wide grid gap-2 border-t border-emerald-900/10 pb-5 pt-4 md:hidden"
        >
          <Link
            href="/events"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
          >
            Upcoming events
          </Link>

          <Link
            href="/#how"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
          >
            How it works
          </Link>

          <Link
            href="/#about"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
          >
            About
          </Link>

          <Link
            href="/#gallery"
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
          >
            Gallery
          </Link>

          {user ? (
            <>
              {/* Mobile User Information */}
              <div className="my-2 flex items-center gap-3 rounded-2xl bg-emerald-500/5 p-3">
                <div className="h-11 w-11 overflow-hidden rounded-full bg-emerald-100">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center font-bold text-emerald-800">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">
                    {user.name}
                  </p>
                  <p className="truncate text-xs opacity-60">
                    {user.email}
                  </p>
                </div>
              </div>

              <Link
                href="/profile"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
              >
                My profile
              </Link>

              <Link
                href="/create-event"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
              >
                Create event
              </Link>

              <Link
                href="/manage-events"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
              >
                Manage events
              </Link>

              <Link
                href="/joined-events"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-emerald-500/10"
              >
                Joined events
              </Link>

              <button
                onClick={logout}
                className="rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/30"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-2 justify-center"
            >
              Login / Register
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
