
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { EventItem } from "@/components/event-card";

type EditForm = {
  title: string;
  description: string;
  category: string;
  image: string;
  location: string;
  eventDate: string;
};

const categories = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Winter Clothes Distribution",
  "Food Distribution",
  "Education",
  "Animal Welfare",
  "Other",
];

function toDateTimeLocal(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function Manage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (session) {
      api<{ events: EventItem[] }>("/api/events/mine")
        .then((data) => {
          if (active) setEvents(data.events);
        })
        .catch((error) => {
          if (active) {
            toast.error(
              error instanceof Error ? error.message : "Could not load events."
            );
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    } else if (!isPending) {
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [session, isPending]);

  async function deleteEvent(id: string) {
    if (deletingId || saving) return;

    if (!window.confirm("Delete this event? This cannot be undone.")) return;

    setDeletingId(id);

    try {
      await api(`/api/events/${id}`, { method: "DELETE" });

      setEvents((previous) => previous.filter((event) => event._id !== id));

      if (editing?._id === id) setEditing(null);

      toast.success("Event deleted successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not delete event."
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function saveEvent(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!editing || saving || deletingId) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const title = String(data.get("title") || "").trim();
    const description = String(data.get("description") || "").trim();
    const category = String(data.get("category") || "");
    const image = String(data.get("image") || "").trim();
    const location = String(data.get("location") || "").trim();
    const eventDate = String(data.get("eventDate") || "");

    if (title.length < 5) {
      toast.error("Title must contain at least 5 characters.");
      return;
    }

    if (description.length < 20) {
      toast.error("Description must contain at least 20 characters.");
      return;
    }

    if (!location) {
      toast.error("Please enter an event location.");
      return;
    }

    try {
      const url = new URL(image);

      if (!["http:", "https:"].includes(url.protocol)) {
        toast.error("Image URL must use HTTP or HTTPS.");
        return;
      }
    } catch {
      toast.error("Please enter a valid image URL.");
      return;
    }

    const parsedDate = new Date(eventDate);

    if (!eventDate || Number.isNaN(parsedDate.getTime())) {
      toast.error("Please select a valid event date.");
      return;
    }

    if (parsedDate.getTime() <= Date.now()) {
      toast.error("Event date must be in the future.");
      return;
    }

    setSaving(true);

    try {
      const result = await api<{ event: EventItem }>(
        `/api/events/${editing._id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            title,
            description,
            category,
            image,
            location,
            eventDate,
          }),
        }
      );

      setEvents((previous) =>
        previous.map((event) =>
          event._id === editing._id ? result.event : event
        )
      );

      setEditing(null);
      toast.success("Event updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update event."
      );
    } finally {
      setSaving(false);
    }
  }

  if (!session && !isPending) {
    return (
      <>
        <Navbar />
        <main className="container-wide py-20 text-center">
          Please{" "}
          <button
            className="underline"
            onClick={() => router.push("/login")}
          >
            log in
          </button>{" "}
          to manage events.
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="container-wide min-h-[60vh] py-14">
        <h1 className="text-4xl font-black">Manage your events</h1>

        {loading ? (
          <p className="mt-8">Loading events...</p>
        ) : !events.length ? (
          <p className="mt-8 opacity-60">
            You haven't created an event yet.
          </p>
        ) : (
          <div className="mt-8 grid gap-4">
            {events.map((event) => (
              <div
                key={event._id}
                className="card flex flex-wrap items-center gap-4 p-4"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-20 w-28 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <b>{event.title}</b>
                  <p className="text-sm opacity-60">
                    {event.location} ·{" "}
                    {new Date(event.eventDate).toLocaleDateString()}
                  </p>
                </div>

                <button
                  className="btn btn-soft"
                  disabled={Boolean(deletingId) || saving}
                  onClick={() => setEditing(event)}
                >
                  Edit
                </button>

                <button
                  className="btn bg-red-100 text-red-700 disabled:opacity-50"
                  disabled={Boolean(deletingId) || saving}
                  onClick={() => deleteEvent(event._id)}
                >
                  {deletingId === event._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            ))}
          </div>
        )}

        {editing && (
          <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/50 p-4">
            <form
              onSubmit={saveEvent}
              className="card my-8 w-full max-w-xl space-y-3 p-6"
            >
              <h2 className="text-xl font-black">Edit event</h2>

              <label className="block text-sm font-semibold">
                Event title
                <input
                  name="title"
                  defaultValue={editing.title}
                  className="field mt-1"
                  required
                  minLength={5}
                  maxLength={100}
                  disabled={saving}
                />
              </label>

              <label className="block text-sm font-semibold">
                Description
                <textarea
                  name="description"
                  defaultValue={editing.description}
                  className="field mt-1 min-h-28"
                  required
                  minLength={20}
                  maxLength={2000}
                  disabled={saving}
                />
              </label>

              <label className="block text-sm font-semibold">
                Event type
                <select
                  name="category"
                  defaultValue={editing.category}
                  className="field mt-1"
                  disabled={saving}
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-semibold">
                Image URL
                <input
                  name="image"
                  type="url"
                  defaultValue={editing.image}
                  className="field mt-1"
                  required
                  disabled={saving}
                />
              </label>

              <label className="block text-sm font-semibold">
                Location
                <input
                  name="location"
                  defaultValue={editing.location}
                  className="field mt-1"
                  required
                  maxLength={150}
                  disabled={saving}
                />
              </label>

              <label className="block text-sm font-semibold">
                Event date
                <input
                  name="eventDate"
                  type="datetime-local"
                  defaultValue={toDateTimeLocal(editing.eventDate)}
                  min={new Date(Date.now() + 60000).toISOString().slice(0, 16)}
                  className="field mt-1"
                  required
                  disabled={saving}
                />
              </label>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn btn-primary disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save changes"}
                </button>

                <button
                  type="button"
                  disabled={saving}
                  className="btn btn-soft"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </>
  );
}
