/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CONFERENCE_INFO } from '../data';
import { MapPin, Plane, Train, Car, Home, CloudSun, PhoneCall, HelpCircle, Compass } from 'lucide-react';

export default function VenueTravelView() {
  const [weatherInquiryActive, setWeatherInquiryActive] = useState(false);

  return (
    <div id="venue-travel-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Location & Access</span>
        <h2 id="venue-title" className="text-2xl sm:text-3.5xl font-extrabold text-neutral-900 tracking-tight leading-snug">
          Venue Info & Travel Routes
        </h2>
        <p className="text-neutral-550 text-sm leading-relaxed">
          Navigate smoothly to the Bamboo Research and Training Centre (BRTC) campus in Chichpalli, Chandrapur, Maharashtra.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Detail Coordinates & travel vectors */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          {/* Plane Flight details */}
          <div className="bg-white border border-neutral-150 p-5 rounded-2xl flex items-start space-x-4">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-750 border border-emerald-100 rounded-xl flex items-center justify-center shrink-0">
              <Plane className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-bold text-neutral-900 text-sm sm:text-base">Travel by Flights (Via Nagpur)</h4>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                The closest national and international airport is <strong>Babasaheb Ambedkar Sonegaon International Airport (NAG)</strong> in Nagpur, located approximately 150 km from Chichpalli. Pre-paid airport taxi cabs or luxury buses are easily available from Nagpur to Chandrapur/Mul (approximately 3 hours drive).
              </p>
            </div>
          </div>

          {/* Train Railway details */}
          <div className="bg-white border border-neutral-150 p-5 rounded-2xl flex items-start space-x-4">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-750 border border-emerald-105 rounded-xl flex items-center justify-center shrink-0">
              <Train className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-bold text-neutral-900 text-sm sm:text-base">Travel by Trains (Nearest: Chandrapur)</h4>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                The closest railway hub is <strong>Chandrapur Railway Station (CD)</strong> (30 km away) or <strong>Balharshah Junction (BPQ)</strong> (35 km away) which lies on the primary Delhi-Nagpur-Chennai express trunk route. Local transportation networks (such as auto-rickshaws, forest cabs) connect both junctions directly to Chichpalli.
              </p>
            </div>
          </div>

          {/* Road details */}
          <div className="bg-white border border-neutral-150 p-5 rounded-2xl flex items-start space-x-4">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-750 border border-emerald-100 rounded-xl flex items-center justify-center shrink-0">
              <Car className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-bold text-neutral-900 text-sm sm:text-base">Travel by Road / Intercity Bus</h4>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                Chichpalli is situated on State Highway 9 (Mul Road), halfway between Chandrapur and Mul cities. It is directly accessible via state buses or private cabs from Nagpur, Wardha, and Gadchiroli.
              </p>
            </div>
          </div>

          {/* Accommodation recommendations */}
          <div className="bg-emerald-500/5 border border-emerald-500/10 p-5 rounded-2xl flex items-start space-x-4">
            <div className="h-10 w-10 bg-emerald-100 text-emerald-805 rounded-xl flex items-center justify-center shrink-0">
              <Home className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-bold text-emerald-900 text-sm sm:text-base">Accommodation Arrangements</h4>
              <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed">
                Delegates can opt for **on-campus hostel dorms** (bookable via the Registration tab at ₹500/night). For executive partners, comfortable mid-scale hotels and forest rest houses are located inside Chandrapur city (approx. 20 minutes drive). Shuttle cabs will run daily between Chandrapur central and BRTC campus.
              </p>
            </div>
          </div>

        </div>

        {/* Right Side: Simulated map block & weather widget */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          
          {/* Simulated stylized map visual */}
          <div className="bg-neutral-950 text-white p-6 rounded-3xl border border-neutral-850 shadow-xl space-y-4 text-left flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[9px] uppercase font-bold tracking-widest text-amber-400 font-mono">Location Blueprint</span>
              <h4 className="text-sm sm:text-base font-extrabold font-sans flex items-center">
                <MapPin className="h-4.5 w-4.5 text-emerald-500 mr-2 shrink-0" />
                <span>BRTC Chichpalli Territory Map</span>
              </h4>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Mul Road, Chichpalli, Chandrapur District, Maharashtra – 442401
              </p>
            </div>

            {/* Stylized vector map simulation box */}
            <div className="h-40 bg-neutral-900 rounded-2xl border border-dashed border-neutral-800 p-4 flex flex-col justify-between items-center text-center my-2 relative overflow-hidden group">
              <div className="absolute inset-0 bg-radial-gradient-to-tr from-emerald-950/20 to-teal-900/10 opacity-30" />
              <div className="z-10 mt-auto">
                <Compass className="h-8 w-8 text-emerald-500 mx-auto animate-spin-slow mb-1" />
                <p className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">Mul Highway-9 Junction</p>
                <p className="text-neutral-500 text-[10px] italic">Adjacent to forest conservation nursery reserve</p>
              </div>
              <span className="absolute bottom-2 right-2 bg-emerald-600 text-white text-[9px] font-mono p-1 rounded-sm">
                GPS: {CONFERENCE_INFO.gpsCoords}
              </span>
            </div>

            <div className="border-t border-neutral-850 pt-3 text-xs flex justify-between items-center">
              <span className="text-neutral-500">Query Helpdesk:</span>
              <span className="font-bold text-amber-300">{CONFERENCE_INFO.phone}</span>
            </div>
          </div>

          {/* Interactive weather forecast assistant */}
          <div className="bg-neutral-50 border border-neutral-150 p-6 rounded-3xl text-left space-y-3.5">
            <h4 className="font-bold text-neutral-900 text-sm flex items-center">
              <CloudSun className="text-emerald-700 h-5 w-5 mr-1.5" />
              <span>September Weather Assistant</span>
            </h4>
            
            <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
              Monsoons are typically ending in mid-September in central Maharashtra. Expect beautiful green landscapes, comfortable breezes with high-humidity, and daytime temperatures around 28°C to 31°C.
            </p>

            <button
              onClick={() => setWeatherInquiryActive(!weatherInquiryActive)}
              className="rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1.5 cursor-pointer"
            >
              {weatherInquiryActive ? 'Hide packing recommendations' : 'Show packing recommendations'}
            </button>

            {weatherInquiryActive && (
              <div className="bg-white border border-neutral-100 p-3.5 rounded-xl font-mono text-xs text-neutral-600 space-y-1 shadow-xs animate-fade-in">
                <p className="font-bold text-neutral-800">• Umbrella/rain protector (occasional rain show)</p>
                <p className="font-bold text-neutral-800">• Clean cotton linens (for outdoors plantation walk)</p>
                <p className="font-bold text-neutral-800">• Comfortable closed-toe boots (for workshop operations)</p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
