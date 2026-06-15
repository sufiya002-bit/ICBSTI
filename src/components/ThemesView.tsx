/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageTab, ThemeTopic } from '../types';
import { THEMES } from '../data';
import { Search, ChevronDown, ChevronUp, FileText, Sparkles, Filter, Leaf, Hammer, FlaskConical, Zap, DollarSign, Scale } from 'lucide-react';

interface ThemesViewProps {
  onNavigateToAbstracts: (selectedThemeId: string) => void;
}

export default function ThemesView({ onNavigateToAbstracts }: ThemesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedTheme, setExpandedTheme] = useState<string | null>(null);

  const matchedThemes = THEMES.filter((theme) => {
    const text = (theme.title + ' ' + theme.topics.join(' ')).toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  const getThemeIcon = (id: string) => {
    switch (id) {
      case 'theme1':
        return <Leaf className="h-5 w-5 text-emerald-600" />;
      case 'theme2':
        return <Hammer className="h-5 w-5 text-amber-600" />;
      case 'theme3':
        return <FlaskConical className="h-5 w-5 text-blue-600" />;
      case 'theme4':
        return <Zap className="h-5 w-5 text-yellow-600" />;
      case 'theme5':
        return <DollarSign className="h-5 w-5 text-teal-600" />;
      case 'theme6':
        return <Scale className="h-5 w-5 text-slate-600" />;
      default:
        return <Sparkles className="h-5 w-5 text-emerald-600" />;
    }
  };

  const getThemeColorClass = (id: string, expanded: boolean) => {
    if (expanded) {
      switch (id) {
        case 'theme1': return 'border-emerald-300 bg-emerald-500/5 ring-emerald-500/10';
        case 'theme2': return 'border-amber-300 bg-amber-500/5 ring-amber-500/10';
        case 'theme3': return 'border-blue-350 bg-blue-500/5 ring-blue-500/10';
        case 'theme4': return 'border-yellow-300 bg-yellow-500/5 ring-yellow-500/10';
        case 'theme5': return 'border-teal-300 bg-teal-500/5 ring-teal-500/10';
        case 'theme6': return 'border-slate-300 bg-slate-500/5 ring-slate-500/10';
        default: return 'border-emerald-300 bg-emerald-500/5';
      }
    }
    return 'border-neutral-100 bg-white hover:border-emerald-100';
  };

  return (
    <div id="themes-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* 1. Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full font-mono">Academic Framework</span>
        <h2 id="themes-title" className="text-2xl sm:text-3.5xl font-extrabold tracking-tight text-neutral-900 leading-snug">
          Conference Scientific Themes
        </h2>
        <p className="text-neutral-550 text-sm sm:text-base leading-relaxed">
          ICBSTI-2026 welcomes paper abstracts, poster presentations, and technological models from students, researchers, fabricators, and entrepreneurs aligning with these 6 key areas.
        </p>
      </div>

      {/* 2. Interactive Search & Filters */}
      <div id="themes-search-shelf" className="max-w-xl mx-auto relative">
        <div className="flex items-center bg-white border border-neutral-200/80 rounded-2xl p-2.5 shadow-xs focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-600 transition-all">
          <Search className="h-5 w-5 text-neutral-400 ml-2 shrink-0" />
          <input
            id="themes-search-input"
            type="text"
            placeholder="Search matching topics (e.g., genetics, bioethanol, engineered bamboo...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent border-none outline-none font-sans text-neutral-800 text-sm px-3 focus:ring-0"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="text-xs font-bold text-neutral-400 hover:text-neutral-600 px-2 uppercase tracking-wide shrink-0"
            >
              Clear
            </button>
          )}
        </div>
        {searchTerm && (
          <p className="text-left text-xs text-neutral-400 font-mono mt-1.5 px-2">
            Showing {matchedThemes.length} matches of 6 total themes.
          </p>
        )}
      </div>

      {/* 3. Themes Grid Card Matrix */}
      <div id="themes-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {matchedThemes.map((theme) => {
          const isExpanded = expandedTheme === theme.id;
          return (
            <div
              key={theme.id}
              id={`theme-card-${theme.id}`}
              className={`rounded-2xl border p-6 transition-all ring-4 ring-transparent flex flex-col justify-between ${getThemeColorClass(theme.id, isExpanded)}`}
            >
              <div className="text-left space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 bg-neutral-50/80 rounded-xl flex items-center justify-center border border-neutral-150 shadow-xs">
                    {getThemeIcon(theme.id)}
                  </div>
                  <button
                    onClick={() => setExpandedTheme(isExpanded ? null : theme.id)}
                    className="text-neutral-400 hover:text-neutral-600 p-1 rounded-lg transition"
                    title={isExpanded ? 'Collapse' : 'Expand topics'}
                  >
                    {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                  </button>
                </div>

                <div 
                  className="cursor-pointer"
                  onClick={() => setExpandedTheme(isExpanded ? null : theme.id)}
                >
                  <h4 className="font-bold text-neutral-900 text-base leading-snug font-sans tracking-tight">
                    {theme.title}
                  </h4>
                </div>

                {isExpanded ? (
                  <div className="pt-2 animate-fade-in space-y-3">
                    <p className="text-[11px] uppercase font-bold tracking-widest text-emerald-800 font-mono">Detailed Scope Areas:</p>
                    <ul className="space-y-2">
                      {theme.topics.map((topic, i) => (
                        <li key={i} className="flex items-start space-x-2 text-xs text-neutral-600">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-xs text-neutral-400 leading-normal line-clamp-2">
                    Scope covers {theme.topics[0]}, {theme.topics[1]} and related fields.
                  </p>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 border-t border-dotted border-neutral-200 mt-6 flex justify-between items-center">
                <button
                  onClick={() => setExpandedTheme(isExpanded ? null : theme.id)}
                  className="text-xs font-bold text-teal-700 hover:text-teal-900"
                >
                  {isExpanded ? 'Hide Details' : 'View Scope Topics'}
                </button>
                <button
                  id={`submit-abstract-theme-btn-${theme.id}`}
                  onClick={() => onNavigateToAbstracts(theme.id)}
                  className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 cursor-pointer flex items-center space-x-1 transition shadow-xs"
                >
                  <FileText className="h-3 w-3" />
                  <span>Submit to {theme.id.toUpperCase()}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
