"use client";

/* =========================
   IMPORTS
========================= */

import { useEffect, useState } from "react";

import DashboardCard from "@/components/DashboardCard";
import ProtectedRoute from "@/components/ProtectedRoute";

import { useAuth } from "@/context/AuthContext";

import {
  getCalendarEvents,
  createCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent,
} from "@/lib/supabase/calendar";

import { getContentItems } from "@/lib/supabase/content";

import { generateCalendarDays } from "@/lib/calendar-utils";

import {
  getConsistencyScore,
  getMissedScheduleCount,
  getSchedulePressure,
  getCreatorMomentum,
} from "@/lib/calendar-intelligence";

import { getCreatorAssessment } from "@/lib/supabase/assessments";

import { getCreatorRecommendations } from "@/lib/creator-recommendations";

/* =========================
   TYPES
========================= */

type CalendarEvent = {
  id: string;

  title: string;

  description: string | null;

  event_type: string;

  platform: string | null;

  scheduled_date: string;

  scheduled_time: string | null;

  status: string;

  was_completed: boolean;
};

/* =========================
   PAGE COMPONENT
========================= */

export default function CalendarPage() {
  /* =========================
     AUTH
  ========================= */

  const { user } = useAuth();

  /* =========================
     STATE
  ========================= */

  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [platform, setPlatform] = useState("");

  const [scheduledDate, setScheduledDate] = useState("");

  const [scheduledTime, setScheduledTime] = useState("");

  const [statusMessage, setStatusMessage] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  const [contentItems, setContentItems] = useState<any[]>([]);

  const [assessment, setAssessment] = useState<any>(null);

  /* =========================
     LOAD EVENTS
  ========================= */

  useEffect(() => {
    async function loadEvents() {
      if (!user) return;
  
      const data = await getCalendarEvents(user.id);
  
      const contentData = await getContentItems(user.id);

      const assessmentData = await getCreatorAssessment(user.id);
setAssessment(assessmentData);
  
      setEvents(data);
  
      setContentItems(contentData || []);
    }
  
    loadEvents();
  }, [user]);

  /* =========================
     CREATE EVENT
  ========================= */

  async function handleCreateEvent() {
    if (!user) return;

    if (!title || !scheduledDate) {
      setStatusMessage(
        "Title and scheduled date are required."
      );

      return;
    }

    setIsSaving(true);

    const result = await createCalendarEvent({
      user_id: user.id,

      title,

      description: description || null,

      platform: platform || null,

      scheduled_date: scheduledDate,

      scheduled_time: scheduledTime || null,

      event_type: "content",

      status: "planned",
    });

    if (result) {
      setEvents((prev) => [...prev, result]);

      setTitle("");
      setDescription("");
      setPlatform("");
      setScheduledDate("");
      setScheduledTime("");

      setStatusMessage(
        "Calendar event created successfully."
      );
    } else {
      setStatusMessage(
        "Failed to create calendar event."
      );
    }

    setIsSaving(false);
  }

  /* =========================
     MARK COMPLETE
  ========================= */

  async function markCompleted(eventId: string) {
    const updated = await updateCalendarEvent(eventId, {
      was_completed: true,
      status: "completed",
    });

    if (!updated) return;

    setEvents((prev) =>
      prev.map((event) =>
        event.id === eventId ? updated : event
      )
    );
  }

  /* =========================
     DELETE EVENT
  ========================= */

  async function removeEvent(eventId: string) {
    const success = await deleteCalendarEvent(eventId);

    if (!success) return;

    setEvents((prev) =>
      prev.filter((event) => event.id !== eventId)
    );
  }
  const calendarContentItems = contentItems
  .filter((item) => item.due_date)
  .map((item) => ({
    id: item.id,
    title: item.title,
    scheduled_date: item.due_date,
    platform: item.platform || null,
    status: item.status,
    source: "content",
  }));

const unifiedCalendarItems = [
  ...events.map((event) => ({
    ...event,
    source: "calendar",
  })),

  ...calendarContentItems,
].sort((a, b) =>
  a.scheduled_date.localeCompare(b.scheduled_date)
);

const consistencyScore = getConsistencyScore(events);

const missedScheduleCount = getMissedScheduleCount(events);

const schedulePressure = getSchedulePressure(
  events,
  assessment?.hours_per_week || 0
);

const creatorMomentum = getCreatorMomentum(consistencyScore);

const creatorRecommendations =
  getCreatorRecommendations({
    consistencyScore,

    missedScheduleCount,

    pressureLevel:
      schedulePressure.level,

    momentum: creatorMomentum,

    availableHours:
      assessment?.hours_per_week || 0,
  });

const currentDate = new Date();

const currentYear = currentDate.getFullYear();

const currentMonth = currentDate.getMonth();

const calendarDays = generateCalendarDays(
  currentYear,
  currentMonth
);

function getItemsForDay(day: number) {
  const formattedDay = String(day).padStart(2, "0");

  const formattedMonth = String(
    currentMonth + 1
  ).padStart(2, "0");

  const fullDate = `${currentYear}-${formattedMonth}-${formattedDay}`;

  return unifiedCalendarItems.filter(
    (item: any) =>
      item.scheduled_date === fullDate
  );
}

  /* =========================
     RENDER
  ========================= */

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-black text-white">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* =========================
             PAGE HEADER
          ========================= */}

          <div className="mb-8">
            <p className="text-sm uppercase tracking-widest text-zinc-500 mb-2">
              Calendar
            </p>

            <h1 className="text-5xl font-bold mb-3">
              Creator Schedule
            </h1>

            <p className="text-zinc-400 text-lg max-w-2xl">
              Track planned content, posting consistency,
              creator workload, and schedule follow-through.
            </p>
          </div>

          {/* =========================
             STATUS MESSAGE
          ========================= */}

          {statusMessage && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-zinc-300">
              {statusMessage}
            </div>
          )}

