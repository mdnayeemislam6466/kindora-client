
import Link from "next/link";
import {
  ArrowUpRight,
  HeartHandshake,
  Sprout,
  Users,
  HandHeart,
} from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { EventCard, EventItem } from "@/components/event-card";
import { SectionHeading } from "@/components/section-heading";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

async function recent(): Promise<EventItem[]> {
  try {
    const response = await fetch(`${API}/api/events/recent`, {
      next: { revalidate: 30 },
    });

    if (!response.ok) return [];

    const data = await response.json();
    return data.events || [];
  } catch {
    return [];
  }
}

const galleryImages = [
  {
    image: "photo-1559027615-cd4628902d4a",
    title: "Community Cleanup",
  },
  {
    image: "photo-1472396961693-142e6e269027",
    title: "Nature & Greenery",
  },
  {
    image: "photo-1469571486292-0ba58a3f068b",
    title: "Helping Hands",
  },
  {
    image: "photo-1532629345422-7515f3d16bb6",
    title: "Giving Together",
  },
  {
    image: "photo-1511632765486-a01980e01a18",
    title: "Community Moments",
  },
  {
    image: "photo-1517048676732-d65bc937f952",
    title: "Stronger Together",
  },
];

export default async function Home() {
  const events = await recent();

  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="container-wide grid min-h-[620px] items-center gap-10 py-16 md:grid-cols-[1.02fr_.98fr]">
          <div>
            <span className="inline-flex rounded-full border border-emerald-800/20 px-4 py-2 text-xs font-bold text-emerald-800">
              ✳ GOOD THINGS HAPPEN TOGETHER
            </span>

            <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.05] tracking-[-.05em] md:text-7xl">
              A little good can go{" "}
              <span className="text-emerald-700">a long way.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 opacity-65">
              Find your people. Show up for your community. Turn small acts of
              kindness into lasting change.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className="btn btn-primary">
                Explore events <ArrowUpRight size={18} />
              </Link>

              <Link href="/create-event" className="btn btn-soft">
                Start an initiative
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[
                  "photo-1534528741775-53994a69daeb",
                  "photo-1500648767791-00dcc994a43e",
                  "photo-1531123897727-8f129e1688ce",
                ].map((image) => (
                  <img
                    key={image}
                    src={`https://images.unsplash.com/${image}?w=80&h=80&fit=crop&crop=faces`}
                    className="h-10 w-10 rounded-full border-2 border-[var(--bg)] object-cover"
                    alt="Community member"
                  />
                ))}
              </div>

              <p className="text-sm opacity-65">
                <b className="opacity-100">Good people,</b> doing good things.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-12 z-10 rounded-2xl bg-lime p-4 shadow-xl">
              <HeartHandshake size={30} />
              <p className="mt-2 text-xs font-black">Kindness in action</p>
            </div>

            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1100&auto=format&fit=crop&q=85"
              alt="Volunteers working together"
              className="h-[470px] w-full rounded-[34px] object-cover"
            />

            <div className="absolute -bottom-5 right-4 rounded-2xl bg-white p-4 text-[#17251f] shadow-xl">
              <p className="text-xs text-gray-500">Make today count</p>
              <p className="text-lg font-black">Show up. Help out.</p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-y border-emerald-900/10 bg-emerald-50/60 py-8 dark:bg-emerald-950/20">
          <div className="container-wide grid gap-6 text-center sm:grid-cols-3">
            <div>
              <b className="text-2xl">01</b>
              <p className="mt-1 text-sm opacity-65">
                Discover local initiatives
              </p>
            </div>

            <div>
              <b className="text-2xl">02</b>
              <p className="mt-1 text-sm opacity-65">
                Join hands with neighbours
              </p>
            </div>

            <div>
              <b className="text-2xl">03</b>
              <p className="mt-1 text-sm opacity-65">
                Make a real difference
              </p>
            </div>
          </div>
        </section>

        {/* Recent Upcoming Events */}
        <section className="container-wide py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow="COMING UP"
              title="Good things on the calendar"
              description="Find a cause that matters to you and be part of something meaningful."
            />
          </div>

          {events.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {events.slice(0, 6).map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed p-12 text-center">
              <p className="font-bold">
                The next good thing starts with you.
              </p>
              <p className="mt-2 text-sm opacity-60">
                Create the first community event in your area.
              </p>
              <Link
                className="btn btn-primary mt-5"
                href="/create-event"
              >
                Create an event
              </Link>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link href="/events" className="btn btn-soft">
              Explore all events <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        {/* Why Kindora */}
        <section
          id="how"
          className="bg-[#eaf0e8] py-20 text-[#17251f] dark:bg-[#17271e] dark:text-white"
        >
          <div className="container-wide">
            <SectionHeading
              eyebrow="WHY KINDORA"
              title="Community is built by showing up."
              description="Whether you have an hour or a whole day, there's a way to help."
            />

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: Users,
                  title: "Find your people",
                  body: "Meet neighbours who care about the same things you do.",
                },
                {
                  icon: Sprout,
                  title: "Grow something good",
                  body: "Join cleanups, planting drives, donation campaigns and more.",
                },
                {
                  icon: HandHeart,
                  title: "Make it count",
                  body: "Track the events you join and see your contribution grow.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white p-7 dark:bg-white/5"
                >
                  <item.icon className="text-emerald-700" size={30} />
                  <h3 className="mt-6 text-xl font-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 opacity-65">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Kindora */}
        <section id="about" className="container-wide py-20">
          <div className="grid gap-8 md:grid-cols-2">
            <img
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1000&auto=format&fit=crop&q=85"
              alt="Volunteers helping their community"
              className="h-[360px] w-full rounded-3xl object-cover"
            />

            <div className="flex flex-col justify-center">
              <p className="text-xs font-black uppercase tracking-[.2em] text-emerald-700">
                THE KINDORA PROMISE
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight">
                Better neighbourhoods don't happen by accident.
              </h2>

              <p className="mt-5 leading-8 opacity-65">
                They happen when someone decides to care, someone else decides
                to join, and a community moves forward together. Kindora makes
                those connections easier.
              </p>

              <Link
                href="/events"
                className="btn btn-primary mt-7 w-fit"
              >
                Find your next event <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* Community Gallery */}
        <section id="gallery" className="container-wide py-20">
          <SectionHeading
            eyebrow="MOMENTS THAT MATTER"
            title="Kindness looks good on everyone."
            description="A glimpse of people coming together to make their communities better."
          />

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {galleryImages.map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl"
              >
                <img
                  src={`https://images.unsplash.com/${item.image}?w=700&auto=format&fit=crop&q=85`}
                  alt={item.title}
                  loading="lazy"
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-110 md:h-72"
                />

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-5">
                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
