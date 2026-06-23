/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Department, Doctor } from '../types';
import { 
  HeartPulse, 
  Baby, 
  Activity, 
  Brain, 
  ShieldAlert, 
  X, 
  ArrowRight, 
  Bed, 
  PhoneCall, 
  CheckCircle,
  CalendarDays
} from 'lucide-react';
import { DOCTORS } from '../data/hospitalData';

interface DepartmentCardProps {
  department: Department;
  onBookWithDoctor: (doctorId: string, deptId: string) => void;
}

export const DepartmentCard: React.FC<DepartmentCardProps> = ({ department, onBookWithDoctor }) => {
  const [modalOpen, setModalOpen] = useState(false);

  // Match icon classes cleanly
  const renderIcon = () => {
    const iconProps = { className: "w-8 h-8 text-teal-400 group-hover:scale-110 transition-transform duration-300" };
    switch (department.iconName) {
      case 'HeartPulse': return <HeartPulse {...iconProps} />;
      case 'Baby': return <Baby {...iconProps} />;
      case 'Activity': return <Activity {...iconProps} />;
      case 'Brain': return <Brain {...iconProps} />;
      case 'ShieldAlert': return <ShieldAlert {...iconProps} />;
      default: return <HeartPulse {...iconProps} />;
    }
  };

  // Find doctors matching this department
  const specialists = DOCTORS.filter(d => d.specialty.toLowerCase().includes(department.name.split(' ')[0].toLowerCase()));

  return (
    <>
      {/* Short Card presentation */}
      <div 
        id={`dept-card-${department.id}`}
        onClick={() => setModalOpen(true)}
        className="group relative bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800 hover:border-teal-500/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between h-72 cursor-pointer shadow-md hover:shadow-teal-980/5"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          {renderIcon()}
        </div>

        <div>
          <div className="mb-4 inline-flex p-3 rounded-xl bg-teal-500/5 group-hover:bg-teal-500/10 border border-teal-500/10 group-hover:border-teal-500/20 transition-all">
            {renderIcon()}
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-teal-400 font-sans transition-colors">
            {department.name}
          </h3>
          <p className="text-xs text-slate-400 mt-2.5 font-sans leading-relaxed">
            {department.shortDescription}
          </p>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-mono tracking-wider text-teal-400 font-medium pt-4 uppercase border-t border-slate-800/40 group-hover:text-teal-300 transition-colors">
          Explore Services
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
        </div>
      </div>

      {/* Detail Modal Overlay */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div 
            id={`dept-modal-${department.id}`}
            className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 relative shadow-2xl animate-scaleUp overflow-hidden max-h-[90vh] flex flex-col justify-between"
          >
            {/* Top glowing ambient accent */}
            <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500" />

            {/* Scrollable content container */}
            <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
              {/* Modal Head */}
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-400/20 text-teal-400">
                    {renderIcon()}
                  </div>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold font-sans text-white tracking-tight">
                      {department.name} Services
                    </h2>
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block mt-0.5">
                      DEPARTMENT OVERVIEW
                    </span>
                  </div>
                </div>
                
                <button
                  id={`btn-close-dept-${department.id}`}
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Department Bio and Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 border-b border-slate-800/60 pb-6">
                <div className="md:col-span-8">
                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans mb-4">
                    {department.detailedDescription}
                  </p>
                  
                  {/* Services bullet list */}
                  <div className="space-y-2 mt-4">
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block mb-2">
                      Core Clinic Treatments
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {department.services.map((srv, key) => (
                        <div key={key} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/80">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                          <span className="font-sans leading-tight">{srv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sidebar details */}
                <div className="md:col-span-4 bg-slate-950/60 rounded-2xl border border-slate-800/80 p-4 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block pb-1">
                      SUITE DETAILS
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <Bed className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-slate-200 font-sans font-medium">{department.bedCapacity}</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-800/60 pt-3">
                    <span className="text-[10px] font-mono text-slate-400 block pb-1">
                      DIRECT ASSIST PHONE
                    </span>
                    <a 
                      href={`tel:${department.emergencyPhone}`} 
                      className="flex items-center gap-2 mt-1 text-xs text-rose-400 hover:text-rose-300 font-mono transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      {department.emergencyPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Specialists display matches */}
              <div>
                <h4 className="text-xs font-mono text-slate-400 tracking-wider uppercase mb-3">
                  Match Specialist Providers ({specialists.length})
                </h4>
                
                {specialists.length === 0 ? (
                  <p className="text-xs text-slate-500 font-sans italic">No primary practitioners currently listed.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {specialists.map((doc) => (
                      <div 
                        key={doc.id}
                        className="bg-slate-950/30 p-4 rounded-xl border border-slate-800/60 hover:border-slate-700 transition-all duration-300 flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <h5 className="text-xs font-semibold text-white font-sans">{doc.name}</h5>
                            <span className="text-[10px] font-mono text-teal-500">{doc.title}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1 font-sans">{doc.education}</p>
                          <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-slate-500">
                            <span>★ {doc.rating}</span>
                            <span>•</span>
                            <span>{doc.experienceYears} Years Exp</span>
                          </div>
                        </div>

                        <button
                          id={`btn-modal-book-doc-${doc.id}`}
                          onClick={() => {
                            setModalOpen(false);
                            onBookWithDoctor(doc.id, department.id);
                          }}
                          className="bg-teal-500/10 hover:bg-teal-500 text-teal-400 hover:text-slate-950 p-2 rounded-xl transition-all border border-teal-500/10 flex items-center gap-1.5 text-[11px] font-mono cursor-pointer"
                        >
                          <CalendarDays className="w-3.5 h-3.5" />
                          Book
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Foot */}
            <div className="mt-8 pt-4 border-t border-slate-800/70 flex justify-end">
              <button
                id={`btn-modal-dismiss-dept-${department.id}`}
                onClick={() => setModalOpen(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer uppercase font-mono tracking-wider"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