{/* =========================
   CALENDAR INTELLIGENCE
========================= */}

<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
  <DashboardCard title="Consistency">
    <p className="text-4xl font-bold text-white">{consistencyScore}%</p>
    <p className="text-zinc-400 text-sm mt-2">
      Completed scheduled calendar events.
    </p>
  </DashboardCard>

  <DashboardCard title="Missed">
    <p className="text-4xl font-bold text-white">{missedScheduleCount}</p>
    <p className="text-zinc-400 text-sm mt-2">
      Past events not marked complete.
    </p>
  </DashboardCard>

  <DashboardCard title="Pressure">
    <p className="text-3xl font-bold text-white">{schedulePressure.level}</p>
    <p className="text-zinc-400 text-sm mt-2">
      {schedulePressure.message}
    </p>
  </DashboardCard>

  <DashboardCard title="Momentum">
    <p className="text-3xl font-bold text-white">{creatorMomentum}</p>
    <p className="text-zinc-400 text-sm mt-2">
      Based on schedule completion behavior.
    </p>
  </DashboardCard>
</div>

<DashboardCard title="Creator Brain Recommendations">
  <div className="space-y-3">
    {creatorRecommendations.map(
      (recommendation, index) => (
        <div
          key={index}
          className="bg-zinc-950 border border-zinc-800 rounded-xl p-4"
        >
          <p className="text-zinc-200">
            {recommendation}
          </p>
        </div>
      )
    )}
  </div>
