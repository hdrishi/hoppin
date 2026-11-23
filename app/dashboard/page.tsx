"use client";

import React, { useEffect, useRef, useState } from "react";

import {
  CalendarDays,
  CalendarClock,
  Heart,
  Rss,
  TrendingUp,
  MapPin,
  Users,
  MessageCircle,
  ArrowUpRight,
  Plus,
  Sparkles,
  Hash,
  ArrowUp,
} from "lucide-react";
import { useUser } from "@/context/UserContext";

export default function Dashboard() {
  const feedRef = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const userContext = useUser();

  const trendingGrp = [
    {
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
      name: "TCS",
      likes: 120,
      priority: 1,
      tag: "Software",
    },
    {
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
      name: "Hoppin",
      likes: 95,
      priority: 2,
      tag: "Sports",
    },
    {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      name: "Facebook",
      likes: 80,
      priority: 3,
      tag: "Adventure",
    },
    {
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0",
      name: "Instagram",
      likes: 75,
      priority: 4,
      tag: "Hiking",
    },
  ];

  const events = [
    {
      name: "Weekend Music Festival",
      date: "Saturday, 28 Nov",
      location: "Guwahati",
      attendees: 245,
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea",
    },
    {
      name: "Community Running",
      date: "Sunday, 29 Nov",
      location: "Guwahati",
      attendees: 86,
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
    },
  ];

  const people = [
    {
      name: "Rahul Sharma",
      role: "Event Organizer",
      image: "https://i.pravatar.cc/100?img=12",
    },
    {
      name: "Priya Das",
      role: "Community Manager",
      image: "https://i.pravatar.cc/100?img=47",
    },
    {
      name: "Amit Roy",
      role: "Sports Enthusiast",
      image: "https://i.pravatar.cc/100?img=11",
    },
  ];

  const topics = [
    { name: "#WeekendEvents", posts: "2.4k posts" },
    { name: "#FitnessCommunity", posts: "1.8k posts" },
    { name: "#StartupMeetup", posts: "960 posts" },
  ];

  useEffect(() => {
    const feed = feedRef.current;

    if (!feed) return;

    const handleScroll = () => {
      setShowScrollTop(feed.scrollTop > 300);
    };

    feed.addEventListener("scroll", handleScroll);

    return () => {
      feed.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Scroll feed to top
  const scrollToTop = () => {
    feedRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex w-full h-[calc(100dvh-3rem)] min-h-0 overflow-hidden">
      {/* LEFT SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 m-2 p-3 gap-5 overflow-y-auto hide-scrollbar">
        <section>
          <h3 className="flex items-center gap-2 font-bold mb-4">
            <TrendingUp size={18} />
            Trending Groups
          </h3>

          <div className="flex flex-col gap-4">
            {[...trendingGrp]
              .sort((a, b) => a.priority - b.priority)
              .map((group) => (
                <div key={group.name} className="flex items-center gap-3">
                  <img
                    src={group.image}
                    alt={group.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-sm">{group.name}</p>
                    <p className="text-xs text-gray-500">{group.tag}</p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        <section>
          <h3 className="flex items-center gap-2 font-bold mb-3">
            <CalendarClock size={18} />
            Upcoming Advertisement
          </h3>

          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2"
            alt="Advertisement"
            className="w-full rounded-xl aspect-video object-cover"
          />
        </section>
      </aside>

      <main className="flex-1 min-w-0 min-h-0 m-2 p-2 flex flex-col overflow-hidden">
        <div className="sticky top-0 z-20 bg-background py-3 shrink-0">
          <div className="flex items-center gap-2 font-bold">
            <Rss size={18} />
            Posts
          </div>
        </div>

        <div
          ref={feedRef}
          className="flex-1 min-h-0 overflow-y-auto hide-scrollbar"
        >
          <div className="flex flex-col gap-4 max-w-3xl mx-auto pb-6">
            <div className="rounded-xl p-4">
              <div className="flex items-center gap-3">
                <img
                  src={userContext?.picture}
                  alt="Profile"
                  className="w-10 h-10 rounded-full"
                />

                <button className="flex-1 text-left rounded-full bg-gray-100 dark:bg-gray-800 px-4 py-3 text-sm text-gray-500">
                  What's happening in your community?
                </button>

                <Plus size={20} />
              </div>
            </div>

            {/* POSTS */}
            {trendingGrp.map((group, index) => (
              <article
                key={group.name}
                className="rounded-xl  p-4 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={group.image}
                    alt={group.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />

                  <div>
                    <p className="font-semibold text-sm">{group.name}</p>
                    <p className="text-xs text-gray-500">
                      Post {index + 1} · 2 hours ago
                    </p>
                  </div>
                </div>

                <p className="text-sm">
                  Check out our latest update from {group.name}!
                </p>

                <img
                  src={group.image}
                  alt={`${group.name} post`}
                  className="w-full max-h-112.5 rounded-lg object-cover"
                />

                <div className="flex items-center justify-between -t pt-3">
                  <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-500">
                    <Heart size={18} />
                    {group.likes} Likes
                  </button>

                  <button className="flex items-center gap-2 text-sm text-gray-500">
                    <MessageCircle size={18} />
                    Comment
                  </button>

                  <button className="text-sm text-gray-500">Share</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* RIGHT SIDEBAR */}
      <aside className="hidden xl:flex flex-col w-80 shrink-0 m-2 p-3 gap-5 overflow-y-auto hide-scrollbar">
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold flex items-center gap-2">
              <CalendarDays size={18} />
              Discover Events
            </h3>
            <button className="text-xs text-blue-500">View all</button>
          </div>

          <div className="flex flex-col gap-3">
            {events.map((event) => (
              <div key={event.name} className="rounded-xl  overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-28 object-cover"
                />

                <div className="p-3 flex flex-col gap-2">
                  <p className="font-semibold text-sm">{event.name}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-2">
                    <CalendarDays size={14} />
                    {event.date}
                  </p>
                  <p className="text-xs text-gray-500 flex items-center gap-2">
                    <MapPin size={14} />
                    {event.location}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {event.attendees} interested
                    </span>
                    <button className="text-xs text-blue-500 font-semibold">
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold flex items-center gap-2 mb-3">
            <Users size={18} />
            People to Connect
          </h3>

          <div className="flex flex-col gap-4">
            {people.map((person) => (
              <div key={person.name} className="flex items-center gap-3">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{person.name}</p>
                  <p className="text-xs text-gray-500">{person.role}</p>
                </div>
                <button className="text-blue-500">
                  <Plus size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="font-bold flex items-center gap-2 mb-3">
            <Hash size={18} />
            Popular This Week
          </h3>

          <div className="flex flex-col gap-3">
            {topics.map((topic) => (
              <div
                key={topic.name}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium">{topic.name}</p>
                  <p className="text-xs text-gray-500">{topic.posts}</p>
                </div>
                <ArrowUpRight size={16} className="text-gray-400" />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl  p-3">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={17} />
            <h3 className="font-bold text-sm">Promoted</h3>
          </div>

          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87"
            alt="Technology event"
            className="w-full h-28 rounded-lg object-cover"
          />

          <p className="font-semibold text-sm mt-2">Tech & Innovation Summit</p>

          <p className="text-xs text-gray-500 mt-1">
            Discover new ideas and connect with innovators.
          </p>

          <button className="w-full mt-3 rounded-lg bg-blue-600 text-white py-2 text-sm font-semibold">
            Explore Event
          </button>
        </section>
      </aside>

      {/* FLOATING SCROLL TO TOP */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 p-3 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 transition-all duration-200"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
