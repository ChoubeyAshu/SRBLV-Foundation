
import React, { useState } from 'react';
import { useCMS } from '../App';
import { ArrowRight, BookOpen, Heart, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Programs: React.FC = () => {
  const { data } = useCMS();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...new Set(data.programs.map(p => p.category))];
  
  const filteredPrograms = activeCategory === 'All' 
    ? data.programs 
    : data.programs.filter(p => p.category === activeCategory);

  return (
    <div className="pb-24 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <section className="bg-purple-800 py-20 px-4 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black font-serif mb-6">Our Impact Programs</h1>
          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            From grassroots education to large-scale healthcare initiatives, we are committed to sustainable social change.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Category Filter */}
        <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-xl flex flex-wrap justify-center gap-2 mb-16 border dark:border-slate-700">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-bold transition text-sm ${
                activeCategory === cat 
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredPrograms.map((program) => (
            <div key={program.id} className="group bg-white dark:bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border dark:border-slate-700 flex flex-col h-full">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest text-purple-700 shadow-lg">
                    {program.category}
                  </span>
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-4 dark:text-white group-hover:text-purple-600 transition">
                  {program.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
                  {program.description}
                </p>
                <div className="pt-6 border-t dark:border-slate-700">
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center text-purple-600 font-black hover:translate-x-2 transition"
                  >
                    Partner with this program <ArrowRight className="ml-2" size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-dashed dark:border-slate-700">
            <Activity className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500 font-medium">No programs found in this category.</p>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <section className="mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-black text-white font-serif mb-6">Have a project idea?</h2>
            <p className="text-slate-400 text-lg">
              We are always looking for innovative ways to help the community. If you have a sustainable project idea, reach out to us.
            </p>
          </div>
          <Link to="/contact" className="px-10 py-5 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-black text-lg shadow-xl shadow-amber-500/20 whitespace-nowrap transition transform hover:-translate-y-1">
            Submit Proposal
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Programs;
