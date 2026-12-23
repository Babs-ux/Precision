'use client';
import React, { useMemo, useState } from 'react';
import { toast } from 'sonner';

// add this import (update path if your project exposes shadcn components elsewhere)
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';

// helper: month names + padding & formatting
const MONTH_NAMES = [
  'January','February','March','April','May','June','July','August','September','October','November','December'
];
function pad(n){ return n.toString().padStart(2,'0'); }
function formatTimeLabel(hhmm) {
  const [hh, mm] = hhmm.split(':').map(Number);
  const period = hh >= 12 ? 'pm' : 'am';
  let hour = hh % 12;
  if (hour === 0) hour = 12;
  return `${hour}:${pad(mm)}${period}`;
}

// calendar helpers (same as before)
function generateTimeSlots(startHour = 9, endHour = 17, intervalMinutes = 15) {
  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    for (let m = 0; m < 60; m += intervalMinutes) {
      const hh = pad(h);
      const mm = pad(m);
      slots.push(`${hh}:${mm}`);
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

export default function ScheduleForm({ userId }) {
  // form & selection state
  const [summary, setSummary] = useState('60 Min Appointment');
  const [durationMins] = useState(60); // fixed per screenshot
  const [loading, setLoading] = useState(false);

  // control collapsible open/close for times
  const [timesOpen, setTimesOpen] = useState(true);

  // calendar navigation state
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0,0,0,0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const monthWeeks = useMemo(() => getMonthWeeks(viewYear, viewMonth), [viewYear, viewMonth]);

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const timeSlots = useMemo(() => generateTimeSlots(9, 17, 60), []);

  function prevMonth(){ const m = viewMonth - 1; if (m < 0) { setViewMonth(11); setViewYear(y => y-1); } else setViewMonth(m); }
  function nextMonth(){ const m = viewMonth + 1; if (m > 11) { setViewMonth(0); setViewYear(y => y+1); } else setViewMonth(m); }
  function isSameDay(a,b){ if(!a||!b) return false; return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate(); }
  function selectDay(d){ if(!d) return; const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()); if (dayStart < today) { toast.error('Cannot pick a past date'); return; } setSelectedDate(dayStart); setSelectedTime(''); }
  function selectTime(t){ setSelectedTime(t); }

  // modal state + form fields
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceMobile, setServiceMobile] = useState(false);
  const [serviceSound, setServiceSound] = useState(false);
  const [notes, setNotes] = useState('');

  // build ISO for API
  function buildIso(startDate, timeStr, duration) {
    if (!startDate || !timeStr) return null;
    const [hh, mm] = timeStr.split(':').map(Number);
    const dt = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate(), hh, mm, 0);
    const end = new Date(dt.getTime() + duration * 60000);
    return { startIso: dt.toISOString(), endIso: end.toISOString() };
  }

  // When user clicks Schedule button -> open modal
  function handleOpenConfirm(e){
    e.preventDefault();
    if (!selectedDate || !selectedTime) return toast.error('Pick a date and time');
    setIsModalOpen(true);
  }

  // Confirm -> call API create
  async function handleConfirm(e){
    e.preventDefault();
    if (!selectedDate || !selectedTime) return toast.error('Pick a date and time');

    const iso = buildIso(selectedDate, selectedTime, durationMins);
    if (!iso) return toast.error('Invalid date/time');

    setLoading(true);
    try {
      const res = await fetch('/api/calendar/create', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({
          userId: userId || process.env.DEV_DEFAULT_USER_ID || 'localuser',
          summary: `${name || 'Consultation'} - ${serviceMobile ? 'Mobile' : ''} ${serviceSound ? 'Sound' : ''}`.trim(),
          description: `${notes}\n\nContact: ${name || ''} ${email || ''}`.trim(),
          startDateTime: iso.startIso,
          endDateTime: iso.endIso,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          attendees: email ? [email] : []
        }),
      });

      const json = await res.json().catch(()=>({}));
      if (!res.ok) {
        console.error('create error', res.status, json);
        toast.error(json?.error?.message || 'Failed to schedule — try again');
        setLoading(false);
        return;
      }

      toast.success('Scheduled! Please check your Google Calendar.');
      // optionally open google link if returned
      if (json?.event?.htmlLink) window.open(json.event.htmlLink, '_blank', 'noopener');

      // reset / close modal
      setIsModalOpen(false);
      setName(''); setEmail(''); setNotes(''); setServiceMobile(false); setServiceSound(false);
    } catch (err) {
      console.error(err);
      toast.error('Network error. Try again.');
    } finally {
      setLoading(false);
    }
  }

  // grouped slots by hour for display
  const groupedSlots = useMemo(() => {
    const map = {};
    for (const s of timeSlots) {
      const hour = s.split(':')[0];
      if (!map[hour]) map[hour] = [];
      map[hour].push(s);
    }
    return map;
  }, [timeSlots]);

  return (
    <div className="max-w-md py-8 mx-auto">
      <form className="space-y-6" onSubmit={handleOpenConfirm}>
        {/* header */}
        <div className="bg-white rounded-lg shadow px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs text-slate-500">Precision Customer Care</div>
              <h1 className="text-2xl font-extrabold text-slate-900 mt-1">1 Hour Appointment</h1>
              <div className="mt-2 flex items-center gap-3">
                <div className="text-sm text-slate-600 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-slate-600">
                    <path d="M12 8v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                  <span className="font-medium">60m</span>
                </div>

                <div className="inline-flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-2 py-1 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 11L6 6"/><path stroke-linejoin="round" d="M5 7.5L7.5 5l-3-1.5l-1 1zm14.975 1.475a3.5 3.5 0 0 0 .79-3.74l-1.422 1.422h-2v-2l1.422-1.422a3.5 3.5 0 0 0-4.529 4.53l-6.47 6.471a3.5 3.5 0 0 0-4.53 4.529l1.421-1.422h2v2l-1.422 1.422a3.5 3.5 0 0 0 4.53-4.528l6.472-6.472a3.5 3.5 0 0 0 3.738-.79Z"/><path stroke-linejoin="round" d="m11.797 14.5l5.604 5.604a1.35 1.35 0 0 0 1.911 0l.792-.792a1.35 1.35 0 0 0 0-1.911L14.5 11.797"/></g></svg>
                  <span>Repairs</span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm text-slate-500">Duration</div>
              <div className="mt-1 inline-flex items-center px-3 py-1 rounded-full bg-red-600 text-white text-sm font-semibold">
                {durationMins}m
              </div>
            </div>
          </div>
        </div>

        {/* calendar */}
        <div className="bg-white rounded-lg shadow px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="font-semibold text-slate-800">{MONTH_NAMES[viewMonth]} {viewYear}</div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={prevMonth} className="p-2 rounded-md hover:bg-slate-100">
                <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <button type="button" onClick={nextMonth} className="p-2 rounded-md hover:bg-slate-100">
                <svg className="w-4 h-4 text-slate-600" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 text-xs text-slate-500 mb-2">
            <div className="text-center">Sun</div><div className="text-center">Mon</div><div className="text-center">Tue</div>
            <div className="text-center">Wed</div><div className="text-center">Thu</div><div className="text-center">Fri</div><div className="text-center">Sat</div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {monthWeeks.map((week, wi) =>
              week.map((d, di) => {
                const isToday = d && isSameDay(d, today);
                const isSelected = d && isSameDay(d, selectedDate);
                const disabled = !d || (d && new Date(d.getFullYear(), d.getMonth(), d.getDate()) < today);
                return (
                  <button
                    key={`${wi}-${di}`}
                    type="button"
                    onClick={() => d && selectDay(d)}
                    disabled={disabled}
                    className={`w-full aspect-square flex items-center justify-center rounded-md text-sm ${
                      disabled ? 'text-slate-300' : isSelected ? 'bg-red-600 text-white' : isToday ? 'bg-slate-100 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {d ? d.getDate() : ''}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* time slots (collapsible) */}
        <div className="bg-white rounded-lg shadow px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <Collapsible open={timesOpen} onOpenChange={setTimesOpen}>
              <div className="flex items-center justify-between w-full">
                <CollapsibleTrigger className="flex items-center gap-3 p-0">
                  <div className="font-semibold text-slate-800">Available times</div>
                </CollapsibleTrigger>
                {/* add space between label and date */}
                <div className="text-sm text-slate-500 ml-6">{selectedDate ? selectedDate.toLocaleDateString() : 'Pick a day'}</div>
              </div>

              <CollapsibleContent>
                <div
                  className="flex flex-col gap-3 overflow-x-auto overflow-y-hidden transition-[max-height] duration-300 ease-in-out mt-3"
                  style={{ maxHeight: timesOpen ? 800 : 0 }}
                >
                  {timeSlots.map((t) => {
                     const disabled = !selectedDate || (selectedDate && new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate()) < today);
                     const selected = t === selectedTime;
                     return (
                       <div key={t} className="flex">
                         <button
                           type="button"
                           onClick={() => !disabled && selectTime(t)}
                           disabled={disabled}
                           className={`text-left min-w-[420px] rounded-xl px-6 py-3 border ${selected ? 'bg-red-50 border-red-300' : 'bg-white border-slate-100'} hover:shadow-sm flex items-center justify-between`}
                         >
                           <span className={`${selected ? 'text-red-700 font-semibold' : 'text-slate-700'}`}>{formatTimeLabel(t)}</span>
                           <span className="text-xs text-slate-400">{selected ? 'Selected' : ''}</span>
                         </button>
                       </div>
                     );
                   })}
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>

        {/* action row */}
        <div className="flex items-center justify-between gap-4">
          <div className="text-sm text-slate-500">Times shown in your timezone</div>
          <button
            type="submit"
            disabled={!selectedDate || !selectedTime}
            className={`rounded-md px-4 py-2 text-sm font-medium ${!selectedDate || !selectedTime ? 'bg-slate-300' : 'bg-red-600 hover:bg-red-700'} text-white`}
          >
            Schedule
          </button>
        </div>
      </form>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-md bg-[#FBFBFA] rounded-lg shadow-lg z-60 overflow-hidden">
            <form onSubmit={handleConfirm} className="p-6 space-y-4">
              {/* chips */}
              <div className="flex items-center gap-3 mb-1">
                <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M8 7h8v2H8z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span>{selectedDate ? `${MONTH_NAMES[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}, ${formatTimeLabel(selectedTime)}` : ''}</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 8v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span>{durationMins}m</span>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600">Your name</label>
                <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full mt-1 p-2 border rounded-md" />
              </div>

              <div>
                <label className="text-xs text-slate-600">Email address</label>
                <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full mt-1 p-2 border rounded-md" />
              </div>

              <div>
                <label className="text-sm font-medium">What services are you looking for?</label>
                <div className="flex flex-col gap-2 mt-2">
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={serviceMobile} onChange={(e)=>setServiceMobile(e.target.checked)} />
                    <span>Mobile Integrations</span>
                  </label>
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" checked={serviceSound} onChange={(e)=>setServiceSound(e.target.checked)} />
                    <span>Sound Works</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-600">Please tell us more about your project</label>
                <textarea value={notes} onChange={(e)=>setNotes(e.target.value)} className="w-full mt-1 p-2 border rounded-md h-28" />
              </div>

              <div className="text-xs text-slate-400">By proceeding, you agree to our Terms and Privacy Policy</div>

              <div className="flex items-center justify-end gap-3 mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-3 py-1 text-sm">Back</button>
                <button type="submit" disabled={loading} className="px-3 py-1 rounded bg-red-600 text-white text-sm">
                  {loading ? 'Confirming…' : 'Confirm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
