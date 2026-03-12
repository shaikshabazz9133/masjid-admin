"use client";

import { useState, useEffect, FormEvent } from "react";
import {
  Plus,
  Trash2,
  CalendarDays,
  Clock,
  MapPin,
  PlayCircle,
  ImageIcon,
} from "lucide-react";
import Header from "@/components/Header";
import Modal from "@/components/Modal";
import { useSidebarToggle } from "@/app/(dashboard)/layout";
import { getEvents, addEvent, deleteEvent, formatDate } from "@/lib/storage";
import type { Event } from "@/lib/types";

const EMPTY_FORM = {
  title: "",
  date: "",
  time: "",
  description: "",
  imageUrl: "",
  videoUrl: "",
};

export default function EventsPage() {
  const toggle = useSidebarToggle();
  const [events, setEvents] = useState<Event[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewEvent, setViewEvent] = useState<Event | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  const today = new Date().toISOString().split("T")[0];
  const upcoming = events.filter((e) => e.date >= today);
  const past = events.filter((e) => e.date < today);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!form.title.trim()) {
      setFormError("Event title is required.");
      return;
    }
    if (!form.date) {
      setFormError("Please select a date.");
      return;
    }
    if (!form.time) {
      setFormError("Please enter a time.");
      return;
    }

    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));
    const newEvent = addEvent({
      title: form.title.trim(),
      date: form.date,
      time: form.time,
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim() || undefined,
      videoUrl: form.videoUrl.trim() || undefined,
    });
    setEvents((prev) => [newEvent, ...prev]);
    setForm(EMPTY_FORM);
    setModalOpen(false);
    setSaving(false);
  }

  function handleDelete(id: string) {
    deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setDeleteTarget(null);
    if (viewEvent?.id === id) setViewEvent(null);
  }

  function formatTime(time: string) {
    if (!time) return "";
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const hour = h % 12 || 12;
    return `${hour}:${String(m).padStart(2, "0")} ${period}`;
  }

  function isUpcoming(event: Event) {
    return event.date >= today;
  }

  function EventCard({ event, index }: { event: Event; index: number }) {
    const upcoming = isUpcoming(event);
    return (
      <div
        className="glass-card rounded-2xl overflow-hidden hover:border-emerald-500/20 transition-all duration-300 group cursor-pointer"
        style={{
          animation: `slideUp ${0.1 + index * 0.06}s ease-out forwards`,
          opacity: 0,
        }}
        onClick={() => setViewEvent(event)}
      >
        {/* Image / Gradient header */}
        <div
          className="relative h-28 flex items-end overflow-hidden"
          style={{
            background: event.imageUrl
              ? `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(15,23,42,0.9)), url(${event.imageUrl}) center/cover`
              : `linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.08))`,
          }}
        >
          {!event.imageUrl && (
            <div className="absolute inset-0 flex items-center justify-center">
              <CalendarDays
                className="w-12 h-12 opacity-10"
                style={{ color: "#10b981" }}
              />
            </div>
          )}
          {/* Status badge */}
          <div className="absolute top-3 right-3">
            <span className={`badge ${upcoming ? "badge-green" : "badge-red"}`}>
              {upcoming ? "Upcoming" : "Past"}
            </span>
          </div>
          {/* Date chip */}
          <div className="absolute bottom-3 left-3">
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-sm"
              style={{
                background: "rgba(15,23,42,0.8)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <CalendarDays className="w-3 h-3" style={{ color: "#10b981" }} />
              <span
                className="text-xs font-medium"
                style={{ color: "#f8fafc" }}
              >
                {new Date(event.date).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Card body */}
        <div className="p-4">
          <h3
            className="font-semibold text-sm mb-1 group-hover:text-emerald-400 transition-colors"
            style={{ color: "#f8fafc" }}
          >
            {event.title}
          </h3>
          <div className="flex items-center gap-1.5 mb-2">
            <Clock className="w-3 h-3" style={{ color: "#64748b" }} />
            <span className="text-xs" style={{ color: "#64748b" }}>
              {formatTime(event.time)}
            </span>
          </div>
          {event.description && (
            <p
              className="text-xs line-clamp-2 mb-3"
              style={{ color: "#64748b" }}
            >
              {event.description}
            </p>
          )}

          {/* Media indicators */}
          {(event.imageUrl || event.videoUrl) && (
            <div className="flex items-center gap-2 mb-3">
              {event.imageUrl && (
                <span
                  className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: "rgba(59,130,246,0.1)",
                    color: "#60a5fa",
                  }}
                >
                  <ImageIcon className="w-2.5 h-2.5" /> Image
                </span>
              )}
              {event.videoUrl && (
                <span
                  className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
                  style={{
                    background: "rgba(139,92,246,0.1)",
                    color: "#a78bfa",
                  }}
                >
                  <PlayCircle className="w-2.5 h-2.5" /> Video
                </span>
              )}
            </div>
          )}

          <div
            className="flex items-center justify-between pt-3"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <span className="text-xs font-mono" style={{ color: "#334155" }}>
              #{event.id.slice(-6)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setDeleteTarget(event.id);
              }}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: "#ef4444" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(239,68,68,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "transparent";
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header
        title="Events"
        subtitle="Manage Masjid events and programs"
        onMenuToggle={toggle}
      />

      <div className="p-4 md:p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass-card rounded-xl p-3 md:p-4">
            <p className="text-xs font-medium" style={{ color: "#64748b" }}>
              Total Events
            </p>
            <p
              className="text-xl font-bold mt-0.5"
              style={{ color: "#f8fafc" }}
            >
              {events.length}
            </p>
          </div>
          <div className="glass-card rounded-xl p-3 md:p-4">
            <p className="text-xs font-medium" style={{ color: "#64748b" }}>
              Upcoming
            </p>
            <p
              className="text-xl font-bold mt-0.5"
              style={{ color: "#10b981" }}
            >
              {upcoming.length}
            </p>
          </div>
          <div className="glass-card rounded-xl p-3 md:p-4">
            <p className="text-xs font-medium" style={{ color: "#64748b" }}>
              Past
            </p>
            <p
              className="text-xl font-bold mt-0.5"
              style={{ color: "#64748b" }}
            >
              {past.length}
            </p>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm" style={{ color: "#475569" }}>
            {events.length} event{events.length !== 1 ? "s" : ""} total
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary text-sm"
          >
            <Plus className="w-4 h-4" /> Create Event
          </button>
        </div>

        {/* Upcoming events */}
        {upcoming.length > 0 && (
          <div>
            <h2
              className="text-sm font-semibold mb-3 flex items-center gap-2"
              style={{ color: "#94a3b8" }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "#10b981" }}
              />
              Upcoming Events
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {upcoming.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Past events */}
        {past.length > 0 && (
          <div>
            <h2
              className="text-sm font-semibold mb-3 flex items-center gap-2"
              style={{ color: "#94a3b8" }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "#475569" }}
              />
              Past Events
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 opacity-70">
              {past.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </div>
        )}

        {events.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center">
            <CalendarDays
              className="w-12 h-12 mx-auto mb-3 opacity-30"
              style={{ color: "#64748b" }}
            />
            <p className="text-sm" style={{ color: "#475569" }}>
              No events yet. Create your first event!
            </p>
          </div>
        )}
      </div>

      {/* Create Event Modal */}
      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setForm(EMPTY_FORM);
          setFormError("");
        }}
        title="Create New Event"
        maxWidth="560px"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              Event Title *
            </label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="e.g. Ramadan Night Program"
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Date *
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((f) => ({ ...f, date: e.target.value }))
                }
                className="input-field"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                style={{ color: "#94a3b8" }}
              >
                Time *
              </label>
              <input
                type="time"
                value={form.time}
                onChange={(e) =>
                  setForm((f) => ({ ...f, time: e.target.value }))
                }
                className="input-field"
              />
            </div>
          </div>
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              placeholder="Event details and description…"
              className="input-field resize-none"
            />
          </div>
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              <span className="flex items-center gap-1.5">
                <ImageIcon className="w-3 h-3" /> Event Image URL
              </span>
            </label>
            <input
              value={form.imageUrl}
              onChange={(e) =>
                setForm((f) => ({ ...f, imageUrl: e.target.value }))
              }
              placeholder="https://example.com/image.jpg"
              className="input-field"
            />
          </div>
          <div>
            <label
              className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              <span className="flex items-center gap-1.5">
                <PlayCircle className="w-3 h-3" /> Event Video URL
              </span>
            </label>
            <input
              value={form.videoUrl}
              onChange={(e) =>
                setForm((f) => ({ ...f, videoUrl: e.target.value }))
              }
              placeholder="https://youtube.com/watch?v=..."
              className="input-field"
            />
          </div>
          {formError && (
            <p
              className="text-sm p-2.5 rounded-lg"
              style={{
                background: "rgba(239,68,68,0.1)",
                color: "#f87171",
                border: "1px solid rgba(239,68,68,0.2)",
              }}
            >
              {formError}
            </p>
          )}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setModalOpen(false);
                setForm(EMPTY_FORM);
              }}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex-1 justify-center"
            >
              {saving ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                  Saving…
                </>
              ) : (
                <>
                  <CalendarDays className="w-4 h-4" /> Create Event
                </>
              )}
            </button>
          </div>
        </form>
      </Modal>

      {/* Event View Modal */}
      <Modal
        open={!!viewEvent}
        onClose={() => setViewEvent(null)}
        title="Event Details"
        maxWidth="520px"
      >
        {viewEvent && (
          <div className="space-y-4">
            {viewEvent.imageUrl && (
              <div className="rounded-xl overflow-hidden h-40">
                <img
                  src={viewEvent.imageUrl}
                  alt={viewEvent.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold" style={{ color: "#f8fafc" }}>
                {viewEvent.title}
              </h3>
              <span
                className={`badge flex-shrink-0 ${isUpcoming(viewEvent) ? "badge-green" : "badge-red"}`}
              >
                {isUpcoming(viewEvent) ? "Upcoming" : "Past"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div
                className="p-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <CalendarDays
                    className="w-3.5 h-3.5"
                    style={{ color: "#10b981" }}
                  />
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Date
                  </span>
                </div>
                <p className="text-sm font-medium" style={{ color: "#f8fafc" }}>
                  {formatDate(viewEvent.date)}
                </p>
              </div>
              <div
                className="p-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-3.5 h-3.5" style={{ color: "#10b981" }} />
                  <span
                    className="text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "#64748b" }}
                  >
                    Time
                  </span>
                </div>
                <p className="text-sm font-medium" style={{ color: "#f8fafc" }}>
                  {new Date(`2000-01-01T${viewEvent.time}`).toLocaleTimeString(
                    "en-GB",
                    { hour: "2-digit", minute: "2-digit", hour12: true },
                  )}
                </p>
              </div>
            </div>

            {viewEvent.description && (
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider mb-1.5"
                  style={{ color: "#64748b" }}
                >
                  Description
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#94a3b8" }}
                >
                  {viewEvent.description}
                </p>
              </div>
            )}

            {viewEvent.videoUrl && (
              <a
                href={viewEvent.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-3 rounded-xl transition-colors"
                style={{
                  background: "rgba(139,92,246,0.1)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  color: "#a78bfa",
                  textDecoration: "none",
                }}
              >
                <PlayCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Watch Event Video</span>
              </a>
            )}

            <div className="flex gap-3 pt-1">
              <button
                onClick={() => setViewEvent(null)}
                className="btn-secondary flex-1"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setDeleteTarget(viewEvent.id);
                  setViewEvent(null);
                }}
                className="btn-danger flex items-center justify-center gap-2 flex-1"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Delete"
        maxWidth="380px"
      >
        <p className="text-sm mb-5" style={{ color: "#94a3b8" }}>
          Delete this event? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setDeleteTarget(null)}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={() => deleteTarget && handleDelete(deleteTarget)}
            className="btn-danger flex-1 flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
