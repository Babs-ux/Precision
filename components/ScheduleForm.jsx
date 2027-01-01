'use client';
import React, { useMemo, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'sonner';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';

// --- HELPERS ---
const MONTH_NAMES = [
  'January','February','March','April','May','June','July','August','September','October','November','December'
];

function pad(n) { return n.toString().padStart(2, '0'); }

function formatTimeLabel(hhmm) {
  const [hh, mm] = hhmm.split(':').map(Number);
  const period = hh >= 12 ? 'pm' : 'am';
  let hour = hh % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${pad(mm)}${period}`;
}

function generateTimeSlots(startHour = 9, endHour = 17, intervalMinutes = 60) {
  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    for (let m = 0; m < 60; m += intervalMinutes) {
      slots.push(`${pad(h)}:${pad(m)}`);
    }
  }
  return slots;
}

function getMonthWeeks(year, month) {
  const lastDay = new Date(year, month + 1, 0);
  const weeks = [];
  let week = new Array(7).fill(null);
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const dt = new Date(year, month, d);
    const wd = dt.getDay();
    week[wd] = dt;
    if (wd === 6 || d === lastDay.getDate()) {
      weeks.push(week);
      week = new Array(7).fill(null);
    }
  }
  return weeks;
}

export default function ScheduleForm({ userId, onParentClose }) {
  // --- STATE ---
  const [durationMins] = useState(60);
  const [loading, setLoading] = useState(false);
  const [fetchingBusy, setFetchingBusy] = useState(false); // Skeleton state
  const [bookedSlots, setBookedSlots] = useState([]);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const monthWeeks = useMemo(() => getMonthWeeks(viewYear, viewMonth), [viewYear, viewMonth]);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const timeSlots = useMemo(() => generateTimeSlots(9, 17, 60), []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceMobile, setServiceMobile] = useState(false);
  const [serviceSound, setServiceSound] = useState(false);
  const [notes, setNotes] = useState('');

  // Fetch busy times whenever the date changes
  useEffect(() => {
    async function fetchBusyTimes() {
      if (!selectedDate) return;
      setFetchingBusy(true);
      try {
        const dayEnd = new Date(selectedDate);
        dayEnd.setDate(dayEnd.getDate() + 1);
        const params = new URLSearchParams({ timeMin: selectedDate.toISOString(), timeMax: dayEnd.toISOString() });
        const res = await fetch(`/api/calendar/list?${params}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Could not load available times');
        setBookedSlots(json.busy || []);
      } catch (err) {
        setBookedSlots([]);
        toast.error(err.message);
      } finally {
        setFetchingBusy(false);
      }
    }
    fetchBusyTimes();
  }, [selectedDate]);

  // Booked if the slot overlaps a busy event, or has already started
  const isTimeBooked = (time) => {
    const iso = buildIso(selectedDate, time, durationMins);
    if (!iso) return false;
    const start = Date.parse(iso.startIso);
    const end = Date.parse(iso.endIso);
    return start <= Date.now() || bookedSlots.some(b => start < Date.parse(b.end) && end > Date.parse(b.start));
  };

  function prevMonth() { const m = viewMonth - 1; if (m < 0) { setViewMonth(11); setViewYear(y => y - 1); } else setViewMonth(m); }
  function nextMonth() { const m = viewMonth + 1; if (m > 11) { setViewMonth(0); setViewYear(y => y + 1); } else setViewMonth(m); }
  function isSameDay(a, b) { if (!a || !b) return false; return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }

  function selectDay(d) {
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    if (dayStart < today) { toast.error('Cannot pick a past date'); return; }
    setSelectedDate(dayStart);
    setSelectedTime('');
  }

  function buildIso(startDate, timeStr, duration) {
    if (!startDate || !timeStr) return null;
    const [hh, mm] = timeStr.split(':').map(Number);
    const dt = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate(), hh, mm, 0);
    const end = new Date(dt.getTime() + duration * 60000);
    return { startIso: dt.toISOString(), endIso: end.toISOString() };
  }

  function handleOpenConfirm(e) {
    e?.preventDefault();
    if (!selectedDate || !selectedTime) return toast.error('Pick a date and time');
    if (isTimeBooked(selectedTime)) return toast.error('This time is already booked.');
    setIsModalOpen(true);
  }

  async function handleConfirm(e) {
    e?.preventDefault();
    if (isTimeBooked(selectedTime)) {
      toast.error('This slot was just taken! Try another time.');
      setIsModalOpen(false);
      return;
    }

    const iso = buildIso(selectedDate, selectedTime, durationMins);
    setLoading(true);

    try {
      const res = await fetch('/api/calendar/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          summary: `${name || 'Consultation'}`.trim(),
          description: notes,
          startDateTime: iso.startIso,
          endDateTime: iso.endIso,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          attendees: email ? [email] : []
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error?.message || 'Failed to schedule');
      }
      toast.success('Success! Check your email.');
      setIsModalOpen(false);
      if (onParentClose) onParentClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      onClick={() => onParentClose?.()}
      className="w-full bg-[#FBFBFA] rounded-3xl overflow-hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-6xl mx-auto p-3 sm:p-6"
      >
        <button
          type="button"
          aria-label="Close scheduler"
          onClick={() => onParentClose?.()}
          className="absolute top-6 right-6 sm:top-9 sm:right-9 z-10 px-3 py-1 text-2xl leading-none text-slate-500"
        >
          ×
        </button>
        <div className="bg-white border border-slate-100 rounded-3xl p-4 sm:p-6 flex flex-col lg:flex-row gap-6 shadow-sm">
          {/* Left Column */}
          <div className="lg:w-56 border-b lg:border-b-0 lg:border-r border-slate-100 pb-4 lg:pb-0 lg:pr-6 flex-shrink-0">
             <div className="text-sm font-semibold text-slate-900">1 hour Appointment</div>
             <div className="mt-4 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold inline-block">{durationMins}m</div>
          </div>

          {/* Center: Calendar */}
          <div className="flex-1 min-w-0 lg:px-6">
             <div className="flex items-center justify-between mb-4 font-semibold">
              <div className="text-slate-800">{MONTH_NAMES[viewMonth]} {viewYear}</div>
              <div className="flex gap-2">
                <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-lg">Prev</button>
                <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-lg">Next</button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {monthWeeks.map((week, wi) => week.map((d, di) => {
                const disabled = !d || d < today;
                const isSelected = d && isSameDay(d, selectedDate);
                return (
                  <button
                    key={`${wi}-${di}`}
                    disabled={disabled}
                    onClick={() => selectDay(d)}
                    className={`aspect-square rounded-lg text-sm ${
                      !d ? '' : disabled ? 'text-slate-200' : isSelected ? 'bg-red-600 text-white' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {d?.getDate()}
                  </button>
                );
              }))}
            </div>
          </div>

          {/* Right: Time Slots with Skeleton */}
          <div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6 flex-shrink-0">
            <div className="font-semibold text-slate-800 mb-4">Available Times</div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 lg:flex lg:flex-col lg:h-[400px] lg:overflow-y-auto lg:pr-2">
              {fetchingBusy ? (
                // SKELETON STATE
                [...Array(6)].map((_, i) => (
                  <div key={i} className="w-full h-12 bg-slate-100 animate-pulse rounded-xl" />
                ))
              ) : (
                timeSlots.map((t) => {
                  const isBooked = isTimeBooked(t);
                  const isSelected = t === selectedTime;
                  return (
                    <button
                      key={t}
                      disabled={isBooked || !selectedDate}
                      onClick={() => setSelectedTime(t)}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        isBooked ? 'bg-slate-50 border-slate-100 opacity-50 cursor-not-allowed' :
                        isSelected ? 'bg-red-50 border-red-200 text-red-700 font-bold' : 'bg-white border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-sm">{formatTimeLabel(t)}</div>
                      {isBooked && <div className="text-[10px] text-slate-400">Already Booked</div>}
                    </button>
                  );
                })
              )}
            </div>
            <button
              onClick={handleOpenConfirm}
              disabled={!selectedDate || !selectedTime || fetchingBusy}
              className="w-full mt-4 py-3 bg-red-600 text-white rounded-xl font-bold disabled:bg-slate-200"
            >
              Schedule
            </button>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && createPortal(
        <div
          onClick={(e) => { e.stopPropagation(); setIsModalOpen(false); }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-5 sm:p-8 max-h-[90dvh] overflow-y-auto text-slate-900"
          >
            <h2 className="text-2xl font-bold mb-6">Confirm Appointment</h2>
            <form onSubmit={handleConfirm} className="space-y-4">
              <input placeholder="Your Name" value={name} onChange={e => setName(e.target.value)} required className="p-3 border rounded-xl w-full" />
              <input placeholder="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="p-3 border rounded-xl w-full" />
              <textarea placeholder="Notes..." value={notes} onChange={e => setNotes(e.target.value)} className="w-full p-3 border rounded-xl h-32" />
              <button disabled={loading} className="w-full py-4 bg-red-600 text-white rounded-xl font-bold">
                {loading ? 'Processing...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}