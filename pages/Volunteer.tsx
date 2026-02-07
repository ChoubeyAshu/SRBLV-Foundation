
import React from 'react';
import { useCMS } from '../App';
import { Heart, Globe, Users, CheckCircle2, Send } from 'lucide-react';

const Volunteer: React.FC = () => {
  const { data } = useCMS();

  return (
    <div className="pb-24 bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1559027615-cd937c9be54a?q=80&w=2070&auto=format&fit=crop" 
            alt="Volunteers" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-4">
          <span className="text-amber-500 font-black uppercase tracking-widest mb-4 block">Be a Hero</span>
          <h1 className="text-5xl md:text-7xl font-black text-white font-serif mb-8 leading-tight">
            Lend a Hand, <br />Change a Life
          </h1>
          <p className="text-slate-200 text-xl md:text-2xl max-w-2xl mx-auto font-light">
            Your time is the most valuable gift you can give. Join our network of passionate volunteers.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Benefits */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-black dark:text-white font-serif mb-6 leading-tight">
                Why Volunteer with {data.settings.name}?
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
                Volunteering isn't just about giving; it's about growing. When you join us, you become part of a family dedicated to real social impact.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600">
                  <Globe size={24} />
                </div>
                <h4 className="text-xl font-bold dark:text-white">Global Impact</h4>
                <p className="text-slate-500 text-sm">Work on projects that solve real-world problems in your own community.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600">
                  <Users size={24} />
                </div>
                <h4 className="text-xl font-bold dark:text-white">Network</h4>
                <p className="text-slate-500 text-sm">Meet like-minded individuals and industry leaders in the non-profit sector.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center text-teal-600">
                  <Heart size={24} />
                </div>
                <h4 className="text-xl font-bold dark:text-white">Fulfillment</h4>
                <p className="text-slate-500 text-sm">Experience the profound joy of helping someone achieve their potential.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-xl font-bold dark:text-white">Certification</h4>
                <p className="text-slate-500 text-sm">Receive official recognition and certification for your volunteer hours.</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-10 md:p-14 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border dark:border-slate-700 relative">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
              <Heart size={24} />
            </div>
            <h3 className="text-2xl font-black dark:text-white mb-8">Volunteer Application</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-black text-slate-600 dark:text-slate-400 mb-2">First Name</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-black text-slate-600 dark:text-slate-400 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-black text-slate-600 dark:text-slate-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-600 dark:text-slate-400 mb-2">Interest Area</label>
                <select className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition">
                  <option>Educational Teaching</option>
                  <option>Medical Support</option>
                  <option>Social Media & Marketing</option>
                  <option>Event Management</option>
                  <option>Field Work & Survey</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-black text-slate-600 dark:text-slate-400 mb-2">Availability</label>
                <div className="flex flex-wrap gap-4 mt-2">
                  {['Weekdays', 'Weekends', 'Evenings', 'Remote'].map(opt => (
                    <label key={opt} className="flex items-center space-x-2 cursor-pointer group">
                      <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-purple-600 focus:ring-purple-500" />
                      <span className="text-sm text-slate-500 group-hover:text-purple-600 transition">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button className="w-full py-5 bg-purple-600 hover:bg-purple-700 text-white font-black rounded-2xl shadow-xl shadow-purple-600/20 transition transform active:scale-95 flex items-center justify-center space-x-2">
                <Send size={18} />
                <span>Submit Application</span>
              </button>
            </form>
            <p className="mt-8 text-center text-xs text-slate-400">
              By submitting, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Volunteer;
