
import Link from "next/link";

export type EventItem = {
  _id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  location: string;
  eventDate: string;
  participantCount?: number;
  maxParticipants?: number;
};

function formatEventDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function EventCard({ event }: { event: EventItem }) {
  const participants = event.participantCount || 0;

  const isFull =
    Boolean(event.maxParticipants) &&
    participants >= (event.maxParticipants || 0);

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/events/${event._id}`}
        className="relative block aspect-[16/10] overflow-hidden bg-emerald-100"
        aria-label={`View details for ${event.title}`}
      >
        <img
          src={
            event.image ||
            "https://placehold.co/800x500?text=Kindora+Event"
          }
          alt={event.title || "Community event"}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-forest shadow-sm">
          {event.category}
        </span>

        {isFull && (
          <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
            Full
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <time dateTime={event.eventDate}>
            {formatEventDate(event.eventDate)}
          </time>
        </p>

        <h3 className="mt-2 text-lg font-bold leading-snug">
          <Link
            href={`/events/${event._id}`}
            className="transition hover:text-emerald-700"
          >
            {event.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-6 opacity-65">
          {event.description}
        </p>

        <div className="mt-auto space-y-3 pt-5">
          <div className="flex items-start gap-2 text-xs opacity-70">
            <span aria-hidden="true">⌖</span>
            <span className="line-clamp-2">{event.location}</span>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-black/5 pt-3 text-xs dark:border-white/10">
            <span className="font-medium opacity-70">
              {participants} joined
            </span>

            {event.maxParticipants ? (
              <span className={isFull ? "font-bold text-red-600" : "opacity-70"}>
                {isFull
                  ? "Capacity reached"
                  : `${Math.max(
                      event.maxParticipants - participants,
                      0
                    )} spots left`}
              </span>
            ) : (
              <span className="opacity-60">Open participation</span>
            )}
          </div>

          <Link
            href={`/events/${event._id}`}
            className="block rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-800 transition hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900"
          >
            View event →
          </Link>
        </div>
      </div>
    </article>
  );
}
