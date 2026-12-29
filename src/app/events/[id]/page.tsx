
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { EventItem } from "@/components/event-card";

const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function EventDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [event, setEvent] = useState<EventItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);

  const { data: session, isPending: sessionPending } =
    authClient.useSession();

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvent() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`${API}/api/events/${id}`, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("This event could not be found.");
          }

          throw new Error("Unable to load event details.");
        }

        const data = await response.json();

        if (!data.event) {
          throw new Error("Event information is unavailable.");
        }

        setEvent(data.event);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadEvent();

    return () => controller.abort();
  }, [id]);

  const eventTime = event ? new Date(event.eventDate).getTime() : 0;
  const isPast = !event || !Number.isFinite(eventTime) || eventTime <= Date.now();

  const isFull =
    Boolean(event?.maxParticipants) &&
    (event?.participantCount || 0) >= (event?.maxParticipants || 0);

  const unavailable = isPast || isFull;

  async function joinEvent() {
    if (joining || !event || unavailable) return;

    if (!session) {
      router.push("/login");
      return;
    }

    setJoining(true);

    try {
      await api(`/api/events/${id}/join`, {
        method: "POST",
        body: JSON.stringify({}),
      });

      const response = await fetch(`${API}/api/events/${id}`, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          "You joined successfully, but could not refresh event information."
        );
      }

      const data = await response.json();

      if (data.event) {
        setEvent(data.event);
      }

      toast.success("You're on the list. See you there!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not join event."
      );
    } finally {
      setJoining(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="container-wide min-h-[60vh] py-14">
        {loading ? (
          <div className="mx-auto max-w-4xl">
            <div className="h-80 animate-pulse rounded-3xl bg-black/5 dark:bg-white/10" />
            <div className="mt-6 h-8 w-2/3 animate-pulse rounded bg-black/5 dark:bg-white/10" />
            <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-black/5 dark:bg-white/10" />
          </div>
        ) : error || !event ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-dashed p-12 text-center">
            <h1 className="text-2xl font-black">
              Event unavailable
            </h1>

            <p className="mt-3 opacity-65">
              {error || "This event could not be found."}
            </p>

            <Link href="/events" className="btn btn-primary mt-6 inline-flex">
              Browse events
            </Link>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <img
              src={event.image}
              alt={event.title}
              className="h-[260px] w-full rounded-3xl object-cover sm:h-[360px]"
            />

            <span className="mt-8 inline-block rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-900">
              {event.category}
            </span>

            <h1 className="mt-4 text-3xl font-black sm:text-4xl">
              {event.title}
            </h1>

            <p className="mt-4 opacity-65">
              <span aria-hidden="true">⌖</span> {event.location}
              {" · "}
              {new Date(event.eventDate).toLocaleString()}
            </p>

            <p className="mt-7 whitespace-pre-wrap leading-8 opacity-80">
              {event.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-50 p-5 text-emerald-950 dark:bg-emerald-950 dark:text-white">
              <div>
                <b>{event.participantCount || 0}</b> people joined

                {event.maxParticipants ? (
                  <p className="mt-1 text-sm opacity-70">
                    {event.maxParticipants} total spots
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                  disabled={
                    joining ||
                    sessionPending ||
                    unavailable
                  }
                  onClick={joinEvent}
                  className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {joining
                    ? "Joining..."
                    : isPast
                      ? "Event has ended"
                      : isFull
                        ? "Event is full"
                        : "Join this event"}
                </button>

                {!session && !sessionPending && !unavailable && (
                  <p className="text-xs opacity-70">
                    Login required to join.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
