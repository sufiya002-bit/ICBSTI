/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { THEMES } from '../data';
import { FileText, Send, CheckCircle2, AlertTriangle, HelpCircle, FileCheck, Copy, Printer } from 'lucide-react';

interface CallForPapersProps {
  preselectedThemeId?: string;
}

export default function CallForPapersView({ preselectedThemeId }: CallForPapersProps) {
  const [authorName, setAuthorName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(preselectedThemeId || 'theme1');
  const [presentationType, setPresentationType] = useState('oral');
  const [paperTitle, setPaperTitle] = useState('');
  const [abstractText, setAbstractText] = useState('');
  const [keywords, setKeywords] = useState('');
  
  // Simulation States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Active word calculator
  const countWords = (text: string) => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  const wordCount = countWords(abstractText);
  const keywordCount = keywords.trim() ? keywords.split(',').length : 0;

  const handleMockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    // Realistic Validation
    if (!authorName.trim() || !email.trim() || !affiliation.trim() || !paperTitle.trim() || !abstractText.trim()) {
      setErrorMsg('Please complete all required fields.');
      setIsSubmitting(false);
      return;
    }

    if (wordCount < 100 || wordCount > 300) {
      setErrorMsg(`Abstract word count must be between 100 and 300 words. (Currently: ${wordCount} words)`);
      setIsSubmitting(false);
      return;
    }

    if (keywordCount < 3 || keywordCount > 5) {
      setErrorMsg(`Please specify between 3 and 5 keywords. (Currently: ${keywordCount})`);
      setIsSubmitting(false);
      return;
    }

    // Simulate Network Delay
    setTimeout(() => {
      const uniquePin = 'ABS-2026-' + Math.random().toString(36).substr(2, 6).toUpperCase();
      setSubmittedData({
        pin: uniquePin,
        author: authorName,
        email: email,
        theme: THEMES.find(t => t.id === selectedTheme)?.title || selectedTheme,
        presentationType: presentationType === 'oral' ? 'Oral Lecture' : 'Poster Display',
        title: paperTitle,
        wordCount: wordCount,
        keywords: keywords,
        submittedAt: new Date().toLocaleDateString('en-IN', { hour: '2-digit', minute: '2-digit' })
      });
      setIsSubmitting(false);
    }, 1200);
  };

  const handleCopyPin = () => {
    if (submittedData) {
      navigator.clipboard.writeText(submittedData.pin);
      alert('Abstract PIN code copied to clipboard!');
    }
  };

  const handleCreateNew = () => {
    setSubmittedData(null);
    setAuthorName('');
    setEmail('');
    setAffiliation('');
    setPaperTitle('');
    setAbstractText('');
    setKeywords('');
    setErrorMsg('');
  };

  return (
    <div id="call-for-abstracts-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Page header and guidelines */}
      <div className="flex flex-col md:flex-row gap-8 items-start justify-between border-b border-neutral-100 pb-8">
        <div className="md:w-1/2 text-left space-y-4">
          <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Academic Call</span>
          <h2 id="abstract-title" className="text-2xl sm:text-3.5xl font-extrabold text-neutral-900 tracking-tight leading-snug">
            Call for Abstracts
          </h2>
          <p className="text-neutral-550 text-sm leading-relaxed">
            Academics, scientific researchers, wood technologists, and doctoral candidates are invited to submit their research abstracts for oral lectures or poster displays matching the conference objectives.
          </p>

          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 space-y-3.5 mt-4 text-xs sm:text-sm text-neutral-700">
            <p className="font-bold text-emerald-900">Abstract Guidelines Summary:</p>
            <ul className="space-y-2 list-disc pl-5 font-light text-neutral-600">
              <li><strong>Length:</strong> Strictly 100 to 300 words.</li>
              <li><strong>Format:</strong> Title (uppercase), Authors names, affiliation text, email address of corresponding presenter.</li>
              <li><strong>Keywords:</strong> 3 to 5 comma-separated keywords are required.</li>
              <li><strong>Review Process:</strong> Peer-reviewed by national sub-committee chairs. Results notified on 25 August 2026.</li>
            </ul>
          </div>
        </div>

        {/* Info Highlights Card */}
        <div className="md:w-1/2 w-full bg-neutral-50 rounded-2xl p-6 border border-neutral-150 space-y-5 text-left">
          <h4 className="font-bold text-neutral-900 text-sm sm:text-base flex items-center">
            <FileText className="text-emerald-700 mr-2 h-5 w-5" />
            <span>Abstract Timelines & Incentives</span>
          </h4>
          
          <div className="space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between border-b border-neutral-200/50 pb-2">
              <span className="text-neutral-500">Submission Closes:</span>
              <span className="font-mono font-bold text-emerald-800">15 August 2026</span>
            </div>
            <div className="flex items-center justify-between border-b border-neutral-200/50 pb-2">
              <span className="text-neutral-500">Review Board Notification:</span>
              <span className="font-mono font-bold text-emerald-800">25 August 2026</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Publication Dividend:</span>
              <span className="text-neutral-700 font-medium">Accepted papers get printed in official proceedings with ISBN</span>
            </div>
          </div>

          <div className="bg-amber-500/5 border border-amber-200/30 p-3 rounded-xl flex items-start space-x-2.5 text-xs text-amber-900">
            <AlertTriangle className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-snug">
              <strong>Registration Mandate:</strong> Submission is fully free, but if your abstract gets accepted, the corresponding presenting author MUST register before 5 September 2026 to ensure the slot.
            </p>
          </div>
        </div>
      </div>

      {submittedData ? (
        /* Successful Submission Receipt view */
        <div id="abstract-success-slip" className="max-w-2xl mx-auto bg-white border border-emerald-100 shadow-xl rounded-3xl p-6 sm:p-8 animate-fade-in text-left space-y-6">
          <div className="text-center space-y-2">
            <div className="h-14 w-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900">Abstract Submitted Successfully!</h3>
            <p className="text-neutral-550 text-xs sm:text-sm">
              Your research abstract has been logged into the BRTC Peer-Review portal database system.
            </p>
          </div>

          {/* Core Info Slip Card */}
          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5 space-y-4 text-xs sm:text-sm text-neutral-800">
            <div className="flex items-center justify-between border-b border-emerald-900/10 pb-3">
              <span className="text-neutral-550">Submission Reference PIN</span>
              <div className="flex items-center space-x-2">
                <span className="font-mono font-extrabold text-emerald-800 text-sm sm:text-base">{submittedData.pin}</span>
                <button 
                  onClick={handleCopyPin}
                  className="p-1 text-emerald-700 hover:text-emerald-950 hover:bg-emerald-100 rounded-md transition"
                  title="Copy Reference PIN"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-neutral-700 py-1 font-sans">
              <div>
                <p className="font-semibold">Presenter Name</p>
                <p className="text-neutral-600 mt-0.5">{submittedData.author}</p>
              </div>
              <div>
                <p className="font-semibold">Contact Email</p>
                <p className="text-neutral-600 mt-0.5">{submittedData.email}</p>
              </div>
              <div>
                <p className="font-semibold">Presentation Format</p>
                <p className="text-neutral-600 mt-0.5">{submittedData.presentationType}</p>
              </div>
              <div>
                <p className="font-semibold">Time Logged</p>
                <p className="text-neutral-600 mt-0.5">{submittedData.submittedAt}</p>
              </div>
            </div>

            <div className="border-t border-emerald-900/10 pt-3 flex flex-col gap-1.5">
              <p className="font-semibold">Paper Title Proposed</p>
              <p className="text-neutral-600 italic leading-snug">{submittedData.title}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-500 font-mono">
              <p>Word count: {submittedData.wordCount} words</p>
              <p>Review: Pending Board Review</p>
            </div>
          </div>

          <p className="text-xs text-neutral-500 text-center">
            A confirmation receipt will be dispatched to <strong>{submittedData.email}</strong> dynamically within 15 minutes.
          </p>

          <div className="flex gap-3 justify-center">
            <button 
              onClick={() => window.print()}
              className="rounded-xl flex items-center space-x-2 border border-neutral-300 font-semibold text-neutral-700 bg-white px-5 py-2.5 hover:bg-neutral-50 text-xs sm:text-sm cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print Slip</span>
            </button>
            <button 
              onClick={handleCreateNew}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white px-5 py-2.5 text-xs sm:text-sm cursor-pointer"
            >
              Submit Another Draft
            </button>
          </div>
        </div>
      ) : (
        /* Submission Portal Form */
        <div id="abstract-form-block" className="max-w-4xl mx-auto bg-white border border-neutral-200/50 rounded-3xl p-6 sm:p-8 text-left shadow-sm space-y-6">
          <div className="border-b border-neutral-100 pb-4">
            <h3 className="font-extrabold text-neutral-900 text-lg sm:text-xl">Interactive Scientific Abstract Submission Panel</h3>
            <p className="text-neutral-500 text-xs sm:text-sm mt-1">
              Complete the verified fields below to register your academic research.
            </p>
          </div>

          <form id="submission-form" onSubmit={handleMockSubmit} className="space-y-6">
            
            {errorMsg && (
              <div className="bg-red-500/5 border border-red-500/12 text-red-900 rounded-xl p-4 text-xs sm:text-sm flex items-start space-x-2.5">
                <AlertTriangle className="h-4.5 w-4.5 text-red-600 shrink-0 mt-0.5" />
                <p className="font-semibold">{errorMsg}</p>
              </div>
            )}

            {/* Author details Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm">
              <div className="space-y-1.5 text-left">
                <label className="block font-bold text-neutral-800">Corresponding Presenting Author <span className="text-red-500">*</span></label>
                <input
                  id="author-name-input"
                  type="text"
                  required
                  placeholder="e.g. Dr. Rajesh K. Sharma"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="block font-bold text-neutral-800">Contact Email Address <span className="text-red-500">*</span></label>
                <input
                  id="author-email-input"
                  type="email"
                  required
                  placeholder="rajesh.sharma@iitb.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                />
              </div>

              <div className="space-y-1.5 text-left sm:col-span-2">
                <label className="block font-bold text-neutral-800">Institutional / Organization Affiliation <span className="text-red-500">*</span></label>
                <input
                  id="author-affiliation-input"
                  type="text"
                  required
                  placeholder="e.g. Indian Institute of Technology Bombay, Powai, Mumbai"
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                />
              </div>
            </div>

            {/* Presentation Format & Themes Choices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm">
              <div className="space-y-1.5 text-left">
                <label className="block font-bold text-neutral-800">Conference Themes Track <span className="text-red-500">*</span></label>
                <select
                  id="theme-select-dropdown"
                  value={selectedTheme}
                  onChange={(e) => setSelectedTheme(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-2.5 bg-white text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none"
                >
                  {THEMES.map((theme) => (
                    <option key={theme.id} value={theme.id}>
                      {theme.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="block font-bold text-neutral-800">Presentation Format <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPresentationType('oral')}
                    className={`rounded-xl py-2 px-4 text-xs font-semibold border transition ${
                      presentationType === 'oral'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-neutral-200 text-neutral-600 bg-white hover:border-neutral-300'
                    }`}
                  >
                    Oral Presentation
                  </button>
                  <button
                    type="button"
                    onClick={() => setPresentationType('poster')}
                    className={`rounded-xl py-2 px-4 text-xs font-semibold border transition ${
                      presentationType === 'poster'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-neutral-200 text-neutral-600 bg-white hover:border-neutral-300'
                    }`}
                  >
                    Poster Presentation
                  </button>
                </div>
              </div>
            </div>

            {/* Paper Title & Abstract Paragraphs */}
            <div className="space-y-5 text-xs sm:text-sm">
              <div className="space-y-1.5 text-left">
                <label className="block font-bold text-neutral-800">Paper Presentative Title (Uppercase Preferred) <span className="text-red-500">*</span></label>
                <input
                  id="paper-title-input"
                  type="text"
                  required
                  placeholder="e.g. INSECT AND TERMITES RESISTANCE OF BORATE TREATMENT ON GIANT DENDROCALAMUS STRICTUS BAMBOOS"
                  value={paperTitle}
                  onChange={(e) => setPaperTitle(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none font-bold"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center">
                  <label className="block font-bold text-neutral-800">Abstract text body (Background, Methodology, Key Results, Significance) <span className="text-red-500">*</span></label>
                  <span className={`text-xs font-bold ${wordCount > 300 || wordCount < 100 ? 'text-amber-600' : 'text-emerald-700'}`}>
                    {wordCount} / 300 Words
                  </span>
                </div>
                
                <textarea
                  id="abstract-box-input"
                  required
                  rows={8}
                  placeholder="Draft your scientific abstract summary here. Include context of forestry resources, methods investigated in the laboratory or plant, primary findings, and ecological significance. (Limit 100 - 300 words)"
                  value={abstractText}
                  onChange={(e) => setAbstractText(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-3 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none leading-relaxed text-xs sm:text-sm"
                />
                <span className="text-[11px] text-neutral-400 block font-light leading-snug">
                  * Must be high-fidelity science copy. Avoid copy-pasting unrelated placeholders.
                </span>
              </div>

              {/* Keywords Input */}
              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center">
                  <label className="block font-bold text-neutral-800">Keywords (Comma-separated) <span className="text-red-500">*</span></label>
                  <span className="text-xs text-neutral-400">({keywordCount} keywords registered)</span>
                </div>
                <input
                  id="keywords-box-input"
                  type="text"
                  required
                  placeholder="e.g. Dendrocalamus Strictus, Chemical Preservation, Termites Resistance, Silviculture"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full rounded-xl border border-neutral-250 p-2.5 bg-transparent text-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none font-mono text-xs"
                />
                <span className="text-[11px] text-neutral-400 block">Specify 3 to 5 key categories separated by commas.</span>
              </div>
            </div>

            {/* Simulated file verification uploading */}
            <div className="bg-neutral-55 border border-dashed border-neutral-300 p-4 rounded-xl flex items-center space-x-3.5 text-xs text-neutral-600">
              <FileCheck className="h-6 w-6 text-emerald-700 shrink-0" />
              <div className="text-left">
                <p className="font-bold text-neutral-800">Simulate Document attachment verification (Optional)</p>
                <p className="font-light mt-0.5">The system will auto-analyse text inputs directly, no additional Word/PDF doc upload requires during this sandbox stage.</p>
              </div>
            </div>

            {/* Submit layout */}
            <div className="border-t border-neutral-100 pt-5 flex justify-end">
              <button
                id="abstract-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white px-7 py-3 transition shadow-md shadow-emerald-600/10 cursor-pointer disabled:opacity-50 inline-flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin text-sm">⏳</span>
                    <span>Saving Draft...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4.5 w-4.5" />
                    <span>Submit Research Abstract</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}
