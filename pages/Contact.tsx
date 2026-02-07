
import React from 'react';
import { useCMS } from '../App';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const { data } = useCMS();
  
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-serif dark:text-white mb-6">Get in Touch</h1>
              <p className="text-slate-500 text-lg">Have questions? Want to collaborate or support our cause? We'd love to hear from you.</p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-purple-600" />
                </div>
                <div>
                  <h4 className="font-bold dark:text-white text-lg">Our Office</h4>
                  <p className="text-slate-500 leading-relaxed">{data.settings.address}</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="text-amber-600" />
                </div>
                <div>
                  <h4 className="font-bold dark:text-white text-lg">Email Us</h4>
                  <p className="text-slate-500 leading-relaxed">{data.settings.email}</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-teal-100 dark:bg-teal-900/30 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-teal-600" />
                </div>
                <div>
                  <h4 className="font-bold dark:text-white text-lg">Call Us</h4>
                  <p className="text-slate-500 leading-relaxed">{data.settings.phone}</p>
                </div>
              </div>
            </div>
            
            <div className="h-64 bg-slate-100 dark:bg-slate-800 rounded-3xl overflow-hidden grayscale border dark:border-slate-700">
               <div className="w-full h-full flex items-center justify-center text-slate-400">
                 Interactive Map Placeholder
               </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-10 md:p-14 shadow-2xl border dark:border-slate-700">
            <h3 className="text-2xl font-bold dark:text-white mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Subject</label>
                <select className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition">
                  <option>General Inquiry</option>
                  <option>Donation Help</option>
                  <option>Volunteer Application</option>
                  <option>Media Inquiry</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Message</label>
                <textarea rows={6} className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 focus:outline-none focus:border-purple-600 dark:text-white transition" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full py-5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-2xl shadow-xl transition transform active:scale-95 flex items-center justify-center space-x-2">
                <Send size={18} />
                <span>Submit Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
