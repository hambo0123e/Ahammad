/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DEPARTMENTS } from './data/hospitalData';
import { Header } from './components/Header';
import { DepartmentCard } from './components/DepartmentCard';
import { DoctorsSection } from './components/DoctorsSection';
import { BookingForm } from './components/BookingForm';
import { ContactFAQ } from './components/ContactFAQ';
import { 
  HeartPulse, 
  ArrowRight, 
  Sparkles, 
  Award, 
  Users, 
  Heart, 
  CheckCircle,
  Clock,
  Shield,
  Stethoscope
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('departments');
  const [preselectedDocId, setPreselectedDocId] = useState('');
  const [preselectedDeptId, setPreselectedDeptId] = useState('');

  // Routing trigger: When a user clicks "Book" anywhere, scroll to form & populate the doctor
  const handleBookWithDoctor = (docId: string, deptId: string) => {
    setPreselectedDocId(docId);
    setPreselectedDeptId(deptId);
    setActiveTab('booking');

    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroBookingClick = () => {
    setActiveTab('booking');
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMeetSpecialistsClick = () => {
    setActiveTab('doctors');
    const doctorsSection = document.getElementById('doctors');
    if (doctorsSection) {
      doctorsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clearPreselections = () => {
    setPreselectedDocId('');
    setPreselectedDeptId('');
  };

  const accolades = [
    { value: '150+', label: 'Board Experts', desc: 'Schooled at Ivy League clinical centers.', icon: <Award className="w-5 h-5 text-teal-400" /> },
    { value: '25+', label: 'Specialty Facilities', desc: 'Equipped with digital trauma triages.', icon: <HeartPulse className="w-5 h-5 text-emerald-400" /> },
    { value: '99.2%', label: 'Rated Satisfaction', desc: 'Compiled by independent health reviews.', icon: <Heart className="w-5 h-5 text-rose-400" /> },
    { value: '24/7', label: 'Primary Response', desc: 'Critical dispatch ambulance lines.', icon: <Clock className="w-5 h-5 text-amber-400" /> }
  ];

  return (
    <div className="min-h-screen bg-[#070d19] text-slate-100 flex flex-col justify-between selection:bg-teal-500/20 selection:text-teal-200 antialiased font-sans">
      
      {/* Top ambient color glows to add professional design variety */}
      <div className="fixed top-0 left-1/4 -translate-x-1/2 w-full max-w-5xl h-[500px] pointer-events-none opacity-20 blur-[130px] rounded-full bg-teal-500/10" />
      <div className="fixed top-[40%] right-0 w-[400px] h-[400px] pointer-events-none opacity-10 blur-[120px] rounded-full bg-emerald-500/10" />

      {/* Structured Hospital Site Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onBookClick={handleHeroBookingClick} 
      />

      {/* Main Content Sections */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 space-y-24 relative z-10">
        
        {/* SECTION 1: Hospital Hero Banner Segment */}
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-[11px] font-semibold tracking-wider uppercase font-mono border border-teal-500/20">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Patient-First Healthcare Certified
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-sans text-white tracking-tight leading-[1.1]">
              Compassionate Care, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400">
                Pioneering Medicine
              </span>
            </h1>

            <p className="text-sm md:text-base text-slate-300 font-sans leading-relaxed max-w-xl">
              Hope Medical Center merges leading research physicians with personal, heartfelt care structures. Offering state-of-the-art diagnostics, 24/7 Level-1 trauma response, and custom private clinics configured around your schedule.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                id="hero-btn-book"
                onClick={handleHeroBookingClick}
                className="bg-teal-500 hover:bg-teal-400 text-slate-900 px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-teal-500/10 cursor-pointer text-center"
              >
                Schedule Consultation
              </button>
              
              <button
                id="hero-btn-doctors"
                onClick={handleMeetSpecialistsClick}
                className="bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 hover:border-slate-700 px-7 py-3 text-xs font-bold tracking-wider uppercase transition-all cursor-pointer text-center"
              >
                Meet Our Specialists
              </button>
            </div>

            {/* Quick badges under CTAs */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 text-xs font-sans text-slate-400 border-t border-slate-900">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Fully Licensed System</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Direct Insurance Bilaterally Processed</span>
              </div>
            </div>
          </div>

          {/* Right hero block: Quick clinical triage summary card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-500/5 rounded-full blur-2xl" />
            
            <div className="mb-6 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono text-slate-500 tracking-wider block uppercase">
                  CENTRAL ADMISSIONS OFFICE
                </span>
                <h3 className="text-base font-bold font-sans text-white mt-0.5">Hope Hospital Triage</h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono tracking-wide uppercase font-semibold">
                Open Now
              </span>
            </div>

            <div className="space-y-4 font-sans text-xs text-slate-300">
              <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/60">
                <div className="flex items-center gap-2 font-mono text-[10px] text-teal-400 font-semibold uppercase">
                  <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping" />
                  General Outpatient Desk
                </div>
                <p className="mt-1 pb-1">Walk-ins undergo rapid triage in under 15 minutes.</p>
                <a href="tel:+15551002000" className="text-[10px] font-mono text-teal-500 hover:underline block mt-1.5">
                  Call Desk: +1 (555) 100-2000
                </a>
              </div>

              <div className="bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/60">
                <div className="flex items-center gap-2 font-mono text-[10px] text-rose-400 font-semibold uppercase">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-ping" />
                  Trauma Response Triage
                </div>
                <p className="mt-1 pb-1">Level-1 direct cardiovascular intervention, open 24 hours.</p>
                <a href="tel:+15559110000" className="text-[10px] font-mono text-rose-400 hover:underline block mt-1.5">
                  Emergency Line: +1 (555) 911-0000
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                Active Staff: 247 on shift
              </span>
              <span>EST. Response: &lt; 3 mins</span>
            </div>
          </div>

        </section>


        {/* SECTION 2: Trust Accolades Highlights */}
        <section id="metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 bg-slate-900/10 p-6 md:p-8 rounded-3xl border border-slate-900">
          {accolades.map((acc, key) => (
            <div key={key} className="p-4 rounded-2xl bg-slate-900/20 border border-slate-900 flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 shrink-0">
                {acc.icon}
              </div>
              <div>
                <dt className="text-lg md:text-xl font-bold font-sans text-white tracking-tight">{acc.value}</dt>
                <dd className="text-xs font-sans text-slate-300 font-medium block mt-0.5">{acc.label}</dd>
                <dd className="text-[10px] font-sans text-slate-500 leading-tight block mt-1">{acc.desc}</dd>
              </div>
            </div>
          ))}
        </section>


        {/* SECTION 3: Clinical Departments Interactive Matrix */}
        <section id="departments" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[11px] font-mono text-teal-400 uppercase tracking-widest font-semibold">
              Medical Specialties
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-sans text-white tracking-tight">
              Clinics Built Cohesively
            </h2>
            <p className="text-xs md:text-sm text-slate-400 font-sans">
              Choose an active department branch below to review core medical procedures, direct assistant numbers, and matched doctor schedules.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {DEPARTMENTS.map((dept) => (
              <DepartmentCard 
                key={dept.id} 
                department={dept} 
                onBookWithDoctor={handleBookWithDoctor}
              />
            ))}
          </div>
        </section>


        {/* SECTION 4: Doctor Finder & Directory Column */}
        <section className="scroll-mt-24">
          <DoctorsSection onBookWithDoctor={handleBookWithDoctor} />
        </section>


        {/* SECTION 5: Scheduler Form & Receipts Backlogs */}
        <section id="booking" className="scroll-mt-24">
          <BookingForm 
            preselectedDoctorId={preselectedDocId}
            preselectedDepartmentId={preselectedDeptId}
            clearPreselections={clearPreselections}
          />
        </section>


        {/* SECTION 6: FAQ & Intake Outreach inquiry Board */}
        <section className="scroll-mt-24">
          <ContactFAQ />
        </section>

      </main>

      {/* Polish design footer block detailing medical credentials */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12 md:py-16 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          <div className="md:col-span-5 space-y-4">
            <span className="text-base font-bold text-white tracking-tight flex items-center gap-2 font-sans">
              <HeartPulse className="w-5 h-5 text-teal-400" />
              Hope Medical Center
            </span>
            <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-sm">
              Certified Level-1 primary trauma recovery facility, recognized worldwide for cardiovascular therapy, child health care networks, and cognitive neurology research operations.
            </p>
            <div className="text-[10px] font-mono text-slate-500 uppercase">
              Established 1994 • San Francisco, CA
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h5 className="text-xs font-mono text-white tracking-widest uppercase">Quick Helpline</h5>
            <ul className="space-y-2 text-xs font-sans text-slate-400">
              <li>Admissions: <a href="tel:+15551002000" className="hover:text-teal-400 transition-colors font-mono font-medium text-slate-300 block mt-0.5">+1 (555) 100-2000</a></li>
              <li>Emergency Desk: <a href="tel:+15559110000" className="hover:text-rose-400 transition-colors font-mono font-medium text-rose-400 block mt-0.5">+1 (555) 911-0000</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h5 className="text-xs font-mono text-white tracking-widest uppercase font-semibold">Hospital Compliance</h5>
            <p className="text-[11px] text-slate-500 leading-normal font-sans">
              All therapeutic options, medical records, and digital diagnostic data comply with the Health Insurance Portability and Accountability Act (HIPAA) requirements. Patient portal data transfers represent locked localized sessions.
            </p>
          </div>

        </div>

        {/* Global legal bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-y-4 text-[10px] font-mono text-slate-600">
          <span>
            © {new Date().getFullYear()} HOPE CLINICAL NETWORKS INC. ALL LEGAL RIGHTS RESERVED.
          </span>
          <div className="flex gap-4">
            <span className="hover:text-slate-400">HIPAA Compliant</span>
            <span>•</span>
            <span className="hover:text-slate-400">Visitor Regulations</span>
            <span>•</span>
            <span className="hover:text-slate-400">Triage Protocols</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
