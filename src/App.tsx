/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageTab } from './types';
import { CONFERENCE_INFO } from './data';
import Navigation from './components/Navigation';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ThemesView from './components/ThemesView';
import CallForPapersView from './components/CallForPapersView';
import RegistrationView from './components/RegistrationView';
import ScheduleView from './components/ScheduleView';
import SpeakersView from './components/SpeakersView';
import SponsorshipView from './components/SponsorshipView';
import VenueTravelView from './components/VenueTravelView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';
import { Landmark, HelpingHand, Mail, Phone, ExternalLink, ArrowUp, MapPin } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('home');
  const [preselectedThemeId, setPreselectedThemeId] = useState<string | undefined>(undefined);
  const [preselectedRegCategory, setPreselectedRegCategory] = useState<string | undefined>(undefined);

  // Cross-page navigation routing parameters
  const handleNavigateToAbstractTheme = (themeId: string) => {
    setPreselectedThemeId(themeId);
    setActiveTab('call-for-papers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickRegisterCategory = (category: string) => {
    setPreselectedRegCategory(category);
    setActiveTab('registration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onNavigate={(tab) => setActiveTab(tab)} />;
      case 'about-conference':
        return <AboutView initialSubTab="conference" />;
      case 'about-brtc':
        return <AboutView initialSubTab="brtc" />;
      case 'themes':
        return <ThemesView onNavigateToAbstracts={handleNavigateToAbstractTheme} />;
      case 'programme':
        return <ScheduleView />;
      case 'speakers':
        return <SpeakersView />;
      case 'call-for-papers':
        return <CallForPapersView preselectedThemeId={preselectedThemeId} />;
      case 'registration':
        return <RegistrationView initialCategory={preselectedRegCategory} />;
      case 'sponsorship':
        return <SponsorshipView />;
      case 'exhibition':
        // Same component handles both with full feature sets!
        return <SponsorshipView />;
      case 'venue-travel':
        return <VenueTravelView />;
      case 'gallery':
        return <GalleryView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView onNavigate={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <div id="conference-app-root" className="min-h-screen bg-neutral-50 text-neutral-800 flex flex-col justify-between selection:bg-emerald-500/10 selection:text-emerald-900">
      
      {/* Top Announcements Banner for Critical Dates */}
      <div id="promotional-announcement-banner" className="bg-emerald-900 text-white text-[11px] font-bold py-2 px-4 shadow-sm text-center">
        <span>📢 Call for Abstracts is Active! Submit your paper abstracts until 15 August 2026. Early bird registration savings apply until 31 July.</span>
      </div>

      {/* Primary Site Navigation Header */}
      <Navigation activeTab={activeTab} setActiveTab={(tab) => {
        // Reset pre-loaded values if changing tabs normally
        if (tab !== 'call-for-papers') setPreselectedThemeId(undefined);
        if (tab !== 'registration') setPreselectedRegCategory(undefined);
        setActiveTab(tab);
      }} />

      {/* Main Dynamically Switched Content Views */}
      <main id="main-content-flow" className="flex-1">
        {renderActiveView()}
      </main>

      {/* Sticky Scroll to Top helper button */}
      <button
        id="scroll-to-top-btn"
        className="fixed bottom-6 right-6 h-10 w-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/10 cursor-pointer z-40 transition"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Go to page top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Cohesive Professional Footer */}
      <footer id="main-footer" className="bg-neutral-100 text-neutral-600 text-[10px] sm:text-xs mt-16 border-t border-neutral-200 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          
          {/* Logo & Forestry Symbol Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">B</div>
              <div>
                <p className="font-bold text-emerald-800 tracking-tight font-sans uppercase leading-none">ICBSTI-2026</p>
                <p className="text-[10px] text-neutral-600 font-medium font-sans uppercase">International Bamboo Conference</p>
              </div>
            </div>

            <p className="text-neutral-600 text-xs leading-relaxed max-w-sm">
              The Bamboo Research and Training Centre (BRTC), Chichpalli is a premier state training body operated by the Maharashtra Forest Department, Government of Maharashtra, promoting sustainable forestry, resource conservation, and local handicraft livelihoods.
            </p>

            <div className="space-y-1 my-2 text-[11px]">
              <p className="font-semibold text-neutral-800">Maharashtra Forest Department</p>
              <p className="font-light text-neutral-600">Government of Maharashtra</p>
            </div>
          </div>

          {/* Quick Sitemap Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-extrabold text-neutral-800 text-xs sm:text-sm tracking-widest uppercase">Technical Coordinates</h4>
            <div className="flex flex-col space-y-2 text-neutral-600 font-semibold tracking-wider uppercase text-[10px]">
              <button onClick={() => { setActiveTab('about-conference'); }} className="hover:text-emerald-700 transition-colors cursor-pointer text-left">About Conference</button>
              <button onClick={() => { setActiveTab('themes'); }} className="hover:text-emerald-700 transition-colors cursor-pointer text-left">Conference Themes</button>
              <button onClick={() => { setActiveTab('call-for-papers'); }} className="hover:text-emerald-700 transition-colors cursor-pointer text-left">Call for Abstracts</button>
              <button onClick={() => { setActiveTab('programme'); }} className="hover:text-emerald-700 transition-colors cursor-pointer text-left">Schedules</button>
              <button onClick={() => { setActiveTab('speakers'); }} className="hover:text-emerald-700 transition-colors cursor-pointer text-left">Advisory Speakers</button>
            </div>
          </div>

          {/* Administrative / Contact Desk Column */}
          <div className="md:col-span-4 space-y-3 text-neutral-600 text-xs">
            <h4 className="font-extrabold text-neutral-800 text-xs sm:text-sm tracking-widest uppercase font-mono">Secretariat Location</h4>
            
            <div className="space-y-2 leading-relaxed font-semibold uppercase tracking-widest text-[10px]">
              <p className="flex items-start">
                <MapPin className="h-4 w-4 mr-1.5 opacity-50 shrink-0" />
                <span>Chandrapur District, Maharashtra – 442401</span>
              </p>
              <p className="flex items-center">
                <Phone className="h-4 w-4 mr-1.5 opacity-50 shrink-0" />
                <span>{CONFERENCE_INFO.phone}</span>
              </p>
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-1.5 opacity-50 shrink-0" />
                <span className="lowercase normal-case">{CONFERENCE_INFO.email}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-neutral-200 flex items-center justify-between text-[11px] text-neutral-600">
              <span>Website Code: <strong className="font-mono text-emerald-800">{CONFERENCE_INFO.website}</strong></span>
              <a href={`http://${CONFERENCE_INFO.website}`} target="_blank" rel="noreferrer" className="text-emerald-700 hover:text-emerald-800 hover:underline flex items-center space-x-1 font-bold">
                <span>Domain Link</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

        </div>

        {/* Global Regulatory compliance copyright line */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-neutral-200 mt-10 pt-6 text-center text-[10px] text-neutral-500 font-sans italic font-medium">
          <p>© 2026 BRTC. All Rights Reserved. Maharashtra Forest Department.</p>
        </div>
      </footer>

    </div>
  );
}
