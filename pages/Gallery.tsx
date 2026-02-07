
import React from 'react';
import { useCMS } from '../App';

const Gallery: React.FC = () => {
  const { data } = useCMS();
  return (
    <div className="py-24 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-serif dark:text-white mb-6">Gallery of Impact</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">Moments of joy, learning, and transformation captured from our field projects across the country.</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {data.gallery.map(img => (
            <div key={img.id} className="break-inside-avoid group relative overflow-hidden rounded-3xl shadow-lg bg-white dark:bg-slate-800">
              <img src={img.url} alt={img.caption} className="w-full h-auto transform transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">{img.category}</span>
                <p className="text-white font-bold">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
        
        {data.gallery.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            No images currently available in the gallery.
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
