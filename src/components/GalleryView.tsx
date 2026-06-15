/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';
import { Search, Eye, Compass, TreePine, Hammer, Layers, Layout, ChevronRight } from 'lucide-react';

export default function GalleryView() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const filterTags = [
    { key: 'all', label: 'All Media' },
    { key: 'nursery', label: 'Bamboo Nursery' },
    { key: 'workshops', label: 'AUTOCLAVE Plants' },
    { key: 'products', label: 'Engineered Products' },
    { key: 'artisans', label: 'Artisans & Trainees' },
    { key: 'campus', label: 'CFC Campus Buildings' }
  ];

  const filteredMedia = GALLERY.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  return (
    <div id="gallery-view-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 font-sans space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 bg-emerald-500/5 rounded-full font-mono">Virtual Tour Portfolio</span>
        <h2 id="gallery-title" className="text-2xl sm:text-3.5xl font-extrabold text-neutral-900 tracking-tight leading-snug">
          BRTC Campus Gallery
        </h2>
        <p className="text-neutral-550 text-sm leading-relaxed">
          Embark on a visual showcase across Chichpalli’s extensive conservation nurseries, high-throughput seasoning plants, and craft innovation workshops.
        </p>
      </div>

      {/* Filter Categories Navbar trigger bar */}
      <div id="gallery-filters" className="flex flex-wrap justify-center gap-1.5 border-b border-neutral-100 pb-6 max-w-4xl mx-auto">
        {filterTags.map(tag => (
          <button
            key={tag.key}
            onClick={() => {
              setActiveFilter(tag.key);
              setSelectedPhoto(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
              activeFilter === tag.key
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white border-neutral-200 text-neutral-600 hover:text-emerald-750 hover:border-emerald-100'
            }`}
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Grid Portfolio showcase */}
      <div id="gallery-media-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedia.map((img) => (
          <div
            key={img.id}
            id={`gallery-photo-card-${img.id}`}
            onClick={() => setSelectedPhoto(img)}
            className="group bg-white border border-neutral-150 rounded-2xl overflow-hidden hover:shadow-lg transition cursor-pointer text-left flex flex-col justify-between"
          >
            {/* Aspect image box container */}
            <div className="relative h-56 bg-neutral-100 overflow-hidden flex items-center justify-center">
              <img
                src={img.imageUrl}
                alt={img.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
              />
              
              {/* Fade focus lens layer */}
              <div className="absolute inset-0 bg-neutral-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="h-10 w-10 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full flex items-center justify-center">
                  <Eye className="h-5 w-5" />
                </div>
              </div>

              <span className="absolute top-3 left-3 bg-neutral-900/85 backdrop-blur-md text-amber-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase font-mono tracking-widest">
                {img.category}
              </span>
            </div>

            {/* Description card */}
            <div className="p-4 space-y-1.5 flex-1">
              <h4 className="font-extrabold text-neutral-900 text-sm sm:text-base leading-snug font-sans truncate">{img.title}</h4>
              <p className="text-neutral-500 text-xs leading-relaxed font-light line-clamp-2">
                {img.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Detail overlay box modal (simulated popup) */}
      {selectedPhoto && (
        <div id="gallery-dialog" className="fixed inset-0 z-50 bg-neutral-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-neutral-200 overflow-hidden shadow-2xl text-left space-y-4 animate-scale-in">
            
            {/* Visual Box */}
            <div className="h-80 bg-neutral-900 overflow-hidden flex items-center justify-center relative">
              <img 
                src={selectedPhoto.imageUrl} 
                alt={selectedPhoto.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 h-9 w-9 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 text-white rounded-full flex items-center justify-center font-bold hover:bg-neutral-900"
              >
                ✕
              </button>
            </div>

            {/* Content particulars */}
            <div className="p-6 space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full font-mono">
                {selectedPhoto.category.toUpperCase()} DETAILS
              </span>
              <h3 className="text-xl font-bold text-neutral-905">{selectedPhoto.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">{selectedPhoto.description}</p>

              <div className="pt-4 border-t border-neutral-100 flex justify-end">
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="rounded-lg bg-neutral-900 hover:bg-neutral-850 font-bold text-white text-xs px-4 py-2"
                >
                  Close Viewer
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
