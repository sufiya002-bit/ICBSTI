/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { REGISTRATION_FEES } from '../data';
import { CreditCard, Check, ShieldCheck, AlertCircle, Printer, Sparkles, Receipt, RefreshCw, Smartphone, QrCode } from 'lucide-react';

interface RegistrationProps {
  initialCategory?: string;
}

export default function RegistrationView({ initialCategory }: RegistrationProps) {
  // Calculator States
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'Regular Rate');
  const [includeAccompanyingSpouse, setIncludeAccompanyingSpouse] = useState(false);
  const [hostelNights, setHostelNights] = useState(0);
  const [isEarlyBird, setIsEarlyBird] = useState(true);

  // Form States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [designation, setDesignation] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  // Submission States
  const [isProcessing, setIsProcessing] = useState(false);
  const [registrationReceipt, setRegistrationReceipt] = useState<any | null>(null);
  const [formError, setFormError] = useState('');

  // Active pricing engine
  const calculateTotal = () => {
    // Find base cost
    let baseRate = 2000;
    
    if (selectedCategory === 'Student / Research Scholar') {
      baseRate = 500;
    } else if (selectedCategory === 'Industry Delegate') {
      baseRate = 3000;
    } else if (selectedCategory === 'International Delegate') {
      baseRate = 5000;
    } else if (selectedCategory === 'Artisans & Farmers' || selectedCategory === 'Invited Speakers & Session Chairs') {
      baseRate = 0;
    } else if (selectedCategory === 'Early Bird (Until 31 July)') {
      baseRate = 1500;
    } else {
      // Default to regular vs early bird toggle
      baseRate = isEarlyBird ? 1500 : 2000;
    }

    if (baseRate === 0) {
      return { base: 0, companion: 0, accommodation: 0, tax: 0, total: 0, isFree: true };
    }

    const companionCost = includeAccompanyingSpouse ? 1000 : 0;
    const accommodationCost = hostelNights * 500;
    const subtotal = baseRate + companionCost + accommodationCost;
    const tax = Math.round(subtotal * 0.18); // 18% standard Indian GST
    const total = subtotal + tax;

    return {
      base: baseRate,
      companion: companionCost,
      accommodation: accommodationCost,
      tax: tax,
      total: total,
      isFree: false
    };
  };

  const costBreakdown = calculateTotal();

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setIsProcessing(true);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !institution.trim()) {
      setFormError('Please fill in all mandatory registrant details.');
      setIsProcessing(false);
      return;
    }

    // Process simulation
    setTimeout(() => {
      const regNumber = 'REG-2026-' + Math.floor(100000 + Math.random() * 90000).toString();
      setRegistrationReceipt({
        regNumber,
        fullName,
        email,
        phone,
        institution,
        designation: designation || 'Participant',
        category: selectedCategory,
        breakdown: costBreakdown,
        paymentMethod: paymentMethod.toUpperCase(),
        registeredAt: new Date().toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })
      });
      setIsProcessing(false);
    }, 1500);
  };

  const handleResetForm = () => {
    setRegistrationReceipt(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setInstitution('');
    setDesignation('');
    setIncludeAccompanyingSpouse(false);
    setHostelNights(0);
    setFormError('');
  };

  return (
    <div id="registration-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Delegate Admission</span>
        <h2 id="reg-title" className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight leading-snug">
          Conference Registration Panel
        </h2>
        <p className="text-neutral-550 text-sm leading-relaxed">
          Unlock standard access to scientific sessions, certificate proceedings, and technical workshops. Select your appropriate credential tier below.
        </p>
      </div>

      {registrationReceipt ? (
        /* Successful Registration Invoice Badge */
        <div id="reg-success-receipt" className="max-w-2xl mx-auto bg-white border border-emerald-100 shadow-xl rounded-3xl overflow-hidden p-6 sm:p-8 animate-scale-in text-left space-y-6">
          
          {/* Badge Header Banner */}
          <div className="flex items-center justify-between border-b border-neutral-100 pb-5">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-750 bg-emerald-50 px-2.5 py-0.5 rounded-full font-mono">Official Admission Ticket</span>
              <h3 className="text-lg sm:text-xl font-black text-neutral-900 leading-none">ICBSTI-2026 Confirmation</h3>
            </div>
            
            <div className="h-10 w-10 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center font-bold">
              ✓
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-neutral-800">
            <div>
              <p className="text-neutral-450 uppercase font-bold text-[10px] tracking-wider">Registration Code</p>
              <p className="font-mono font-black text-emerald-800 text-lg sm:text-xl mt-0.5">{registrationReceipt.regNumber}</p>
            </div>
            <div>
              <p className="text-neutral-450 uppercase font-bold text-[10px] tracking-wider">Delegation Tier</p>
              <p className="font-bold text-neutral-800 text-sm sm:text-base mt-0.5">{registrationReceipt.category}</p>
            </div>
            <div>
              <p className="text-neutral-450 uppercase font-bold text-[10px] tracking-wider">Primary Attendee</p>
              <p className="font-semibold text-neutral-900 mt-0.5">{registrationReceipt.fullName}</p>
              <p className="text-neutral-550 text-xs">{registrationReceipt.designation} • {registrationReceipt.institution}</p>
            </div>
            <div>
              <p className="text-neutral-450 uppercase font-bold text-[10px] tracking-wider">Ticket Logged</p>
              <p className="text-neutral-700 mt-0.5">{registrationReceipt.registeredAt}</p>
              <p className="text-neutral-550 text-xs">Email: {registrationReceipt.email}</p>
            </div>
          </div>

          {/* Breakdown receipt details */}
          <div className="bg-neutral-50 rounded-2xl border border-neutral-200/50 p-5 space-y-3.5 text-xs">
            <h4 className="font-bold text-neutral-800 uppercase text-[10px] tracking-widest border-b border-neutral-200 pb-2">Financial Summary</h4>
            
            {registrationReceipt.breakdown.isFree ? (
              <div className="flex justify-between items-center text-emerald-850 font-bold text-sm bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                <span>Fee Status:</span>
                <span>Category Fully Waived (₹0)</span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-neutral-600">
                  <span>Base Delegate Category Rate ({registrationReceipt.category}):</span>
                  <span>₹{registrationReceipt.breakdown.base.toLocaleString('en-IN')}</span>
                </div>
                {registrationReceipt.breakdown.companion > 0 && (
                  <div className="flex justify-between text-neutral-600">
                    <span>Accompanying Partner Pass:</span>
                    <span>₹{registrationReceipt.breakdown.companion.toLocaleString('en-IN')}</span>
                  </div>
                )}
                {registrationReceipt.breakdown.accommodation > 0 && (
                  <div className="flex justify-between text-neutral-600">
                    <span>Hostel Stay Accommodation ({hostelNights} nights):</span>
                    <span>₹{registrationReceipt.breakdown.accommodation.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-605 border-t border-dotted border-neutral-200 pt-2 font-light">
                  <span>Government IGST / CGST / SGST Tax (18%):</span>
                  <span>₹{registrationReceipt.breakdown.tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-neutral-900 font-extrabold text-sm sm:text-base border-t border-neutral-200 pt-2">
                  <span>Receipt Total Paid ({registrationReceipt.paymentMethod}):</span>
                  <span className="text-emerald-800 font-mono">₹{registrationReceipt.breakdown.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )}
          </div>

          {/* Entry QR Code Scanner & Advisory */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl">
            <div className="p-1 bg-white border border-emerald-100 rounded-lg shrink-0">
              <QrCode className="h-16 w-16 text-emerald-800" />
            </div>
            <div className="text-left text-xs text-emerald-900 leading-relaxed">
              <p className="font-bold flex items-center">
                <Smartphone className="h-4 w-4 mr-1 text-emerald-700" /> Secure QR Gate Admission
              </p>
              <p className="text-neutral-600 font-light mt-1">
                Keep this code on your mobile device. Scan at Chichpalli campus reception lobby desk on 17th Sept 2026 morning to fetch your delegate smart badge and directory kits.
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-center pt-2">
            <button 
              onClick={() => window.print()}
              className="rounded-xl flex items-center space-x-2 border border-neutral-300 font-bold text-neutral-700 bg-white px-5 py-2.5 hover:bg-neutral-50 text-xs cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print Invoice Receipt</span>
            </button>
            <button 
              onClick={handleResetForm}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 font-extrabold text-white px-5 py-2.5 text-xs cursor-pointer"
            >
              Register Another Delegate
            </button>
          </div>
        </div>
      ) : (
        /* Calculator & Live Interactive Form Frame */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Official Fee table & Live Price Calculator widget */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-white rounded-2xl border border-neutral-150 p-5 shadow-xs space-y-4">
              <h3 className="font-bold text-neutral-900 text-sm sm:text-base border-b border-neutral-100 pb-2">Official Delegate Rates</h3>
              
              <div className="space-y-2.5 text-xs">
                {REGISTRATION_FEES.map((fee, fIdx) => (
                  <div key={fIdx} className="flex justify-between items-center py-2 border-b border-neutral-100/60 last:border-0 text-left">
                    <span className="text-neutral-700 font-medium">{fee.category}</span>
                    <span className="font-mono font-bold text-emerald-800">
                      {fee.isWaived ? 'Waived (₹0)' : `₹${fee.feeINR.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live interactive pricing card */}
            <div className="bg-gradient-to-br from-emerald-950 to-teal-950 text-white rounded-2xl p-6 border border-emerald-900 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-emerald-900/60 pb-3">
                <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider font-mono">Registration Estimator</span>
                <span className="text-[10px] text-emerald-300">18% GST incl.</span>
              </div>

              {/* Dynamic Toggle inputs */}
              <div className="space-y-4 text-xs font-sans">
                
                {/* Delegate Category Input selector */}
                <div className="space-y-1">
                  <label className="text-emerald-250 font-bold">Attendee Credentials:</label>
                  <select
                    id="calc-category-select"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-teal-900/40 border border-teal-850 rounded-xl p-2.5 text-white focus:outline-none"
                  >
                    <option value="Early Bird (Until 31 July)" className="text-neutral-900">Early Bird Ticket (₹1,500)</option>
                    <option value="Regular Rate" className="text-neutral-900 font-bold">Regular Rate Ticket (₹2,000)</option>
                    <option value="Industry Delegate" className="text-neutral-900">Industry Delegate (₹3,000)</option>
                    <option value="International Delegate" className="text-neutral-900 font-mono">International Experts (₹5,000)</option>
                    <option value="Student / Research Scholar" className="text-neutral-900">Student Scholar (₹500)</option>
                    <option value="Artisans & Farmers" className="text-neutral-900">Artisan / Farmer (Waived)</option>
                    <option value="Invited Speakers & Session Chairs" className="text-neutral-900">Speaker / VIP Session Chair (Waived)</option>
                  </select>
                </div>

                {/* Companion Toggle */}
                {costBreakdown.base > 0 && (
                  <div className="flex items-center justify-between bg-teal-900/10 p-3 rounded-xl border border-teal-900/20">
                    <div>
                      <p className="font-bold text-emerald-100">Add Accompanying Spouse / Person</p>
                      <p className="text-[10px] text-emerald-300">+ ₹1,000 (Incl. conference lunch & gala)</p>
                    </div>
                    <input
                      id="spouse-toggle-chk"
                      type="checkbox"
                      checked={includeAccompanyingSpouse}
                      onChange={(e) => setIncludeAccompanyingSpouse(e.target.checked)}
                      className="h-4.5 w-4.5 accent-amber-500 rounded cursor-pointer"
                    />
                  </div>
                )}

                {/* Accommodation hostel selection */}
                {costBreakdown.base > 0 && (
                  <div className="space-y-1.5 bg-teal-900/10 p-3 rounded-xl border border-teal-900/20">
                    <div className="flex justify-between">
                      <p className="font-bold text-emerald-100">On-Campus Hostel Booking:</p>
                      <span className="font-mono text-amber-300">₹{hostelNights * 500} total</span>
                    </div>
                    <p className="text-[10px] text-emerald-300">Comfortable dorm-style hostel block at ₹500/night</p>
                    <div className="flex items-center space-x-2 pt-1.5">
                      {[0, 1, 2, 3].map((nights) => (
                        <button
                          key={nights}
                          type="button"
                          onClick={() => setHostelNights(nights)}
                          className={`flex-1 py-1 px-2.5 rounded-lg text-xs font-bold transition border cursor-pointer ${
                            hostelNights === nights
                              ? 'bg-amber-500 text-neutral-950 border-amber-500'
                              : 'bg-transparent text-emerald-100 border-teal-800 hover:border-teal-700'
                          }`}
                        >
                          {nights === 0 ? 'No stay' : `${nights} Nights`}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sub Total Displays */}
                <div className="border-t border-emerald-900/60 pt-4 space-y-2">
                  {costBreakdown.isFree ? (
                    <div className="bg-emerald-905 p-3 rounded-xl border border-emerald-800 text-center font-bold text-emerald-200">
                      Waiver Applied Successfully!
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between text-emerald-350 text-[11px]">
                        <span>Base rate + options:</span>
                        <span>₹{(costBreakdown.base + costBreakdown.companion + costBreakdown.accommodation).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-emerald-350 text-[11px]">
                        <span>Standard 18% tax:</span>
                        <span>₹{costBreakdown.tax.toLocaleString('en-IN')}</span>
                      </div>
                    </>
                  )}

                  <div className="flex justify-between items-center text-white border-t border-dashed border-emerald-900/80 pt-2">
                    <span className="font-bold">Estimated Total:</span>
                    <span className="text-xl sm:text-2xl font-mono font-black text-amber-300">
                      ₹{costBreakdown.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right panel: Registrant Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-150 p-6 sm:p-8 text-left shadow-xs">
            <h3 className="font-extrabold text-neutral-900 text-lg border-b border-neutral-100 pb-3">Registrant Details Intake</h3>
            
            <form id="reg-form" onSubmit={handleRegisterSubmit} className="space-y-5 pt-4">
              
              {formError && (
                <div className="bg-red-500/5 border border-red-500/12 text-red-900 rounded-xl p-4 text-xs sm:text-sm flex items-start space-x-2.5">
                  <AlertCircle className="h-4.5 w-4.5 text-red-600 shrink-0 mt-0.5" />
                  <p className="font-semibold">{formError}</p>
                </div>
              )}

              {/* Personal Row inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="space-y-1">
                  <label className="block font-bold text-neutral-800">Registrant Full Name <span className="text-red-500">*</span></label>
                  <input
                    id="reg-fullname"
                    type="text"
                    required
                    placeholder="e.g. Priyaksh Deshmukh"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-neutral-800">Presenter Designation / Role</label>
                  <input
                    id="reg-designation"
                    type="text"
                    placeholder="e.g. Assistant Professor / PhD Scholar"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-neutral-800">Email Address <span className="text-red-500">*</span></label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    placeholder="priyaksh@forest.res.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-neutral-800">Active Mobile Number <span className="text-red-500">*</span></label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    placeholder="+91-9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="block font-bold text-neutral-800">Affiliation College / Forestry Institution <span className="text-red-500">*</span></label>
                  <input
                    id="reg-affiliation"
                    type="text"
                    required
                    placeholder="e.g. Forest Research Institute (FRI), Dehradun, Uttarakhand"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>

              {/* Secure Payment Simulator choice */}
              {costBreakdown.base > 0 && (
                <div className="space-y-2 pt-2 text-xs sm:text-sm">
                  <label className="block font-bold text-neutral-800">Choose Secure Bank Gateway Simulator:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`rounded-xl p-3 border text-left flex items-center space-x-2.5 cursor-pointer transition ${
                        paymentMethod === 'upi'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-850'
                          : 'border-neutral-200 bg-white text-neutral-600'
                      }`}
                    >
                      < Smartphone className="h-5 w-5 text-emerald-700" />
                      <div>
                        <p className="font-bold leading-none">Instant BHIM/UPI</p>
                        <p className="text-[10px] text-neutral-450 mt-1">GPay, PhonePe, Paytm</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`rounded-xl p-3 border text-left flex items-center space-x-2.5 cursor-pointer transition ${
                        paymentMethod === 'card'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-850'
                          : 'border-neutral-200 bg-white text-neutral-600'
                      }`}
                    >
                      <CreditCard className="h-5 w-5 text-emerald-700" />
                      <div>
                        <p className="font-bold leading-none">Credit / Debit Card</p>
                        <p className="text-[10px] text-neutral-450 mt-1">Visa, MasterCard, Rupay</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('netbanking')}
                      className={`rounded-xl p-3 border text-left flex items-center space-x-2.5 cursor-pointer transition ${
                        paymentMethod === 'netbanking'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-850'
                          : 'border-neutral-200 bg-white text-neutral-600'
                      }`}
                    >
                      <Receipt className="h-5 w-5 text-emerald-700" />
                      <div>
                        <p className="font-bold leading-none">Indian NetBanking</p>
                        <p className="text-[10px] text-neutral-450 mt-1">SBI, HDFC, ICICI, Axis</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Submitting Trigger layout */}
              <div className="border-t border-neutral-100 pt-5 flex justify-between items-center text-xs sm:text-sm">
                <span className="text-neutral-500 font-light flex items-center">
                  🔐 Sandbox secured SSL encryption
                </span>
                
                <button
                  id="reg-submit-btn"
                  type="submit"
                  disabled={isProcessing}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white px-8 py-3 cursor-pointer select-none transition shadow-sm disabled:opacity-50"
                >
                  {isProcessing ? 'Simulating bank portal...' : 'Complete Register Admission'}
                </button>
              </div>

            </form>
          </div>

        </div>
      )}

    </div>
  );
}
