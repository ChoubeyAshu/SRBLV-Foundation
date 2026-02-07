
import React from 'react';
import { useCMS } from '../App';

const Legal: React.FC = () => {
  const { data } = useCMS();
  return (
    <div className="py-24 px-4 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold font-serif mb-12 dark:text-white text-center">Legal & Compliance</h1>
      
      <div className="space-y-12 prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
        <section>
          <h2 className="text-2xl font-bold dark:text-white mb-4">Privacy Policy</h2>
          <p>
            At {data.settings.name}, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information when you visit our website or donate to our cause.
          </p>
          <p>
            We collect personal information such as your name, email address, and payment details only when voluntarily provided by you. This information is used solely for processing donations and sending updates about our programs.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold dark:text-white mb-4">Terms & Conditions</h2>
          <p>
            By accessing this website, you agree to be bound by these Terms and Conditions. The content on this site is for information purposes only. Unauthorized use of this website may give rise to a claim for damages.
          </p>
        </section>

        <section className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border dark:border-slate-700">
          <h2 className="text-2xl font-bold dark:text-white mb-4">NGO Registration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <span className="block text-xs font-bold uppercase text-slate-400 mb-2">Registration ID</span>
              <span className="font-mono text-lg text-purple-600">{data.settings.registrationDetails.regNumber}</span>
            </div>
            <div>
              <span className="block text-xs font-bold uppercase text-slate-400 mb-2">80G Registration</span>
              <span className="font-mono text-lg text-amber-500">{data.settings.registrationDetails.section80G}</span>
            </div>
            <div className="md:col-span-2">
              <span className="block text-xs font-bold uppercase text-slate-400 mb-2">12A Registration</span>
              <span className="font-mono text-lg text-teal-600">{data.settings.registrationDetails.section12A}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Legal;
