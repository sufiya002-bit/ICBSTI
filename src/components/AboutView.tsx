/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageTab } from '../types';
import { BRTC_HIGHLIGHTS, WHO_SHOULD_ATTEND } from '../data';
import { Building2, Landmark, ShieldCheck, HelpCircle, HardHat, Award, Library, Compass } from 'lucide-react';

interface AboutViewProps {
  initialSubTab?: 'conference' | 'brtc';
}

export default function AboutView({ initialSubTab = 'conference' }: AboutViewProps) {
  const [subTab, setSubTab] = useState<'conference' | 'brtc'>(initialSubTab);

  return (
    <div id="about-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-200/50 pb-6">
        <div className="text-left">
          <h2 id="about-p-title" className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-neutral-900 leading-snug">
            About Conference & Host Institution
          </h2>
          <p className="text-neutral-500 text-xs sm:text-sm mt-1">
            Discover the scientific objective and look inside Chandrapur's premier high-tech forestry hub.
          </p>
        </div>

        {/* Sub Navigation Tabs */}
        <div className="flex space-x-1 mt-4 md:mt-0 bg-neutral-100 p-1 rounded-xl border border-neutral-200/50">
          <button
            id="subtab-btn-conf"
            onClick={() => setSubTab('conference')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              subTab === 'conference'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            The Conference
          </button>
          <button
            id="subtab-btn-brtc"
            onClick={() => setSubTab('brtc')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              subTab === 'brtc'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            BRTC Chichpalli
          </button>
        </div>
      </div>

      {subTab === 'conference' ? (
        <div id="about-conference-pane" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-900">National and Global Circular Economy Hub</h3>
            
            <p className="text-neutral-650 text-sm sm:text-base leading-relaxed">
              India possesses one of the world's largest bamboo resources with more than <strong>148 species</strong> and approximately <strong>15.69 million hectares</strong> under bamboo. Traditional structures are shifting fast as bamboo emerges as a vital, strategic resource for climate resilience, sustainable livelihood development, green architectural materials, bioenergy systems, and circular bioeconomy targets.
            </p>

            <blockquote className="border-l-4 border-emerald-500 bg-emerald-50/50 p-4 rounded-r-xl text-xs sm:text-sm text-emerald-900 leading-relaxed font-medium">
              “ICBSTI-2026 aims to create a highly collaborative global platform bringing together academic scholars, forestry researchers, heavy industries, local self-help groups, green startups, and global organizations to promote sustainable science and processing innovations.”
            </blockquote>

            <p className="text-neutral-650 text-sm sm:text-base leading-relaxed">
              The conference aligns exactly with <strong>World Bamboo Day (18 September 2026)</strong>. Beyond active technical sessions, the schedule establishes BRTC as a highly professional, recurring national and international knowledge center, creating permanent industry linkages and training frameworks.
            </p>

            {/* Who should attend bento list */}
            <div className="pt-4">
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-800 mb-4 flex items-center space-x-2">
                <Compass className="h-4 w-4" />
                <span>Who Should Attend?</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {WHO_SHOULD_ATTEND.map((attendee, index) => (
                  <div key={index} className="flex items-center space-x-2.5 p-3 rounded-lg bg-neutral-50/70 border border-neutral-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                    <span className="text-neutral-700 font-medium">{attendee}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats Sidebar */}
          <div className="lg:col-span-4 bg-emerald-950 text-white rounded-2xl p-6 space-y-6 shadow-xl border border-emerald-900">
            <h4 className="text-xs uppercase font-extrabold text-amber-400 tracking-widest">Organizing Sponsors</h4>
            
            <div className="space-y-4 text-xs font-sans">
              <div className="border-b border-emerald-900/60 pb-3">
                <p className="font-bold text-white text-sm">Maharashtra Forest Department</p>
                <p className="text-emerald-300">Government of Maharashtra</p>
              </div>
              <div className="border-b border-emerald-900/60 pb-3">
                <p className="font-bold text-white text-sm">BRTC, Chichpalli</p>
                <p className="text-emerald-300">Bamboo Research and Training</p>
              </div>
              <div>
                <p className="font-bold text-white text-sm">International Cooperation</p>
                <p className="text-emerald-300">Representatives from World Bamboo Org (WBO) & INBAR advisors</p>
              </div>
            </div>

            <div className="border-t border-emerald-900 pt-4 flex flex-col justify-between h-24">
              <span className="text-[10px] text-emerald-400 block font-mono">LOCATION GPS</span>
              <p className="text-base font-bold text-amber-300">Mul Road, Chichpalli, Chandrapur Maharashtra</p>
            </div>
          </div>

        </div>
      ) : (
        <div id="about-brtc-pane" className="space-y-10 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 flex items-center space-x-2">
                <Building2 className="text-emerald-700" />
                <span>Bamboo Research and Training Centre (BRTC)</span>
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                BRTC Chichpalli is a premier state-of-the-art educational and research institution operated directly under the <strong>Maharashtra Forest Department, Government of Maharashtra</strong>. It was designed from the ground up to empower forest-dependent tribal populations, local artisans, and young engineering students with highly practical skills in advanced bamboo processing and scientific conservation.
              </p>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                By implementing rigorous technical programs and providing small self-help groups with free industrial-grade cutting machinery and high-speed processing, BRTC acts as an absolute pioneer of sustainable engineering and regional livelihood security.
              </p>
            </div>

            {/* Accent Highlight Banner on Right */}
            <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-amber-100/40 border border-amber-200/50 p-6 rounded-2xl space-y-4">
              <div className="h-10 w-10 bg-amber-550/10 text-amber-900 rounded-xl flex items-center justify-center font-bold">
                🎓
              </div>
              <h4 className="font-bold text-amber-900 text-sm sm:text-base">AICTE Approved Diploma</h4>
              <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed">
                Running since 2017, the <strong>3-Year Diploma in Bamboo Technology</strong> is recognized by AICTE, providing a robust engineering framework covering forest silviculture up to polymer bamboo laminations.
              </p>
            </div>
          </div>

          {/* Highlights Grid Details */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-800 mb-6 font-mono">
              Campus Facilities & Highlights
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BRTC_HIGHLIGHTS.map((hl, index) => (
                <div 
                  key={index} 
                  className={`p-5 rounded-2xl border text-left flex flex-col justify-between ${
                    hl.isPromo 
                    ? 'bg-emerald-500/5 border-emerald-500/20 shadow-sm' 
                    : 'bg-white border-neutral-100 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-neutral-400 font-mono">HL-0{index + 1}</span>
                    <span className="text-emerald-700 text-sm">🌳</span>
                  </div>
                  <p className={`text-xs sm:text-sm font-semibold tracking-tight ${hl.isPromo ? 'text-emerald-900' : 'text-neutral-800'}`}>
                    {hl.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
