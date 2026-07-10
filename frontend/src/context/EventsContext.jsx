import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "ushr_events";

const seedEvents = [
  {
    id: "evt-1",
    name: "Ushr Demo Gala",
    date: "2026-08-14",
    venue: "The Grand Hall",
    colors: ["#4285F4", "#EA4335"],
    seatingMode: "table_seat",
    tableCount: 10,
    seatCount: 12,
    guests: [
      {
        id: "g1",
        name: "Ada Lovelace",
        table: "1",
        seat: "12",
        token: "ada-lovelace-16e5bdfe",
        otp: "415340",
        status: "not_admitted",
      },
      {
        id: "g2",
        name: "Grace Hopper",
        table: "2",
        seat: "4",
        token: "grace-hopper-be28a276",
        otp: "944264",
        status: "admitted",
      },
      { id: "g3", name: "Alan Turing", table: "1", seat: "1", token: "alan-turing-3a171525", otp: "842609", status: "not_admitted" },
      { id: "g4", name: "Katherine Johnson", table: "1", seat: "2", token: "katherine-johnson-4dc4d1f2", otp: "427562", status: "not_admitted" },
      { id: "g5", name: "Margaret Hamilton", table: "2", seat: "1", token: "margaret-hamilton-b5146657", otp: "659425", status: "admitted" },
      { id: "g6", name: "Tim Berners-Lee", table: "2", seat: "2", token: "tim-berners-lee-84cb741d", otp: "897150", status: "not_admitted" },
      { id: "g7", name: "Radia Perlman", table: "3", seat: "1", token: "radia-perlman-d136880c", otp: "240840", status: "not_admitted" },
      { id: "g8", name: "Barbara Liskov", table: "3", seat: "2", token: "barbara-liskov-918d3a25", otp: "331910", status: "not_admitted" },
      { id: "g9", name: "Vint Cerf", table: "4", seat: "1", token: "vint-cerf-c573dab9", otp: "306546", status: "not_admitted" },
      { id: "g10", name: "Hedy Lamarr", table: "4", seat: "2", token: "hedy-lamarr-7e9a2c14", otp: "512873", status: "admitted" },
      { id: "g11", name: "Alan Kay", table: "5", seat: "1", token: "alan-kay-1f6b3d92", otp: "738291", status: "not_admitted" },
      { id: "g12", name: "Donald Knuth", table: "5", seat: "2", token: "donald-knuth-9c2e5f81", otp: "294817", status: "not_admitted" },
      { id: "g13", name: "Dennis Ritchie", table: "6", seat: "1", token: "dennis-ritchie-5a8d1c47", otp: "683947", status: "not_admitted" },
      { id: "g14", name: "Ken Thompson", table: "6", seat: "2", token: "ken-thompson-2b7f4e93", otp: "157832", status: "admitted" },
      { id: "g15", name: "Linus Torvalds", table: "7", seat: "1", token: "linus-torvalds-8d3a6b25", otp: "926438", status: "not_admitted" },
      { id: "g16", name: "Guido van Rossum", table: "7", seat: "2", token: "guido-van-rossum-4e9c2a68", otp: "473692", status: "not_admitted" },
      { id: "g17", name: "James Gosling", table: "8", seat: "1", token: "james-gosling-6f1b8d34", otp: "819273", status: "not_admitted" },
      { id: "g18", name: "Bjarne Stroustrup", table: "8", seat: "2", token: "bjarne-stroustrup-3c7e5a91", otp: "364718", status: "not_admitted" },
      { id: "g19", name: "John McCarthy", table: "9", seat: "1", token: "john-mccarthy-9a4d2f76", otp: "957234", status: "not_admitted" },
      { id: "g20", name: "Marvin Minsky", table: "9", seat: "2", token: "marvin-minsky-1e8c4b39", otp: "681925", status: "admitted" },
      { id: "g21", name: "Claude Shannon", table: "10", seat: "1", token: "claude-shannon-7b3f9d64", otp: "425816", status: "not_admitted" },
      { id: "g22", name: "Edsger Dijkstra", table: "10", seat: "2", token: "edsger-dijkstra-5d1a7c48", otp: "738562", status: "not_admitted" },
    ],
  },
];

