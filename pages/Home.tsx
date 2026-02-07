
import React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../App';
import { Heart, Users, GraduationCap, ArrowRight, Quote } from 'lucide-react';

const Home: React.FC = () => {
  const { data } = useCMS();

  return (
    <div className="overflow-hidden bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center">
        <div className="absolute inset-0">
          <img src={data.hero.bgImage} alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-2xl animate-in slide-in-from-left duration-700">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif tracking-tight leading-tight">
              {data.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed font-light">
              {data.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/donate" className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-bold text-lg shadow-2xl transition transform hover:-translate-y-1 text-center">
                {data.hero.ctaPrimary}
              </Link>
              <Link to="/volunteer" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-bold text-lg transition text-center border border-white/30">
                {data.hero.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="relative -mt-16 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {data.stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-purple-600 dark:text-purple-400 mb-2 font-serif group-hover:scale-110 transition duration-300">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-widest text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values / About Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl rotate-3 transition hover:rotate-0 duration-500">
                <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop" alt="Impact" className="w-full aspect-[4/5] object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-amber-400 dark:bg-amber-500/20 rounded-3xl -z-10 animate-pulse"></div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-purple-600 dark:text-purple-400 font-bold uppercase tracking-widest mb-4 block">Our Story</span>
              <h2 className="text-4xl font-bold mb-6 text-slate-900 dark:text-white font-serif leading-tight">Serving the Underserved with Passion and Purpose</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
                Shri SRLBV Foundation was established with a singular vision: to create a world where basic needs aren't luxuries. 
                We believe in the power of local communities and sustainable development. 
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 rounded-xl flex items-center justify-center shrink-0">
                    <GraduationCap className="text-purple-600 dark:text-purple-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Education</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Empowering youth through knowledge.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center shrink-0">
                    <Heart className="text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Care</h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Social welfare for the vulnerable.</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="inline-flex items-center text-purple-600 dark:text-purple-400 font-bold hover:translate-x-2 transition">
                Read More About Us <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-purple-600 dark:text-purple-400 font-bold uppercase tracking-widest mb-4 block">What We Do</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white font-serif">Featured Initiatives</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.programs.map((program) => (
              <div key={program.id} className="group bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition border border-slate-100 dark:border-slate-700">
                <div className="relative h-64 overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                    {program.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">{program.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <Link to={`/programs`} className="w-full py-3 border-2 border-slate-100 dark:border-slate-700 hover:border-purple-600 hover:bg-purple-600 dark:hover:bg-purple-700 hover:text-white rounded-xl text-center font-bold transition block text-slate-900 dark:text-white">
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-purple-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
          <Users size={400} />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Quote size={48} className="mx-auto mb-8 text-amber-400 opacity-50" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 italic">
            "The foundation gave my daughter the chance to dream. Before the Vidyadaan program, we didn't think school was an option for her."
          </h2>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border-4 border-amber-400 overflow-hidden mb-4">
              <img src="https://picsum.photos/seed/face1/200" alt="Testimonial" />
            </div>
            <div className="font-bold text-xl">Laxmi Devi</div>
            <div className="text-purple-300">Community Member, UP</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-500 dark:bg-amber-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-amber-400/50 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-amber-600/50 rounded-full blur-3xl"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-8 font-serif">Be the Change Today</h2>
              <p className="text-amber-50 text-xl mb-12 font-medium opacity-90">
                Your contribution, no matter how small, can change a life. Join our community of donors and volunteers.
              </p>
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Link to="/donate" className="px-10 py-5 bg-white text-amber-600 rounded-full font-black text-lg shadow-xl hover:scale-105 transition active:scale-95">
                  Donate Support
                </Link>
                <Link to="/volunteer" className="px-10 py-5 bg-slate-900 text-white rounded-full font-black text-lg shadow-xl hover:scale-105 transition active:scale-95">
                  Join As Volunteer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
