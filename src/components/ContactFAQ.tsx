/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FAQS } from '../data/hospitalData';
import { 
  HelpCircle, 
  MapPin, 
  Clock, 
  Mail, 
  ChevronDown, 
  Send, 
  CheckCircle2, 
  Building,
  Activity
} from 'lucide-react';

export const ContactFAQ: React.FC = () => {
  // FAQ accordion active key trackers
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentStatus, setSentStatus] = useState(false);

  const toggleFaqIndex = (key: number) => {
    setOpenFaqIndex(openFaqIndex === key ? null : key);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill out all inquiry lines before submission.");
      return;
    }

    setSentStatus(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSentStatus(false);
    }, 4500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 py-4">
      
      {/* Accordion FAQs Section */}
      <div id="faq" className="lg:col-span-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
            <HelpCircle className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-sans text-white tracking-tight">Clinical Questions FAQ</h3>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              Review typical insurance processing and patient check-in routines.
            </p>
          </div>
        </div>

        {/* Collapsible lists */}
        <div className="space-y-3.5">
          {FAQS.map((item, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div 
                key={index}
                className="bg-slate-900/30 border border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  id={`btn-faq-toggle-${index}`}
                  onClick={() => toggleFaqIndex(index)}
                  className="w-full text-left p-4.5 flex justify-between items-center bg-slate-950/20 hover:bg-slate-950/50 cursor-pointer transition-colors"
                >
                  <span className="text-xs font-semibold text-white font-sans pr-4 leading-normal">
                    {item.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-teal-400' : ''
                  }`} />
                </button>

                {isOpen && (
                  <div className="p-4.5 bg-slate-950/40 border-t border-slate-900 font-sans text-xs text-slate-300 leading-relaxed leading-normal">
                    <span className="inline-block px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-400 font-mono text-[9px] font-medium uppercase mb-2">
                      {item.category}
                    </span>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Central working hours visual guide */}
        <div className="bg-slate-900/30 border border-slate-800/60 rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Building className="w-5 h-5 text-teal-400" />
            <h4 className="text-xs font-mono text-white tracking-widest uppercase">Office hours & Triage schedule</h4>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs font-sans text-slate-300 pt-1">
            <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
              <span className="text-[10px] font-mono text-slate-500 block uppercase">Outpatient Clinics</span>
              <span className="font-semibold text-white block mt-1">Mon - Fri: 8 AM - 6 PM</span>
              <span className="text-slate-400 text-[11px] block mt-0.5">Sat: 9 AM - 1 PM</span>
            </div>

            <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/40">
              <span className="text-[10px] font-mono text-slate-500 block uppercase">Inpatient Visits</span>
              <span className="font-semibold text-white block mt-1">Daily: 11 AM - 8 PM</span>
              <span className="text-slate-400 text-[11px] block mt-0.5">Quiet hours: From 9 PM</span>
            </div>
          </div>
        </div>
      </div>


      {/* Contact Form and Map details representation Column */}
      <div id="contact" className="lg:col-span-6 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
            <Mail className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-sans text-white tracking-tight">Direct Patient Assistance</h3>
            <p className="text-xs text-slate-400 mt-1 font-sans">
              Send our administrative unit a fast inquiry, feedback, or review.
            </p>
          </div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden">
          {sentStatus ? (
            <div className="flex flex-col items-center justify-center py-16 text-center animate-scaleUp">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-4 animate-pulse">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="text-base font-bold font-sans text-white tracking-tight">Your feedback has been sent!</h4>
              <p className="text-xs text-slate-400 mt-2 font-sans max-w-sm leading-relaxed">
                Thank you. Our patient outreach coordinator typically responds within 4 hours. Keep a lookout on your provided email.
              </p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-medium">
                  Your Full Name
                </label>
                <input
                  id="inquiry-input-name"
                  type="text"
                  required
                  placeholder="e.g. Robert Smith"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs px-3.5 py-3 rounded-xl focus:border-teal-500/60 focus:outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-medium">
                  Patient Email *
                </label>
                <input
                  id="inquiry-input-email"
                  type="email"
                  required
                  placeholder="robert.smith@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs px-3.5 py-3 rounded-xl focus:border-teal-500/60 focus:outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5 font-medium">
                  Inquiry Message line *
                </label>
                <textarea
                  id="inquiry-input-msg"
                  required
                  placeholder="Explain your patient query, drug refill list, or feedback about clinical providers in detail..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={500}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs px-3.5 py-2.5 rounded-xl h-24 resize-none focus:border-teal-500/60 focus:outline-none transition-colors font-sans leading-relaxed"
                />
              </div>

              <button
                id="btn-submit-inquiry"
                type="submit"
                className="w-full h-11 bg-slate-950 border border-slate-800 hover:border-teal-500/30 text-teal-400 hover:bg-slate-900 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Dispatch Outreach Message
              </button>
            </form>
          )}
        </div>

        {/* Embedded styled location details block */}
        <div className="bg-slate-900/30 border border-slate-800/60 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 mt-0.5">
              <MapPin className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Clinical Facility Campus</span>
              <strong className="text-white text-xs block font-sans mt-0.5">200 Hope Medical Way, Suite A</strong>
              <span className="text-[11px] text-slate-400 block mt-0.5">San Francisco, CA 94107</span>
            </div>
          </div>
          
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-slate-950 text-slate-200 hover:text-teal-400 border border-slate-800 px-3 py-2 rounded-xl text-[10px] font-mono tracking-wider transition-colors uppercase self-end md:self-auto shrink-0"
          >
            <Activity className="w-3.5 h-3.5" />
            Route Map
          </a>
        </div>

      </div>

    </div>
  );
};
