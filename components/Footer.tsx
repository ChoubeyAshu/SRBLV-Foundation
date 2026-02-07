
import React from 'react';
import { Link } from 'react-router-dom';
import { useCMS } from '../App';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight, Code } from 'lucide-react';

const Footer: React.FC = () => {
  const { data } = useCMS();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3">
              {data.settings.logoUrl ? (
                <img 
                  src={data.settings.logoUrl} 
                  alt={data.settings.name} 
                  className="w-12 h-12 object-contain rounded-lg bg-white/10 p-1"
                />
              ) : (
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">S</div>
              )}
              <span className="font-bold text-xl text-white tracking-tight">{data.settings.name}</span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Serving Humanity, Building Hope. We are dedicated to providing support for education, 
              social welfare, and community empowerment.
            </p>
            <div className="flex space-x-4">
              <a href={data.settings.socials.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-purple-600 transition text-white">
                <Facebook size={20} />
              </a>
              <a href={data.settings.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-purple-600 transition text-white">
                <Instagram size={20} />
              </a>
              <a href={data.settings.socials.youtube} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-purple-600 transition text-white">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="hover:text-purple-400 flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition" />About Us</Link></li>
              <li><Link to="/programs" className="hover:text-purple-400 flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition" />Our Programs</Link></li>
              <li><Link to="/gallery" className="hover:text-purple-400 flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition" />Impact Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-purple-400 flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition" />Latest News</Link></li>
              <li><Link to="/volunteer" className="hover:text-purple-400 flex items-center group"><ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition" />Join as Volunteer</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-purple-500 mt-1 shrink-0" size={18} />
                <span>{data.settings.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-purple-500 shrink-0" size={18} />
                <span>{data.settings.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-purple-500 shrink-0" size={18} />
                <span>{data.settings.email}</span>
              </li>
            </ul>
          </div>

          {/* Registration Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Transparency</h4>
            <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 space-y-4">
              <div>
                <span className="block text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">Registration No.</span>
                <span className="text-slate-300">{data.settings.registrationDetails.regNumber}</span>
              </div>
              <div>
                <span className="block text-slate-500 text-xs uppercase font-bold tracking-widest mb-1">80G Status</span>
                <span className="text-slate-300">{data.settings.registrationDetails.section80G}</span>
              </div>
              <Link to="/donate" className="block w-full py-2 bg-amber-500 hover:bg-amber-600 text-white text-center rounded-lg font-bold transition">
                Donate & Save Tax
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 space-y-4 md:space-y-0">
          <div className="flex flex-col space-y-1">
            <p>© {currentYear} {data.settings.name}. All rights reserved.</p>
            <p className="flex items-center text-slate-600">
              <Code size={14} className="mr-1" /> 
              Designed & Developed by <span className="text-purple-400 font-bold ml-1">Ashutosh Choubey</span>
            </p>
          </div>
          <div className="flex space-x-6">
            <Link to="/legal" className="hover:text-white transition">Privacy Policy</Link>
            <Link to="/legal" className="hover:text-white transition">Terms & Conditions</Link>
            <Link to="/admin/login" className="hover:text-white transition">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
