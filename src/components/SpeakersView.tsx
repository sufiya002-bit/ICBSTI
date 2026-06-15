/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SPEAKERS } from '../data';
import { Award, Compass, Heart, TreePine } from 'lucide-react';

export default function SpeakersView() {
  const [activeRoleFilter, setActiveRoleFilter] = useState<string>('all');

  const filteredSpeakers = SPEAKERS.filter((speaker) => {
    if (activeRoleFilter === 'all') return true;
    if (activeRoleFilter === 'keynote' && speaker.role === 'Keynote Speaker') return true;
    if (activeRoleFilter === 'advisory' && speaker.role === 'Advisory Board') return true;
    if (activeRoleFilter === 'organizing' && speaker.role === 'Organizing Committee') return true;
    return false;
  });

  return (
    <div id="speakers-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Expert Directory</span>
        <h2 id="speakers-title" className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-snug">
          Academic Chairs & Advisory Board
        </h2>
        <p className="text-neutral-550 text-sm leading-relaxed">
          Meet the global bamboo experts, regional administrative forest officers, and material science scholars driving the scientific program.
        </p>
      </div>

      {/* Role Filters */}
      <div id="speakers-filters-bar" className="flex flex-wrap justify-center gap-2 border-b border-neutral-100 pb-6 max-w-3xl mx-auto">
        {[
          { key: 'all', label: 'All Dignitaries' },
          { key: 'keynote', label: 'Keynotes & Speakers' },
          { key: 'advisory', label: 'Research Advisory Board' },
          { key: 'organizing', label: 'Organizing Stewards' }
        ].map(filter => (
          <button
            key={filter.key}
            onClick={() => setActiveRoleFilter(filter.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
              activeRoleFilter === filter.key
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white border-neutral-200 text-neutral-650 hover:text-emerald-700 hover:border-emerald-100'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grid of Speakers */}
      <div id="speakers-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredSpeakers.map((speaker) => (
          <div 
            key={speaker.id} 
            id={`speaker-card-${speaker.id}`}
            className="bg-white border border-neutral-150 rounded-2xl overflow-hidden hover:shadow-md transition text-left flex flex-col justify-between"
          >
            {/* Visual Portrait and Avatar */}
            <div className="relative h-64 bg-neutral-100 overflow-hidden flex items-center justify-center">
              <img 
                src={speaker.avatarUrl} 
                alt={speaker.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-15 group-hover:grayscale-0 transition duration-300"
              />
              {/* Floating role badge */}
              <span className="absolute bottom-3 left-3 bg-neutral-900/80 backdrop-blur-md text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                {speaker.role}
              </span>
            </div>

            {/* Content Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <h4 className="font-extrabold text-neutral-900 text-base sm:text-lg leading-snug font-sans truncate">{speaker.name}</h4>
                <p className="text-emerald-800 text-xs font-semibold">{speaker.designation}</p>
                <p className="text-neutral-500 text-xs font-light">{speaker.organization}</p>
              </div>

              {/* Decorative accent footer */}
              <div className="border-t border-neutral-100/65 pt-3.5 flex items-center justify-between text-[11px] text-neutral-450">
                <span className="flex items-center">
                  <TreePine className="h-3.5 w-3.5 text-emerald-600 mr-1 shrink-0" />
                  <span>Verified Speaker</span>
                </span>
                
                <span className="bg-emerald-50 text-emerald-800 font-mono scale-95 p-1 rounded font-bold">
                  ICBSTI
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
