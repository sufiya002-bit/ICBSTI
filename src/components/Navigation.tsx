/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageTab } from '../types';
import { CONFERENCE_INFO } from '../data';
import {
  Menu,
  X,
  Home,
  Info,
  Building2,
  Bookmark,
  FileText,
  CreditCard,
  CalendarDays,
  Users2,
  HandHelping,
  Store,
  MapPin,
  Image,
  Mail
} from 'lucide-react';

interface NavigationProps {
  activeTab: PageTab;
  setActiveTab: (tab: PageTab) => void;
}

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home' as PageTab, label: 'Home', icon: Home },
    { id: 'about-conference' as PageTab, label: 'About Conf', icon: Info },
    { id: 'about-brtc' as PageTab, label: 'About BRTC', icon: Building2 },
    { id: 'themes' as PageTab, label: 'Themes', icon: Bookmark },
    { id: 'programme' as PageTab, label: 'Programme', icon: CalendarDays },
    { id: 'speakers' as PageTab, label: 'Speakers', icon: Users2 },
    { id: 'call-for-papers' as PageTab, label: 'Call for Abstracts', icon: FileText },
    { id: 'registration' as PageTab, label: 'Registration', icon: CreditCard },
    { id: 'sponsorship' as PageTab, label: 'Sponsorship', icon: HandHelping },
    { id: 'exhibition' as PageTab, label: 'Exhibition Info', icon: Store },
    { id: 'gallery' as PageTab, label: 'Gallery Showcase', icon: Image },
    { id: 'venue-travel' as PageTab, label: 'Venue & Travel', icon: MapPin },
    { id: 'contact' as PageTab, label: 'Contact Us', icon: Mail },
  ];

  const handleTabClick = (tabId: PageTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    // Scroll to top softly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="site-header" className="sticky top-0 z-50 w-full border-b border-neutral-300 bg-white/80 backdrop-blur-sm dark:border-neutral-300 transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand / Logo Title */}
        <div 
          id="header-brand"
          className="flex cursor-pointer items-center space-x-3" 
          onClick={() => handleTabClick('home')}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 font-bold text-white text-xl">
            B
          </div>
          <div className="flex flex-col">
            <span className="font-sans font-bold tracking-tight text-emerald-800 text-sm uppercase leading-tight">
              ICBSTI-2026
            </span>
            <span className="text-[10px] text-neutral-600 font-medium font-sans uppercase">
              International Bamboo Conference
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-6 text-[11px] font-semibold uppercase tracking-widest text-neutral-600">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-btn-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`transition-colors ${
                  isActive
                    ? 'text-emerald-600 border-b-2 border-emerald-600 pb-1'
                    : 'hover:text-emerald-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Buttons (Desktop Right Showcase) */}
        <div className="hidden lg:flex items-center space-x-2">
          <button
            id="header-quick-reg-btn"
            onClick={() => handleTabClick('registration')}
            className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-700 transition-all font-sans"
          >
            Register Now
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden">
          <button
            id="mobile-menu-toggle-btn"
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-neutral-600 hover:bg-neutral-50 hover:text-emerald-700 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="lg:hidden border-t border-emerald-100 bg-white/95 backdrop-blur-lg px-2 pt-2 pb-4 space-y-1 shadow-lg absolute left-0 right-0 top-16 z-50">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-tab-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`flex w-full items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-emerald-700'
                }`}
              >
                <IconComponent className="h-4.5 w-4.5 text-emerald-600" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 px-4">
            <button
              id="mobile-nav-quick-reg-btn"
              onClick={() => handleTabClick('registration')}
              className="flex w-full justify-center rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/10"
            >
              Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
