/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SCHEDULE } from '../data';
import { ScheduleEvent } from '../types';
import { Clock, Users, ArrowRight, MapPin, CalendarDays, Coffee, Award, Sparkles, Filter } from 'lucide-react';

export default function ScheduleView() {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [filterType, setFilterType] = useState<string>('all');

  const selectedDay = SCHEDULE[activeDayIdx];

  const filteredEvents = selectedDay.events.filter(event => {
    if (filterType === 'all') return true;
    if (filterType === 'technical' && event.type === 'technical') return true;
    if (filterType === 'workshop' && (event.type === 'workshop' || event.type === 'field-visit')) return true;
    if (filterType === 'industry' && (event.type === 'industry' || event.type === 'startup' || event.type === 'plenary')) return true;
    if (filterType === 'general' && (event.type === 'general' || event.type === 'inaugural' || event.type === 'poster')) return true;
    return false;
  });

  const getEventBadgeStyles = (type: string) => {
    switch (type) {
      case 'inaugural':
        return { text: 'Inaugural', bg: 'bg-amber-100 text-amber-800 border-amber-200' };
      case 'technical':
        return { text: 'Scientific Track', bg: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
      case 'poster':
        return { text: 'Poster Session', bg: 'bg-blue-100 text-blue-800 border-blue-200' };
      case 'plenary':
        return { text: 'Plenary Debate', bg: 'bg-purple-100 text-purple-800 border-purple-200' };
      case 'industry':
        return { text: 'Trade & Policy', bg: 'bg-teal-100 text-teal-800 border-teal-200' };
      case 'startup':
        return { text: 'Startup Arena', bg: 'bg-indigo-100 text-indigo-800 border-indigo-200' };
      case 'workshop':
        return { text: 'Practice Workshop', bg: 'bg-orange-100 text-orange-850 border-orange-200' };
      case 'field-visit':
        return { text: 'Field Tour', bg: 'bg-sky-100 text-sky-800 border-sky-200' };
      default:
        return { text: 'General', bg: 'bg-neutral-100 text-neutral-800 border-neutral-250' };
    }
  };

  return (
    <div id="schedule-view-container" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Conference Itinerary</span>
        <h2 id="schedule-title" className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-neutral-900 leading-snug">
          Programme Schedule
        </h2>
        <p className="text-neutral-550 text-sm leading-relaxed">
          Plan your timeline across two high-impact days of science panels, World Bamboo Day trade showcases, and hands-on fabrication workshops.
        </p>
      </div>

      {/* Day Toggles */}
      <div id="schedule-days-nav" className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {SCHEDULE.map((day, idx) => {
          const isActive = idx === activeDayIdx;
          return (
            <button
              key={idx}
              id={`schedule-day-btn-${idx}`}
              onClick={() => {
                setActiveDayIdx(idx);
                setFilterType('all');
              }}
              className={`p-5 rounded-2xl border text-left cursor-pointer transition-all ${
                isActive
                  ? 'bg-emerald-950 text-white border-emerald-900 shadow-lg'
                  : 'bg-white text-neutral-800 border-neutral-150 hover:border-emerald-200'
              }`}
            >
              <div className="flex items-center space-x-2">
                <CalendarDays className={`h-4.5 w-4.5 ${isActive ? 'text-amber-400' : 'text-emerald-700'}`} />
                <span className="text-xs uppercase font-extrabold font-mono tracking-wider">Day {idx + 1} Schedule</span>
              </div>
              <p className="font-bold text-base mt-2">{day.dayName}</p>
              <p className={`text-xs mt-1 ${isActive ? 'text-emerald-200' : 'text-neutral-400'}`}>{day.date}</p>
            </button>
          );
        })}
      </div>

      {/* Category Type Filters */}
      <div id="schedule-filters-bar" className="flex flex-wrap items-center justify-center gap-2 border-b border-neutral-100 pb-6 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-neutral-400 font-mono flex items-center mr-2">
          <Filter className="h-3.5 w-3.5 mr-1" /> FILTER EVENTS:
        </span>
        {[
          { key: 'all', label: 'All Sessions' },
          { key: 'technical', label: 'Scientific Tracks' },
          { key: 'industry', label: 'Trade & Policy' },
          { key: 'workshop', label: 'Practice & Tours' },
          { key: 'general', label: 'General / Plenary' }
        ].map(filter => (
          <button
            key={filter.key}
            onClick={() => setFilterType(filter.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
              filterType === filter.key
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white border-neutral-200 text-neutral-600 hover:text-emerald-700 hover:border-emerald-100'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Vertical Timeline Stack */}
      <div id="schedule-timeline-flow" className="relative border-l-2 border-neutral-100 max-w-4xl mx-auto pl-6 sm:pl-8 space-y-8 py-4">
        
        {filteredEvents.length === 0 ? (
          <div className="text-center py-10 bg-neutral-50/50 rounded-2xl border border-neutral-100">
            <Coffee className="h-8 w-8 text-neutral-400 mx-auto mb-2" />
            <p className="text-neutral-550 text-xs sm:text-sm font-medium">No sessions match this filter for the selected day.</p>
            <button onClick={() => setFilterType('all')} className="text-xs font-bold text-emerald-700 mt-2 hover:underline">Show All Sessions</button>
          </div>
        ) : (
          filteredEvents.map((event, index) => {
            const badge = getEventBadgeStyles(event.type);
            return (
              <div 
                key={index} 
                id={`timeline-item-${index}`}
                className="group relative"
              >
                
                {/* Timeline Ball indicator */}
                <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 bg-white border-2 border-emerald-600 h-4.5 w-4.5 rounded-full flex items-center justify-center transition-all group-hover:bg-emerald-600 shadow-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 group-hover:bg-white transition-all" />
                </div>

                <div className="bg-white border border-neutral-100 hover:border-emerald-100 hover:shadow-md hover:shadow-emerald-500/5 transition-all p-5 rounded-2xl space-y-3 text-left">
                  
                  {/* Time + Badge Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 text-neutral-800">
                      <Clock className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span className="text-xs sm:text-sm font-mono font-bold">{event.time}</span>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.bg}`}>
                      {badge.text}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h4 className="font-bold text-neutral-900 text-sm sm:text-base leading-snug font-sans tracking-tight">
                      {event.title}
                    </h4>
                    {event.description && (
                      <p className="text-neutral-550 text-xs sm:text-sm leading-relaxed font-light">
                        {event.description}
                      </p>
                    )}
                  </div>

                  {/* Panel Speakers (if any) */}
                  {event.speakers && event.speakers.length > 0 && (
                    <div className="bg-neutral-50 border border-neutral-100 p-3.5 rounded-xl space-y-2 max-w-2xl mt-2 text-xs">
                      <p className="font-bold text-neutral-800 flex items-center">
                        <Users className="h-3.5 w-3.5 text-emerald-600 mr-1.5" /> Presenters / Panelists:
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-5 list-disc text-neutral-600 font-medium">
                        {event.speakers.map((speaker, sIdx) => (
                          <div key={sIdx} className="flex items-start space-x-1.5">
                            <span className="text-amber-500 font-bold shrink-0">•</span>
                            <span>{speaker}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