</DashboardCard>

          {/* =========================
             CREATE EVENT
          ========================= */}

          <DashboardCard title="Schedule Content">
            <div className="space-y-4">
              <input
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Content title"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
              />

              <textarea
                className="w-full h-24 bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Optional description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

              <input
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                placeholder="Platform: TikTok, YouTube, Twitch..."
                value={platform}
                onChange={(e) =>
                  setPlatform(e.target.value)
                }
              />

              <input
                type="date"
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={scheduledDate}
                onChange={(e) =>
                  setScheduledDate(e.target.value)
                }
              />

              <input
                type="time"
                className="w-full bg-zinc-950 border border-zinc-800 p-4 rounded-xl text-zinc-100"
                value={scheduledTime}
                onChange={(e) =>
                  setScheduledTime(e.target.value)
                }
              />

              <button
                onClick={handleCreateEvent}
                disabled={isSaving}
                className="bg-white text-black px-5 py-3 rounded-xl font-semibold hover:bg-zinc-300 transition disabled:opacity-50"
              >
                {isSaving
                  ? "Creating..."
                  : "Create Calendar Event"}
              </button>
            </div>
          </DashboardCard>

          {/* =========================
             EVENT LIST
          ========================= */}

          <DashboardCard title="Scheduled Events">
          {unifiedCalendarItems.length === 0 ? (
  <p className="text-zinc-400">
    No scheduled items yet.
  </p>
) : (
  <div className="space-y-4">
    {unifiedCalendarItems.map((item: any) => {
      const isContent =
        item.source === "content";

      const isCompleted =
        item.status === "completed" ||
        item.status === "Posted";

      return (
        <div
          key={`${item.source}-${item.id}`}
          className={`border rounded-xl p-5 ${
            isCompleted
              ? "bg-green-950 border-green-900"
              : isContent
              ? "bg-blue-950 border-blue-900"
              : "bg-purple-950 border-purple-900"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xl font-bold text-white">
                {item.title}
              </p>

              {item.description && (
                <p className="text-zinc-400">
                  {item.description}
                </p>
              )}

              <div className="text-sm text-zinc-300 space-y-1">
                <p>
                  Source:{" "}
                  {isContent
                    ? "Content Board"
                    : "Calendar Event"}
                </p>

                <p>
                  Date: {item.scheduled_date}
                </p>

                <p>
                  Platform:{" "}
                  {item.platform || "Not set"}
                </p>

                <p>
                  Status: {item.status}
                </p>
              </div>
            </div>

            {!isContent &&
              !item.was_completed && (
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() =>
                      markCompleted(item.id)
                    }
                    className="bg-green-500 text-black px-4 py-2 rounded-xl font-semibold hover:bg-green-400 transition"
                  >
                    Mark Complete
                  </button>

                  <button
                    onClick={() =>
                      removeEvent(item.id)
                    }
                    className="bg-red-900 text-red-100 px-4 py-2 rounded-xl font-semibold hover:bg-red-800 transition"
                  >
                    Delete
                  </button>
                </div>
              )}
          </div>
        </div>
      );
    })}
  </div>
)}
          </DashboardCard>

          <DashboardCard title="Monthly Calendar View">
  <div className="grid grid-cols-7 gap-3">
    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
      (day) => (
        <div
          key={day}
          className="text-center text-sm uppercase tracking-wider text-zinc-500 pb-2"
        >
          {day}
        </div>
      )
    )}

    {calendarDays.map((day, index) => {
      if (!day) {
        return (
          <div
            key={`empty-${index}`}
            className="bg-zinc-950 border border-zinc-900 rounded-xl min-h-[140px]"
          />
        );
      }

      const dayItems = getItemsForDay(day);

      return (
        <div
          key={day}
          className="bg-zinc-950 border border-zinc-800 rounded-xl min-h-[140px] p-3 flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">
            <p className="font-bold text-white">
              {day}
            </p>

            {dayItems.length > 0 && (
              <p className="text-xs text-zinc-500">
                {dayItems.length} item
                {dayItems.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          <div className="space-y-2 overflow-hidden">
            {dayItems.slice(0, 3).map((item: any) => {
              const isContent =
                item.source === "content";

              const isCompleted =
                item.status === "completed" ||
                item.status === "Posted";

              return (
                <div
                  key={`${item.source}-${item.id}`}
                  className={`text-xs rounded-lg px-2 py-1 truncate ${
                    isCompleted
                      ? "bg-green-900 text-green-100"
                      : isContent
                      ? "bg-blue-900 text-blue-100"
                      : "bg-purple-900 text-purple-100"
                  }`}
                >
                  {item.title}
                </div>
              );
            })}

            {dayItems.length > 3 && (
              <p className="text-xs text-zinc-500">
                +{dayItems.length - 3} more
              </p>
            )}
          </div>
        </div>
      );
    })}
  </div>
</DashboardCard>

        </div>
      </main>
    </ProtectedRoute>
  );
}