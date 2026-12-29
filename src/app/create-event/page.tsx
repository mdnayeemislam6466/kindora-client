
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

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

type EventForm = {
  title: string;
  description: string;
  category: string;
  image: string;
  location: string;
  eventDate: string;
  maxParticipants: string;
};

const initialForm: EventForm = {
  title: "",
  description: "",
  category: "Cleanup",
  image: "",
  location: "",
  eventDate: "",
  maxParticipants: "",
};

export default function CreateEvent() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState<EventForm>(initialForm);

  function change(key: keyof EventForm, value: string) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function validateForm(): boolean {
    const title = form.title.trim();
    const description = form.description.trim();
    const location = form.location.trim();

    if (title.length < 5) {
      toast.error("Event title must contain at least 5 characters.");
      return false;
    }

    if (description.length < 20) {
      toast.error("Description must contain at least 20 characters.");
      return false;
    }

    if (!location) {
      toast.error("Please enter the event location.");
      return false;
    }

    try {
      const imageUrl = new URL(form.image.trim());

      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        toast.error("Image URL must use HTTP or HTTPS.");
        return false;
      }
    } catch {
      toast.error("Please enter a valid image URL.");
      return false;
    }

    const eventDate = new Date(form.eventDate);

    if (!form.eventDate || Number.isNaN(eventDate.getTime())) {
      toast.error("Please select a valid event date.");
      return false;
    }

    if (eventDate.getTime() <= Date.now()) {
      toast.error("Choose a future event date.");
      return false;
    }

    if (form.maxParticipants) {
      const capacity = Number(form.maxParticipants);

      if (!Number.isInteger(capacity) || capacity <= 0) {
        toast.error("Participant capacity must be a positive whole number.");
        return false;
      }
    }

    return true;
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy || !validateForm()) return;

    setBusy(true);

    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        image: form.image.trim(),
        location: form.location.trim(),
        eventDate: form.eventDate,
        ...(form.maxParticipants
          ? { maxParticipants: Number(form.maxParticipants) }
          : {}),
      };

      await api("/api/events", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      toast.success("Your event has been created!");
      router.push("/events");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not create event."
      );
    } finally {
      setBusy(false);
    }
  }

  if (isPending) {
    return <div className="p-20 text-center">Loading your session...</div>;
  }

  if (!session) {
    return (
      <>
        <Navbar />
        <main className="container-wide py-24 text-center">
          <h1 className="text-3xl font-black">
            Please log in to create an event
          </h1>
          <button
            className="btn btn-primary mt-5"
            onClick={() => router.push("/login")}
          >
            Log in
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="container-wide max-w-3xl py-14">
        <p className="text-xs font-black uppercase tracking-widest text-emerald-700">
          START SOMETHING GOOD
        </p>

        <h1 className="mt-3 text-4xl font-black">Create an event</h1>

        <form
          onSubmit={submit}
          className="card mt-8 grid gap-5 p-7"
        >
          <Field
            label="Event title"
            value={form.title}
            onChange={(value) => change("title", value)}
            required
            minLength={5}
            maxLength={100}
            disabled={busy}
          />

          <label className="text-sm font-semibold">
            Description
            <textarea
              className="field mt-2 min-h-32"
              value={form.description}
              onChange={(e) => change("description", e.target.value)}
              required
              minLength={20}
              maxLength={2000}
              disabled={busy}
            />
          </label>

          <label className="text-sm font-semibold">
            Event type
            <select
              className="field mt-2"
              value={form.category}
              onChange={(e) => change("category", e.target.value)}
              disabled={busy}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <Field
            label="Thumbnail image URL"
            value={form.image}
            onChange={(value) => change("image", value)}
            type="url"
            required
            disabled={busy}
          />

          <Field
            label="Location"
            value={form.location}
            onChange={(value) => change("location", value)}
            required
            maxLength={150}
            disabled={busy}
          />

          <Field
            label="Event date"
            value={form.eventDate}
            onChange={(value) => change("eventDate", value)}
            type="datetime-local"
            required
            min={new Date(Date.now() + 60000).toISOString().slice(0, 16)}
            disabled={busy}
          />

          <Field
            label="Participant capacity (optional)"
            value={form.maxParticipants}
            onChange={(value) => change("maxParticipants", value)}
            type="number"
            disabled={busy}
          />

          <button
            type="submit"
            disabled={busy}
            className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? "Publishing..." : "Publish event"}
          </button>
        </form>
      </main>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  minLength,
  maxLength,
  min,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: string;
  disabled?: boolean;
}) {
  return (
    <label className="text-sm font-semibold">
      {label}
      <input
        className="field mt-2"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        min={min}
        disabled={disabled}
      />
    </label>
  );
}
