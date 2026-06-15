/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageTab } from '../types';
import { CONFERENCE_INFO, DEADLINES, OBJECTIVES, EXPECTED_OUTCOMES } from '../data';
import { Calendar, MapPin, Users, Award, Download, Clock, ChevronRight, FileText, Bookmark, HandHelping, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onNavigate: (tab: PageTab) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Real-time Countdown Timer until Conference (Sept 17, 2026 09:00 AM IST)
  useEffect(() => {
    const target = new Date('2026-09-17T09:00:00+05:30').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadBrochure = () => {
    setDownloading(true);
    setDownloadSuccess(false);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      
      // Simulate real file saving
      const content = `Official Brochure - ${CONFERENCE_INFO.fullTitle}\n\nThis is a brochure draft for ICBSTI-2026.\nDate: 17-18 September 2026\nVenue: BRTC Chichpalli Maharashtra\nOrganized by: Bamboo Research and Training Centre (BRTC)\nContact: ${CONFERENCE_INFO.email}\nPhone: ${CONFERENCE_INFO.phone}\nWebsite: ${CONFERENCE_INFO.website}\n\nPlease visit the portal to register: https://${CONFERENCE_INFO.website}`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ICBSTI-2026-Brochure.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 1500);
  };

  return (
    <div id="home-view-container" className="space-y-16 pb-16 font-sans">
      
      {/* 1. HERO BANNER WITH NATURE ACCENT */}
      <section 
        id="hero-section"
        className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-900 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 px-6 py-16 sm:px-12 sm:py-24 shadow-2xl mt-6 border border-emerald-800/30"
      >
        {/* Absolute Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Organic Texture Overlay */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10">
          <svg viewBox="0 0 100 100" fill="white" className="h-full w-full">
            <rect x="10" y="0" width="4" height="100" />
            <rect x="30" y="0" width="6" height="100" />
            <rect x="55" y="0" width="3" height="100" />
            <rect x="80" y="0" width="5" height="100" />
          </svg>
        </div>
        
        {/* Organizing Banner Info */}
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 rounded-full bg-emerald-100 text-emerald-800 px-4 py-1.5 border border-emerald-200 text-xs sm:text-sm font-bold">
            <span>Organized by <strong>BRTC Chichpalli</strong> & Maharashtra Forest Department</span>
          </div>

          <h1 id="hero-title" className="text-3xl sm:text-5xl lg:text-6xl font-serif font-light tracking-tight leading-tight">
            International Conference on Bamboo:<br/>Science, Technology and Innovation for <span className="text-emerald-300 font-semibold italic block sm:inline">Sustainable Development</span>
          </h1>

          <p id="hero-tagline" className="text-base sm:text-xl text-emerald-100 max-w-2xl font-light leading-relaxed">
            Connecting bamboo science, industry, and grassroot innovation for a sustainable green circular bioeconomy. Coincident with **World Bamboo Day 2026**.
          </p>

          <div id="hero-details-row" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 text-emerald-200 text-xs sm:text-sm">
            <div className="flex items-center space-x-3 bg-emerald-800/20 p-3 rounded-xl border border-emerald-700/20">
              <Calendar className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <p className="font-semibold text-white">Event Date</p>
                <p>17–18 September 2026</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-emerald-800/20 p-3 rounded-xl border border-emerald-700/20">
              <MapPin className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <p className="font-semibold text-white">Venue Campus</p>
                <p>BRTC Chichpalli, Chandrapur</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-emerald-800/20 p-3 rounded-xl border border-emerald-700/20 sm:col-span-2 lg:col-span-1">
              <Users className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <p className="font-semibold text-white">Delegates Expected</p>
                <p>210+ Global Participants</p>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div id="hero-actions" className="flex flex-wrap gap-4 pt-6">
            <button
              id="hero-btn-register"
              onClick={() => onNavigate('registration')}
              className="rounded-full bg-emerald-100 text-emerald-800 font-bold px-8 py-3 cursor-pointer text-sm uppercase tracking-wider transition-all duration-200 shadow-lg hover:bg-white shrink-0"
            >
              Register Now
            </button>
            <button
              id="hero-btn-abstract"
              onClick={() => onNavigate('call-for-papers')}
              className="rounded-full bg-transparent border-2 border-white/40 text-white font-bold px-8 py-3 cursor-pointer text-sm uppercase tracking-wider hover:bg-white/10 transition-all duration-200 shrink-0"
            >
              Submit Abstract
            </button>
            <button
              id="hero-btn-brochure"
              onClick={handleDownloadBrochure}
              disabled={downloading}
              className={`rounded-full px-6 py-3 text-sm font-bold flex items-center space-x-2 transition-all uppercase tracking-wider shrink-0 ${
                downloadSuccess 
                ? 'bg-emerald-500 text-white border-2 border-emerald-500' 
                : 'bg-transparent border-2 border-white/40 text-white hover:bg-white/10'
              }`}
            >
              {downloading ? (
                <>
                  <Clock className="animate-spin h-4 w-4" />
                  <span>Preparing...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <Award className="h-4 w-4" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Brochure</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 2. LIVE COUNTDOWN & STATISTICS OVERVIEW */}
      <section id="countdown-stats" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Countdown Clock Box */}
          <div className="lg:col-span-7 bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-emerald-950 font-sans flex items-center space-x-2">
                <Clock className="text-emerald-700 h-5 w-5" />
                <span>Conference Begins In</span>
              </h3>
              <p className="text-xs text-emerald-800 mt-1">
                T-Minus Countdown to World Bamboo Day (17 September 2026)
              </p>
            </div>

            <div className="grid grid-cols-4 gap-4 my-6 text-center">
              <div className="bg-white p-3 rounded-xl border border-emerald-100/55 shadow-sm">
                <span className="block text-2xl sm:text-4xl font-extrabold text-emerald-800 leading-none">{timeLeft.days}</span>
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1 block">Days</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-emerald-100/55 shadow-sm">
                <span className="block text-2xl sm:text-4xl font-extrabold text-emerald-800 leading-none">{timeLeft.hours}</span>
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1 block">Hours</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-emerald-100/55 shadow-sm">
                <span className="block text-2xl sm:text-4xl font-extrabold text-emerald-800 leading-none">{timeLeft.minutes}</span>
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1 block">Mins</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-emerald-100/55 shadow-sm">
                <span className="block text-2xl sm:text-4xl font-extrabold text-amber-500 leading-none">{timeLeft.seconds}</span>
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wider mt-1 block">Secs</span>
              </div>
            </div>

            <div className="text-xs text-emerald-900 bg-white border border-emerald-100 p-3 rounded-lg flex justify-between items-center">
              <span>🗓️ Schedule Highlight: Day 2 coincidies with World Bamboo Day!</span>
              <button onClick={() => onNavigate('programme')} className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center space-x-1 shrink-0">
                <span>View Program</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Highlights Mini Stats Shelf */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider font-mono">Expert Coverage</span>
              <p className="text-3xl font-extrabold text-neutral-900 mt-2">WBO & INBAR</p>
              <p className="text-xs text-neutral-500 mt-1">Key international bodies participating in technical dialogue.</p>
            </div>

            <div className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-amber-600 tracking-wider font-mono">Innovation Arena</span>
              <p className="text-3xl font-extrabold text-neutral-900 mt-2">6 Themes</p>
              <p className="text-xs text-neutral-500 mt-1">Covering plant biology up to engineered composite modular builds.</p>
            </div>

            <div className="bg-white border border-neutral-100 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
              <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider font-mono">Audience Profile</span>
              <p className="text-3xl font-extrabold text-neutral-900 mt-2">210+ delegates</p>
              <p className="text-xs text-neutral-500 mt-1">Scientists, foresters, students, rural artisans and start-ups.</p>
            </div>

            <div className="bg-emerald-900 rounded-2xl p-4 text-white hover:bg-emerald-950 transition-colors flex flex-col justify-between cursor-pointer group" onClick={() => onNavigate('about-brtc')}>
              <span className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider font-mono">Central Hub</span>
              <p className="text-lg font-bold mt-2 leading-snug">BRTC Chichpalli</p>
              <p className="text-xs text-emerald-100/80 mt-1 flex items-center">
                <span>Visit Campus Hub</span>
                <ChevronRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CONFERENCE OBJECTIVES SECTION */}
      <section id="conference-objectives" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-neutral-950">
            Conference Core Objectives
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            ICBSTI-2026 acts as a key national catalyst, combining academic rigour with commercial execution inside one of India’s most forested territories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 pt-10">
          {OBJECTIVES.map((obj, index) => (
            <div 
              key={obj.id} 
              id={`obj-card-${obj.id}`}
              className="bg-white border border-neutral-100 rounded-2xl p-5 hover:border-emerald-100 hover:shadow-lg hover:shadow-emerald-500/5 transition-all text-left flex flex-col"
            >
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-bold mb-4">
                0{index + 1}
              </div>
              <h4 className="font-bold text-neutral-900 text-sm sm:text-base font-sans mb-2 tracking-tight">
                {obj.title}
              </h4>
              <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed mt-auto">
                {obj.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. KEY DEADLINES PANEL */}
      <section id="important-dates" className="bg-neutral-50 px-4 py-12 border-y border-neutral-200/40">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 space-y-4 text-left">
              <span className="text-[11px] uppercase font-bold text-amber-600 font-mono tracking-widest block">Action Calendar</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Important Dates</h3>
              <p className="text-neutral-550 text-sm leading-relaxed max-w-sm">
                Take note of Early Bird Registration schedules and the abstract publication review criteria to ensure timely inclusion.
              </p>
              <div className="pt-4 flex flex-col gap-2">
                <button 
                  onClick={() => onNavigate('registration')} 
                  className="rounded-xl inline-flex items-center justify-between text-left text-xs bg-emerald-50 border border-emerald-100 text-emerald-800 p-3.5 hover:bg-emerald-100 transition-colors"
                >
                  <div>
                    <p className="font-bold">Early Bird Deadline</p>
                    <p className="text-neutral-500">Save ₹500 on registrations until 31 July</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-emerald-700" />
                </button>
                <button 
                  onClick={() => onNavigate('call-for-papers')} 
                  className="rounded-xl inline-flex items-center justify-between text-left text-xs bg-amber-50 border border-amber-100 text-amber-800 p-3.5 hover:bg-amber-100 transition-colors"
                >
                  <div>
                    <p className="font-bold">Abstract Portal Active</p>
                    <p className="text-neutral-500">Submission deadline: 15 August 2026</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-amber-700" />
                </button>
              </div>
            </div>

            {/* Timetransit Dates Table */}
            <div className="lg:col-span-8 bg-white border border-neutral-100 rounded-2xl shadow-sm overflow-hidden p-4 sm:p-6">
              <div className="space-y-4">
                {DEADLINES.map((item, idx) => (
                  <div 
                    key={idx}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between py-3 px-4 rounded-xl transition-all ${
                      item.isImportant 
                      ? 'bg-amber-500/5 border border-amber-500/10' 
                      : 'border-b border-neutral-100/70 last:border-0'
                    }`}
                  >
                    <div className="flex items-center space-x-3 text-left">
                      <div className={`h-2 w-2 rounded-full ${item.isPassed ? 'bg-neutral-350' : 'bg-emerald-500'}`} />
                      <span className={`text-sm tracking-tight font-medium ${item.isPassed ? 'text-neutral-450 line-through' : 'text-neutral-900 font-semibold'}`}>
                        {item.activity}
                      </span>
                    </div>

                    <div className="flex items-center justify-between sm:justify-start space-x-3 mt-1 sm:mt-0 text-left">
                      <span className={`text-xs sm:text-sm font-mono ${item.isPassed ? 'text-neutral-400' : 'text-emerald-700 font-bold'}`}>
                        {item.date}
                      </span>
                      {item.isPassed ? (
                        <span className="bg-neutral-100 text-neutral-400 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">Passed</span>
                      ) : (
                        item.isImportant && (
                          <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse">Critical</span>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. EXPECTED OUTCOMES SECTION */}
      <section id="expected-outcomes" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="text-left space-y-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">Expected Strategic Outcomes</h3>
            <p className="text-neutral-550 leading-relaxed text-sm sm:text-base">
              Beyond standard technical sessions, ICBSTI-2026 aims to produce lasting structural dividends for the bamboo sector in Maharashtra and across India.
            </p>

            <ul className="space-y-3">
              {EXPECTED_OUTCOMES.map((outcome, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-sm text-neutral-600">
                  <div className="h-5 w-5 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-emerald-955 bg-gradient-to-tr from-emerald-950 to-emerald-900 text-white rounded-2xl p-8 border border-emerald-800 flex flex-col justify-between space-y-8 relative">
            <div className="absolute top-0 right-0 p-4 font-mono text-emerald-800 opacity-20 text-8xl font-bold select-none leading-none">
              BRTC
            </div>
            
            <div className="space-y-4 text-left">
              <span className="text-[10px] uppercase font-bold text-amber-400 tracking-widest font-mono">Academic Excellence</span>
              <h4 className="text-xl font-bold font-sans">BRTC Chichpalli Campus</h4>
              <p className="text-xs text-emerald-100/90 leading-relaxed">
                As a premier training body under the Maharashtra Forest Department, BRTC matches modern processing workshops with specialized 3-year educational degrees in sustainable bamboo science and commerce.
              </p>
            </div>

            <div className="border-t border-emerald-800/60 pt-6 flex justify-between items-center text-left">
              <div>
                <p className="text-2xl font-extrabold text-white">2000+</p>
                <p className="text-[10px] text-emerald-200">Trained Graduates</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-white">30+</p>
                <p className="text-[10px] text-emerald-200">Nursery Species</p>
              </div>
              <button 
                onClick={() => onNavigate('about-brtc')} 
                className="rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-200 hover:text-white p-2.5 transition"
                title="View BRTC"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
