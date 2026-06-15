/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CONFERENCE_INFO } from '../data';
import { Mail, Phone, MapPin, Send, MessageSquareCode, CheckCircle2 } from 'lucide-react';

export default function ContactView() {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('general');
  const [message, setMessage] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail || !message) {
      alert('Please fill out all mandatory contact fields.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      setUserName('');
      setUserEmail('');
      setMessage('');
    }, 1200);
  };

  return (
    <div id="contact-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Conference Secretariat</span>
        <h2 id="contact-title" className="text-2xl sm:text-3.5xl font-extrabold text-neutral-900 tracking-tight leading-snug">
          Reach Our Organizing Secretariat
        </h2>
        <p className="text-neutral-550 text-sm leading-relaxed">
          Need registration invoices, visa letters, or exhibition slot customization guides? Fill out the interactive dispatch line below or call the forestry circle desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Physical address particulars */}
        <div className="lg:col-span-5 bg-emerald-950 text-white p-6 sm:p-8 rounded-3xl border border-emerald-900 shadow-xl flex flex-col justify-between space-y-8 text-left">
          
          <div className="space-y-6">
            <span className="text-[9px] uppercase font-bold text-amber-400 tracking-widest font-mono">Headquarters</span>
            <h3 className="text-xl font-bold">Bamboo Research & Training Centre</h3>
            <p className="text-emerald-100/80 text-xs sm:text-sm leading-relaxed">
              Organized directly under the **Maharashtra Forest Department, Government of Maharashtra**, BRTC oversees forest research conservation, artisan skills training, and industrial laminated bamboo processing programs.
            </p>

            <div className="space-y-4 pt-4 text-xs">
              <div className="flex items-start space-x-3.5">
                <MapPin className="text-amber-400 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold text-neutral-100">Physical Campus Office</p>
                  <p className="text-emerald-200 mt-0.5">{CONFERENCE_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Mail className="text-amber-400 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold text-neutral-100">Electronic Helpdesk Mail</p>
                  <p className="text-emerald-200 mt-0.5">{CONFERENCE_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Phone className="text-amber-400 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold text-neutral-100">Helpline Coordinate</p>
                  <p className="text-emerald-200 mt-0.5">{CONFERENCE_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-emerald-900 pt-4 text-xs font-light text-emerald-300">
            * Standard Indian Office hours: Monday - Saturday 10:00 AM - 05:30 PM (IST)
          </div>

        </div>

        {/* Right Side: Interactive Inquiry Composer */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-neutral-150 p-6 sm:p-8 text-left shadow-xs flex flex-col justify-between">
          
          {submitted ? (
            <div id="contact-success-box" className="p-10 text-center space-y-4 my-auto animate-scale-in">
              <div className="h-14 w-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="font-extrabold text-neutral-900 text-lg sm:text-xl">Enquiry Logged Successfully!</h4>
              <p className="text-neutral-550 text-xs sm:text-sm max-w-sm mx-auto">
                Your message has been assigned a reference ticket and dispatched to the BRTC Secretariat general coordinator desk.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="rounded-lg bg-emerald-700 text-white font-bold text-xs px-4 py-2 mt-4 cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-extrabold text-neutral-904 text-lg">Inquiry Submission Dispatch</h3>
                <p className="text-neutral-550 text-xs sm:text-sm mt-0.5">We reply to technical coordination, sponsorships, and invoice queries.</p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs sm:text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block font-bold text-neutral-750">Your Contact Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Mahindra"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block font-bold text-neutral-750">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="anand@mahindra.com"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="block font-bold text-neutral-750">Department / Query Category *</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                  >
                    <option value="general">Technical Papers & Abstracts</option>
                    <option value="registration">Delegate Registration Payments / GST Invoices</option>
                    <option value="sponsorship">Sponsorship Tiers & Exhibition Stalls Booking</option>
                    <option value="location">Travel, Transit Shuttle Cabs & Hostel stays</option>
                    <option value="other">General Grievance / Other Enquiry</option>
                  </select>
                </div>

                <div className="space-y-1 text-left">
                  <label className="block font-bold text-neutral-750">Your Message Details *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Provide full particulars of your abstract PIN or enterprise request here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-3 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none text-xs sm:text-sm leading-relaxed"
                  />
                </div>

                <div className="border-t border-neutral-100 pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white px-6 py-2.5 transition disabled:opacity-50 inline-flex items-center space-x-1.5 cursor-pointer select-none"
                  >
                    <Send className="h-4 w-4" />
                    <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                  </button>
                </div>

              </form>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
