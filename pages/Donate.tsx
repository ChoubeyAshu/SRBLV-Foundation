
import React, { useState } from 'react';
import { useCMS } from '../App';
import { ShieldCheck, Heart, PieChart, Info, CreditCard, Landmark } from 'lucide-react';

const Donate: React.FC = () => {
  const { data } = useCMS();
  const [amount, setAmount] = useState<string>('1000');
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');

  const presets = ['500', '1000', '2500', '5000', '10000'];

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-serif dark:text-white mb-6">Your Contribution Makes an Impact</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            We ensure that 100% of public donations go directly to our field programs. 
            All overhead costs are covered by our core trustees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Donation Form */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border dark:border-slate-700">
              <h2 className="text-2xl font-bold dark:text-white mb-8 flex items-center">
                <Heart className="text-purple-600 mr-2" /> Select Donation Amount
              </h2>

              <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-2xl mb-8 w-fit">
                <button 
                  onClick={() => setFreq('once')}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition ${freq === 'once' ? 'bg-white dark:bg-slate-800 text-purple-600 shadow-sm' : 'text-slate-500'}`}
                >
                  Give Once
                </button>
                <button 
                  onClick={() => setFreq('monthly')}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition ${freq === 'monthly' ? 'bg-white dark:bg-slate-800 text-purple-600 shadow-sm' : 'text-slate-500'}`}
                >
                  Monthly Gift
                </button>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-8">
                {presets.map(p => (
                  <button
                    key={p}
                    onClick={() => setAmount(p)}
                    className={`py-4 rounded-2xl font-bold transition border-2 ${amount === p ? 'border-purple-600 bg-purple-50 dark:bg-purple-900/20 text-purple-600' : 'border-slate-100 dark:border-slate-700 text-slate-500'}`}
                  >
                    ₹{p}
                  </button>
                ))}
              </div>

              <div className="relative mb-10">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">₹</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Other Amount"
                  className="w-full bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-2xl py-5 px-12 text-2xl font-bold focus:outline-none focus:border-purple-600 dark:text-white transition"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button className="flex items-center justify-center space-x-3 py-5 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-bold transition shadow-lg shadow-purple-600/20">
                  <CreditCard />
                  <span>Donate via Cards/UPI</span>
                </button>
                <button className="flex items-center justify-center space-x-3 py-5 bg-slate-900 text-white rounded-2xl font-bold transition hover:bg-black">
                  <Landmark />
                  <span>Net Banking</span>
                </button>
              </div>
            </div>

            {/* Transparency Section */}
            <div className="bg-amber-50 dark:bg-amber-900/10 rounded-3xl p-8 border border-amber-100 dark:border-amber-900/30">
              <h3 className="text-xl font-bold dark:text-white mb-6 flex items-center">
                <PieChart className="text-amber-600 mr-2" /> Where your money goes
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Education & Schools</span>
                  <span className="font-bold dark:text-white">65%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-600 h-full w-[65%]"></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Health & Medical Support</span>
                  <span className="font-bold dark:text-white">20%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[20%]"></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400">Women Empowerment</span>
                  <span className="font-bold dark:text-white">15%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-500 h-full w-[15%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust/Legal Info */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-md border dark:border-slate-700">
              <ShieldCheck className="text-green-500 mb-6" size={48} />
              <h3 className="text-xl font-bold dark:text-white mb-4">Tax Benefits</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                All donations to {data.settings.name} are eligible for tax deduction under Section 80G of the Income Tax Act.
              </p>
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl text-xs font-mono text-slate-500">
                80G NO: {data.settings.registrationDetails.section80G}
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl">
              <Info className="text-amber-400 mb-6" size={32} />
              <h3 className="text-xl font-bold mb-4">Offline Donations</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                If you prefer to donate via Cheque or Direct Bank Transfer:
              </p>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="block text-slate-500 uppercase text-[10px] font-bold">A/C Holder</span>
                  <span className="font-medium text-slate-200">{data.settings.name}</span>
                </div>
                <div>
                  <span className="block text-slate-500 uppercase text-[10px] font-bold">Bank Name</span>
                  <span className="font-medium text-slate-200">State Bank of India</span>
                </div>
                <div>
                  <span className="block text-slate-500 uppercase text-[10px] font-bold">A/C Number</span>
                  <span className="font-medium text-slate-200">XXXX-XXXX-XXXX-9023</span>
                </div>
                <div>
                  <span className="block text-slate-500 uppercase text-[10px] font-bold">IFSC Code</span>
                  <span className="font-medium text-slate-200">SBIN0001234</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
