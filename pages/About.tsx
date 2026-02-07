
import React from 'react';
import { useCMS } from '../App';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';

const About: React.FC = () => {
  const { data } = useCMS();
  
  return (
    <div className="pb-24">
      <section className="relative h-[40vh] flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-purple-900">
           <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white font-serif mb-4">Our Mission & Vision</h1>
          <p className="text-purple-200 text-lg max-w-2xl mx-auto">Understanding the heart behind {data.settings.name}.</p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          <div className="bg-white dark:bg-slate-800 p-12 rounded-[3rem] shadow-xl border dark:border-slate-700 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 dark:bg-purple-900/10 rounded-bl-[5rem] -z-0 transition group-hover:scale-150 duration-700"></div>
            <Target className="text-purple-600 mb-8 relative z-10" size={48} />
            <h2 className="text-3xl font-bold dark:text-white mb-6 relative z-10">Our Mission</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed relative z-10">
              To uplift the marginalized sections of society through targeted interventions in education, healthcare, and livelihood support, ensuring dignity and equal opportunity for all.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-12 rounded-[3rem] shadow-xl border dark:border-slate-700 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 dark:bg-amber-900/10 rounded-bl-[5rem] -z-0 transition group-hover:scale-150 duration-700"></div>
            <Eye className="text-amber-500 mb-8 relative z-10" size={48} />
            <h2 className="text-3xl font-bold dark:text-white mb-6 relative z-10">Our Vision</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed relative z-10">
              A harmonious society where every child dreams big, every woman is self-reliant, and every community thrives with sustainable growth and health.
            </p>
          </div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold dark:text-white font-serif mb-8 italic">"Compassion is the root of all humanitarian work."</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           {[
             { title: 'Transparency', desc: 'Every rupee accounted for.', icon: <ShieldCheck className="text-green-500" /> },
             { title: 'Inclusivity', desc: 'No one left behind.', icon: <Users className="text-blue-500" /> },
             { title: 'Empowerment', desc: 'Skills for life.', icon: <Target className="text-purple-500" /> },
             { title: 'Heart', desc: 'Driven by compassion.', icon: <Heart className="text-red-500" /> }
           ].map((v, i) => (
             <div key={i} className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl text-center hover:-translate-y-2 transition duration-300">
               <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                 {v.icon}
               </div>
               <h4 className="font-bold dark:text-white mb-2">{v.title}</h4>
               <p className="text-sm text-slate-500">{v.desc}</p>
             </div>
           ))}
        </div>
      </section>
      
      {/* Founders Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold dark:text-white font-serif mb-16">The Minds Behind {data.settings.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
               {[1, 2, 3].map(n => (
                 <div key={n} className="group">
                    <div className="relative mb-6 inline-block">
                       <div className="w-48 h-48 rounded-full overflow-hidden border-8 border-white dark:border-slate-800 shadow-xl mx-auto">
                          <img src={`https://picsum.photos/seed/founder${n}/300/300`} alt="Founder" />
                       </div>
                       <div className="absolute -bottom-2 right-0 bg-amber-500 text-white p-3 rounded-full shadow-lg group-hover:scale-110 transition">
                          <Heart size={20} />
                       </div>
                    </div>
                    <h4 className="text-2xl font-bold dark:text-white">Founder {n}</h4>
                    <p className="text-purple-600 font-bold uppercase text-xs tracking-widest mt-1">Founding Trustee</p>
                    <p className="mt-4 text-slate-500 max-w-xs mx-auto text-sm leading-relaxed">
                       A passionate individual with over 15 years of experience in social welfare and rural development.
                    </p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

// Re-using icon imports
import { Users } from 'lucide-react';

export default About;
