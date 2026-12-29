
"use client";

import { useEffect, useMemo, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { EventCard, EventItem } from "@/components/event-card";
import { Search, SlidersHorizontal, X } from "lucide-react";

const API =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const categories = [
  "All",
  "Cleanup",
  "Plantation",
  "Donation",
  "Winter Clothes Distribution",
  "Food Distribution",
  "Education",
  "Animal Welfare",
  "Other",
];

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("date-asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API}/api/events`, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load events. Please try again.");
        }

        const data = await response.json();

        if (!Array.isArray(data.events)) {
          throw new Error("Invalid event data received from server.");
        }

        setEvents(data.events);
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

    loadEvents();

    return () => controller.abort();
  }, []);

  const filteredEvents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const now = Date.now();

    return events
      .filter((event) => {
        const eventDate = new Date(event.eventDate).getTime();

        if (!Number.isFinite(eventDate) || eventDate <= now) {
          return false;
        }

        const matchesCategory =
          category === "All" || event.category === category;

        const searchableText = [
          event.title,
          event.location,
          event.description,
          event.category,
        ]
          .join(" ")
          .toLowerCase();

        const matchesQuery =
          !normalizedQuery || searchableText.includes(normalizedQuery);

        return matchesCategory && matchesQuery;
      })
      .sort((a, b) => {
        const first = new Date(a.eventDate).getTime();
        const second = new Date(b.eventDate).getTime();

        if (sort === "date-desc") return second - first;

        if (sort === "title-asc") {
          return a.title.localeCompare(b.title);
        }

        return first - second;
      });
  }, [events, query, category, sort]);

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setSort("date-asc");
  }

  const hasFilters =
    query.trim() !== "" || category !== "All" || sort !== "date-asc";

  return (
    <>
      <Navbar />

      <main className="container-wide min-h-[60vh] py-16">
        <p className="text-xs font-black uppercase tracking-[.2em] text-emerald-700">
          MAKE A DIFFERENCE
        </p>

        <h1 className="mt-3 text-4xl font-black md:text-5xl">
          Upcoming events
        </h1>

        <p className="mt-3 opacity-65">
          Find a local cause and be part of the change.
        </p>

        <div className="mt-9 grid gap-3 md:grid-cols-[1fr_220px_220px]">
          <div className="relative">
            <Search
              className="absolute left-4 top-3.5 opacity-40"
              size={18}
            />

            <input
              className="field pl-11"
              placeholder="Search title, location or description..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search events"
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-3 opacity-50 hover:opacity-100"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <select
            className="field"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All categories" : item}
              </option>
            ))}
          </select>

          <select
            className="field"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort events"
          >
            <option value="date-asc">Date: Earliest first</option>
            <option value="date-desc">Date: Latest first</option>
            <option value="title-asc">Title: A to Z</option>
          </select>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm opacity-65">
            <SlidersHorizontal className="mr-2 inline" size={15} />
            {loading
              ? "Loading events..."
              : `${filteredEvents.length} upcoming ${
                  filteredEvents.length === 1 ? "event" : "events"
                } found`}
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-semibold text-emerald-700 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {loading ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-3xl bg-black/5 dark:bg-white/10"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-10 rounded-3xl border border-red-200 p-10 text-center">
            <h3 className="font-bold text-red-600">
              Could not load events
            </h3>
            <p className="mt-2 text-sm opacity-70">{error}</p>
            <button
              type="button"
              className="btn btn-primary mt-5"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        ) : filteredEvents.length ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed p-12 text-center">
            <h3 className="font-bold">No matching events found</h3>
            <p className="mt-2 text-sm opacity-60">
              Try another search or change your category filter.
            </p>

            {hasFilters && (
              <button
                type="button"
                className="btn btn-primary mt-5"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