const EventsContext = createContext(null);

function makeId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function slugify(name) {
  const slug = String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "guest";
}

// Name up front for readability, random suffix so the link stays unguessable
// (the token is the only access control on the public flashcard page).
function generateToken(name) {
  const suffix = Math.random().toString(36).slice(2, 10);
  return `${slugify(name)}-${suffix}`;
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function loadInitialEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through to seed data
  }
  return seedEvents;
}

export function EventsProvider({ children }) {
  const [events, setEvents] = useState(loadInitialEvents);

  // Persist so admission/edits survive reloads and separate tabs (e.g. a
  // guest's flashcard tab vs. the admin dashboard tab) can see each other.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  // Cross-tab sync: pick up changes written by another tab. The "storage"
  // event is the fast path; a short poll is a fallback in case that event
  // doesn't fire in some environments (e.g. certain embedded/dev-tool
  // browser views), so status changes still show up within ~1s regardless.
  useEffect(() => {
    function applyIncoming(raw) {
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        setEvents((current) => (JSON.stringify(current) === raw ? current : parsed));
      } catch {
        // ignore malformed data from another tab
      }
    }

    function handleStorage(e) {
      if (e.key === STORAGE_KEY) applyIncoming(e.newValue);
    }

    window.addEventListener("storage", handleStorage);
    const pollId = setInterval(() => {
      applyIncoming(localStorage.getItem(STORAGE_KEY));
    }, 1000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(pollId);
    };
  }, []);

  function createEvent({ name, date, venue, colors, seatingMode, tableCount, seatCount }) {
    const event = {
      id: makeId("evt"),
      name,
      date,
      venue,
      colors,
      seatingMode,
      tableCount: Number(tableCount) || 0,
      seatCount: Number(seatCount) || 0,
      guests: [],
    };
    setEvents((prev) => [event, ...prev]);
    return event.id;
  }

  function updateEvent(eventId, updates) {
    setEvents((prev) => prev.map((ev) => (ev.id !== eventId ? ev : { ...ev, ...updates })));
  }

  function addGuest(eventId, { name, table, seat }) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id !== eventId
          ? ev
          : {
              ...ev,
              guests: [
                ...ev.guests,
                {
                  id: makeId("g"),
                  name,
                  table: table || "",
                  seat: seat || "",
                  token: generateToken(name),
                  otp: generateOtp(),
                  status: "not_admitted",
                },
              ],
            }
      )
    );
  }

  function addGuestsBulk(eventId, guestList) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id !== eventId
          ? ev
          : {
              ...ev,
              guests: [
                ...ev.guests,
                ...guestList.map(({ name, table, seat }) => ({
                  id: makeId("g"),
                  name,
                  table: table || "",
                  seat: seat || "",
                  token: generateToken(name),
                  otp: generateOtp(),
                  status: "not_admitted",
                })),
              ],
            }
      )
    );
  }

  function removeGuest(eventId, guestId) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id !== eventId ? ev : { ...ev, guests: ev.guests.filter((g) => g.id !== guestId) }
      )
    );
  }

  function updateGuest(eventId, guestId, updates) {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id !== eventId
          ? ev
          : {
              ...ev,
              guests: ev.guests.map((g) => (g.id === guestId ? { ...g, ...updates } : g)),
            }
      )
    );
  }

  function regenerateOtp(eventId, guestId) {
    updateGuest(eventId, guestId, { otp: generateOtp() });
  }

  function admitGuest(eventId, guestId) {
    updateGuest(eventId, guestId, { status: "admitted" });
  }

  function findGuestByToken(token) {
    for (const event of events) {
      const guest = event.guests.find((g) => g.token === token);
      if (guest) return { event, guest };
    }
    return null;
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        createEvent,
        updateEvent,
        addGuest,
        addGuestsBulk,
        removeGuest,
        updateGuest,
        regenerateOtp,
        admitGuest,
        findGuestByToken,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents must be used within EventsProvider");
  return ctx;
}
