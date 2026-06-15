/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SPONSOR_TIERS } from '../data';
import { HandHelping, Store, Building2, ShieldAlert, BadgeCheck, Send, CheckCircle2, MapPin } from 'lucide-react';

export default function SponsorshipView() {
  const [activeSubTab, setActiveSubTab] = useState<'sponsorship' | 'exhibition'>('sponsorship');

  // Exhibition States
  const [selectedStallId, setSelectedStallId] = useState<number | null>(null);
  const [boothReservedList, setBoothReservedList] = useState<number[]>([1, 4, 7, 10, 11]);

  // Form States
  const [orgName, setOrgName] = useState('');
  const [repName, setRepName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPack, setSelectedPack] = useState('co-sponsor');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Exhibition Stalls array
  const stalls = Array.from({ length: 14 }, (_, idx) => {
    const number = idx + 1;
    const isReserved = boothReservedList.includes(number);
    const cost = number <= 4 ? 35000 : 25000; // Premium front stalls
    return { number, isReserved, cost };
  });

  const handleApplySponsorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName || !repName || !email) {
      alert('Please fill in organizational details before submitting.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleSelectStall = (stallNum: number, isReserved: boolean) => {
    if (isReserved) {
      alert(`Stall #${stallNum} is already allocated to an active Industry Sponsor. Please select an available green stall.`);
      return;
    }
    setSelectedStallId(stallNum);
    setSelectedPack('exhibitor');
  };

  return (
    <div id="sponsorship-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-200/50 pb-6 text-left">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Industry Engagement</span>
          <h2 id="sponsorship-p-title" className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-snug">
            Sponsorship & Exhibition Stalls
          </h2>
          <p className="text-neutral-550 text-xs sm:text-sm">
            Leverage brand coordinates inside one of Maharashtra forest sector’s biggest product innovation gatherings.
          </p>
        </div>

        {/* Floating Subtabs */}
        <div className="flex space-x-1 mt-4 md:mt-0 bg-neutral-100 p-1 rounded-xl border border-neutral-200/50 shrink-0">
          <button
            id="spons-subtab-btn"
            onClick={() => {
              setActiveSubTab('sponsorship');
              setIsSuccess(false);
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1 ${
              activeSubTab === 'sponsorship'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <HandHelping className="h-3.5 w-3.5" />
            <span>Sponsorship Tiers</span>
          </button>
          <button
            id="exhib-subtab-btn"
            onClick={() => {
              setActiveSubTab('exhibition');
              setIsSuccess(false);
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1 ${
              activeSubTab === 'exhibition'
                ? 'bg-white text-emerald-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Store className="h-3.5 w-3.5 animate-pulse" />
            <span>Exhibition Dome Floorplan</span>
          </button>
        </div>
      </div>

      {isSuccess ? (
        <div className="max-w-xl mx-auto text-center bg-white border border-emerald-100 p-8 rounded-3xl shadow-lg space-y-4 animate-scale-in">
          <div className="h-14 w-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-900">Application Stored!</h3>
          <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
            Thank you for applying. Smt. Ashvini Deshpande (Joint Director BRTC Skill Development) or the respective forest circle officer will connect with your representatives inside 24 working hours to draft structural MoUs.
          </p>
          <button 
            onClick={() => {
              setIsSuccess(false);
              setOrgName('');
              setRepName('');
              setEmail('');
              setPhone('');
              setSelectedStallId(null);
            }}
            className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2 mt-4"
          >
            Return to Directory
          </button>
        </div>
      ) : activeSubTab === 'sponsorship' ? (
        <div id="sponsor-deck-flow" className="space-y-12">
          
          {/* Tiers Grid cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPONSOR_TIERS.map((tier) => {
              let headerBg = 'bg-slate-900 text-white';
              let badgeBg = 'bg-slate-800 text-slate-250';
              if (tier.id === 'title') {
                headerBg = 'bg-emerald-950 border border-emerald-900 text-white';
                badgeBg = 'bg-amber-500 text-neutral-950 font-bold';
              } else if (tier.id === 'co-sponsor') {
                headerBg = 'bg-teal-900 text-white';
                badgeBg = 'bg-teal-100 text-teal-800 font-bold';
              } else if (tier.id === 'industry-partner') {
                headerBg = 'bg-amber-950 text-white';
                badgeBg = 'bg-amber-100 text-amber-900 font-bold';
              }
              
              return (
                <div 
                  key={tier.id}
                  className="bg-white border border-neutral-150 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition text-left"
                >
                  <div className={`p-5 space-y-2 ${headerBg}`}>
                    <span className={`text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full ${badgeBg}`}>
                      {tier.feeRange}
                    </span>
                    <h4 className="font-extrabold text-lg leading-snug mt-2">{tier.name}</h4>
                  </div>
                  
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <ul className="space-y-2.5 text-xs text-neutral-600 py-2">
                      {tier.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start space-x-2">
                          <BadgeCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => {
                        setSelectedPack(tier.id);
                        document.getElementById('sponsorship-sec-forms')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full rounded-xl border border-neutral-200 mt-6 bg-neutral-50/50 hover:bg-emerald-50 hover:border-emerald-250 text-emerald-800 py-2 font-bold text-xs transition cursor-pointer text-center"
                    >
                      Book {tier.name} Package
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div id="sponsorship-sec-forms" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Why Sponsor text details */}
            <div className="lg:col-span-4 text-left space-y-4">
              <h4 className="font-extrabold text-neutral-900 text-lg">Why Sponsor ICBSTI-2026?</h4>
              <p className="text-neutral-600 text-sm leading-relaxed">
                ICBSTI-2026 aligns key academia with commercial state machinery in Maharashtra. By sponsoring:
              </p>
              <ul className="space-y-3 text-xs sm:text-sm text-neutral-600">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-700 font-bold mt-0.5">•</span>
                  <span>Direct physical exposure to 210+ research leaders and forest administrators.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-700 font-bold mt-0.5">•</span>
                  <span>Access to B2B matching rooms showcasing high-yield raw materials.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-700 font-bold mt-0.5">•</span>
                  <span>Help state systems construct a resilient rural livelihood web.</span>
                </li>
              </ul>
            </div>

            {/* Application request form */}
            <div className="lg:col-span-8 bg-neutral-50/50 border border-neutral-200/50 p-6 sm:p-8 rounded-3xl text-left">
              <h4 className="font-extrabold text-neutral-900 text-lg border-b border-neutral-100 pb-3">Sponsor Reservation Request Form</h4>
              
              <form onSubmit={handleApplySponsorSubmit} className="space-y-4 pt-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block font-bold text-neutral-700">Organization / Corporate Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Green Bamboo Composites Inc."
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-800 outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-neutral-700">Representative Representative Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Smt. Megha Patel"
                      value={repName}
                      onChange={(e) => setRepName(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-800 outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-neutral-700">Corporate Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="megha@greencomposites.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-800 outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-neutral-700">Mobile Contact Number</label>
                    <input
                      type="tel"
                      placeholder="+91-9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-800 outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="block font-bold text-neutral-700">Intended Package Level *</label>
                    <select
                      value={selectedPack}
                      onChange={(e) => setSelectedPack(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-855 outline-none focus:border-emerald-600"
                    >
                      <option value="title">Title Sponsor (₹3,00,000 – ₹5,00,000)</option>
                      <option value="co-sponsor">Co-Sponsor (₹1,00,000)</option>
                      <option value="industry-partner">Industry Partner (₹50,000)</option>
                      <option value="exhibitor">Exhibition Stall Holder (₹25,000)</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-neutral-200/50 pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white px-6 py-2.5 transition shrink-0 cursor-pointer disabled:opacity-50 inline-flex items-center space-x-1.5"
                  >
                    <span>Send Engagement Intimidation</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      ) : (
        /* Exhibition Stalls Floorplan display */
        <div id="exhibition-deck-flow" className="space-y-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Exhibition Stall highlights and stats panel */}
            <div className="lg:col-span-4 text-left space-y-5">
              <h4 className="font-extrabold text-neutral-900 text-lg">Product Display Exhibition Stalls</h4>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                The conference features a multi-canopy outdoor bamboo exhibition dome adjacent to the treatment plant. Local self-help groups, automated carbon startups, and processing tool makers will exhibit.
              </p>

              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4.5 space-y-3.5 text-xs">
                <p className="font-bold text-emerald-900">Exhibitor Benefits:</p>
                <ul className="space-y-1.5 list-disc pl-5 text-neutral-600">
                  <li>Standard 3m x 3m (9 sqm) carpeted pre-fab booth box</li>
                  <li>Power outlets (5A, 15A), corporate name fascia lettering board</li>
                  <li>1 complimentary delegate kit and lunch passes for both days</li>
                  <li>Company directory listing inside conference souvenir book</li>
                </ul>
              </div>

              {/* Floorplan indicators legend */}
              <div className="space-y-2 border-t border-neutral-200/40 pt-4 text-xs">
                <p className="font-bold text-neutral-800">Layout Dome Legend:</p>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-1.5">
                    <span className="h-3.5 w-3.5 bg-neutral-100 rounded-md border border-neutral-250 block" />
                    <span>Allocated / Reserved</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="h-3.5 w-3.5 bg-emerald-500 rounded-md border border-emerald-600 block" />
                    <span>Available (₹25,000)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated interactive Dome Floorplan matrix */}
            <div className="lg:col-span-8 bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3 text-left">
                <div>
                  <h4 className="font-extrabold text-base sm:text-lg flex items-center">
                    <Store className="text-emerald-400 h-5 w-5 mr-1.5" />
                    <span>Exhibition Dome Map Reservation Simulator</span>
                  </h4>
                  <p className="text-neutral-400 text-xs mt-0.5">Click any green square button to select a physical booth location.</p>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] uppercase tracking-wider font-mono font-bold border border-emerald-500/10 p-1 rounded-md shrink-0">
                  WBO Certified Layout
                </span>
              </div>

              {/* Graphic Dome row layout Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-3 text-center">
                {stalls.map((stall) => {
                  const isChosen = stall.number === selectedStallId;
                  const btnColor = stall.isReserved
                    ? 'bg-neutral-800 text-neutral-600 border-neutral-700 cursor-not-allowed'
                    : isChosen
                    ? 'bg-amber-500 text-neutral-950 border-amber-600 ring-2 ring-amber-400/50'
                    : 'bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600 hover:ring-2 hover:ring-emerald-500/30';
                  
                  return (
                    <button
                      key={stall.number}
                      onClick={() => handleSelectStall(stall.number, stall.isReserved)}
                      className={`h-16 rounded-xl border flex flex-col justify-center items-center cursor-pointer transition ${btnColor}`}
                      title={stall.isReserved ? `Stall #${stall.number} (Reserved)` : `Stall #${stall.number} (Available)`}
                    >
                      <span className="text-xs uppercase font-mono tracking-widest leading-none font-bold">Stall</span>
                      <span className="text-lg font-black mt-1 leading-none">{stall.number}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic feedback panel selection bar */}
              {selectedStallId && (
                <div className="bg-neutral-800 border border-neutral-700 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between text-left gap-3 animate-fade-in text-xs sm:text-sm">
                  <div>
                    <p className="font-bold text-amber-300">Stall #{selectedStallId} Selected</p>
                    <p className="text-neutral-300 text-xs">Standard 9 sqm Booth Package • Rate: ₹25,000</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedPack('exhibitor');
                      setActiveSubTab('sponsorship');
                      setTimeout(() => {
                        document.getElementById('sponsorship-sec-forms')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="rounded-lg bg-amber-500 hover:bg-amber-600 text-neutral-950 font-bold px-4 py-2 flex items-center space-x-1 w-full sm:w-auto text-xs"
                  >
                    <span>Reserve Selected Stall</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
