
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { EventCard, EventItem } from "@/components/event-card";
import { useRouter } from "next/navigation";

export default function Joined() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadJoinedEvents() {
    setLoading(true);
    setError("");

    try {
      const data = await api<{ events: EventItem[] }>("/api/joined-events");

      const sorted = [...data.events].sort(
        (a, b) =>
          new Date(a.eventDate).getTime() -
          new Date(b.eventDate).getTime()
      );

      setEvents(sorted);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not load your joined events."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (session) {
      loadJoinedEvents();
    } else if (!isPending) {
      setEvents([]);
      setLoading(false);
    }
  }, [session, isPending]);

  return (
    <>
      <Navbar />

      <main className="container-wide min-h-[60vh] py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-emerald-700">
              YOUR COMMUNITY
            </p>

            <h1 className="mt-3 text-3xl font-black sm:text-4xl">
              Events you've joined
            </h1>

            <p className="mt-3 opacity-65">
              Keep track of the causes and events you're part of.
            </p>
          </div>

          {session && !loading && !error && events.length > 0 && (
            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-900">
              {events.length} {events.length === 1 ? "event" : "events"}
            </span>
          )}
        </div>

        {isPending || loading ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-3xl bg-black/5 dark:bg-white/10"
              />
            ))}
          </div>
        ) : !session ? (
          <div className="mt-10 rounded-3xl border border-dashed p-12 text-center">
            <h2 className="text-2xl font-black">
              Login to see your joined events
            </h2>

            <p className="mt-3 opacity-65">
              Sign in to keep track of the events you've joined.
            </p>

            <button
              className="btn btn-primary mt-6"
              onClick={() => router.push("/login")}
            >
              Login now
            </button>
          </div>
        ) : error ? (
          <div className="mt-10 rounded-3xl border border-red-200 p-12 text-center">
            <h2 className="text-xl font-bold text-red-600">
              Unable to load joined events
            </h2>

            <p className="mt-3 text-sm opacity-70">{error}</p>

            <button
              className="btn btn-primary mt-6"
              onClick={loadJoinedEvents}
            >
              Try again
            </button>
          </div>
        ) : events.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed p-12 text-center">
            <h2 className="text-2xl font-black">
              No joined events yet
            </h2>

            <p className="mt-3 opacity-65">
              Find a cause you care about and become part of the change.
            </p>

            <Link
              href="/events"
              className="btn btn-primary mt-6 inline-flex"
            >
              Explore upcoming events
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
