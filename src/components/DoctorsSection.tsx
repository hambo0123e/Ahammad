/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Doctor } from '../types';
import { DOCTORS } from '../data/hospitalData';
import { Search, Stethoscope, Star, GraduationCap, Calendar, DollarSign, ArrowUpRight } from 'lucide-react';

interface DoctorsSectionProps {
  onBookWithDoctor: (doctorId: string, deptId: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onBookWithDoctor }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const specialties = useMemo(() => {
    const list = new Set(DOCTORS.map((d) => d.specialty));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter & Search Logic
  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
      const matchQuery = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.education.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSpecialty && matchQuery;
    });
  }, [searchQuery, selectedSpecialty]);

  return (
    <div id="doctors" className="py-2.5">
      
      {/* Filters & Control bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-8 pb-6 border-b border-slate-800/60">
        <div>
          <h3 className="text-xl font-bold font-sans text-white tracking-tight">Our Specialists</h3>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Verify credentials, ratings, consult fees, and scheduled shifts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search form bar */}
          <div className="flex items-center rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-1.5 focus-within:border-teal-500/50 transition-all w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 shrink-0 mr-2" />
            <input
              id="doctor-search-input"
              type="text"
              placeholder="Search physicians or schools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-slate-200 placeholder-slate-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Specialty Filter Segment Tablist */}
      <div className="flex gap-2 flex-wrap mb-8">
        {specialties.map((spec) => (
          <button
            id={`tab-specialty-${spec.replace(/\s+/g, '-').toLowerCase()}`}
            key={spec}
            onClick={() => setSelectedSpecialty(spec)}
            className={`px-4.5 py-2 rounded-xl text-xs font-sans tracking-wide transition-all border cursor-pointer select-none ${
              selectedSpecialty === spec
                ? 'bg-teal-500 text-slate-900 border-transparent font-medium shadow-md shadow-teal-500/10'
                : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* Doctors Grid Display */}
      {filteredDoctors.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center bg-slate-900/10 rounded-2xl border border-dashed border-slate-800/85">
          <Stethoscope className="w-10 h-10 text-slate-700 stroke-1 mb-3 animate-pulse" />
          <p className="text-sm text-slate-400 font-sans font-medium">No medical providers match your criteria</p>
          <p className="text-xs text-slate-600 mt-1 font-sans max-w-sm">Try clearing your queries or choosing another clinic track.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredDoctors.map((doc) => {
            // Pick static department match to route ID dynamically
            let deptId = 'cardio';
            if (doc.specialty.includes('Pediatrics')) deptId = 'peds';
            if (doc.specialty.includes('Orthopedics')) deptId = 'ortho';
            if (doc.specialty.includes('Neurology')) deptId = 'neuro';
            if (doc.specialty.includes('Emergency')) deptId = 'emergency';

            return (
              <div 
                id={`doctor-card-${doc.id}`}
                key={doc.id}
                className="bg-slate-900/30 hover:bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 md:p-6 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Avatar Profile Mock Row */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg border select-none ${
                      doc.gender === 'F' 
                        ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                        : 'bg-teal-500/10 text-teal-400 border-teal-500/20'
                    }`}>
                      {doc.name.split(' ').slice(1).map(n => n[0]).join('')}
                    </div>

                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <h4 className="text-sm font-bold text-white font-sans">{doc.name}</h4>
                        <span className="text-[10px] font-mono text-teal-400 font-semibold">{doc.title}</span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-sans block mt-0.5 font-medium">
                        {doc.specialty}
                      </span>
                      <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-amber-400 font-medium">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{doc.rating}</span>
                        <span className="text-slate-500">({doc.reviewsCount} reviews)</span>
                      </div>
                    </div>
                  </div>

                  {/* Body description */}
                  <p className="text-xs text-slate-300 leading-relaxed font-sans mb-5 h-12 overflow-hidden text-ellipsis line-clamp-3">
                    {doc.bio}
                  </p>

                  <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-800/40">
                    {/* Education */}
                    <div className="flex items-center gap-2.5 text-xs text-slate-400">
                      <GraduationCap className="w-4 h-4 text-slate-500 shrink-0" />
                      <span className="font-sans leading-tight text-slate-300 truncate">{doc.education}</span>
                    </div>

                    {/* Schedule */}
                    <div className="flex items-center gap-2.5 text-xs text-slate-400">
                      <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
                      <span className="font-sans leading-tight text-slate-300">
                        Available: {doc.availability.join(', ')}
                      </span>
                    </div>

                    {/* Consulting Fee */}
                    <div className="flex items-center gap-2.5 text-xs text-slate-400">
                      <DollarSign className="w-4 h-4 text-slate-500 shrink-0" />
                      <span className="font-sans leading-tight text-slate-300">
                        Consultation Fee: <strong className="text-white">${doc.fee}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Confirm booking trigger */}
                <button
                  id={`btn-book-doctor-${doc.id}`}
                  onClick={() => onBookWithDoctor(doc.id, deptId)}
                  className="w-full bg-slate-900 border border-slate-800 hover:border-teal-500/30 text-slate-150 hover:text-white hover:bg-slate-850 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Schedule Consultation
                  <ArrowUpRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
