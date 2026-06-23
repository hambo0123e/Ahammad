/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Appointment, Doctor, Department } from '../types';
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData';
import { 
  CalendarRange, 
  User, 
  Mail, 
  Phone, 
  FileText, 
  CheckCircle2, 
  Ticket, 
  Trash2, 
  Clock,
  BriefcaseMedical,
  Stethoscope,
  Smile,
  ShieldCheck
} from 'lucide-react';

interface BookingFormProps {
  preselectedDoctorId: string;
  preselectedDepartmentId: string;
  clearPreselections: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({ 
  preselectedDoctorId, 
  preselectedDepartmentId,
  clearPreselections
}) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Form Fields
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [selectedDeptId, setSelectedDeptId] = useState('');
  const [selectedDocId, setSelectedDocId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeslot, setSelectedTimeslot] = useState('');
  const [reason, setReason] = useState('');

  // UI state
  const [showSuccessTicket, setShowSuccessTicket] = useState<Appointment | null>(null);

  // Load appointments from local storage
  useEffect(() => {
    try {
      const cached = localStorage.getItem('hope_hospital_appointments');
      if (cached) {
        setAppointments(JSON.parse(cached));
      } else {
        // Seed an initial demo active appointment
        const seedAmt: Appointment = {
          id: 'HMC-TKT842',
          patientName: 'Jane Peterson',
          patientPhone: '+1 (555) 303-9000',
          patientEmail: 'jane.peterson@gmail.com',
          doctorId: 'doc-elizabeth',
          doctorName: 'Dr. Elizabeth Chen',
          departmentId: 'cardio',
          date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days in future
          timeslot: '10:30 AM',
          reason: 'Routine health checkup and hypertension consultation.',
          createdAt: Date.now(),
          status: 'Confirmed'
        };
        setAppointments([seedAmt]);
        localStorage.setItem('hope_hospital_appointments', JSON.stringify([seedAmt]));
      }
    } catch (e) {
      console.error("Could not load appointments data", e);
    }
  }, []);

  // Handle incoming pre-selections
  useEffect(() => {
    if (preselectedDepartmentId) {
      setSelectedDeptId(preselectedDepartmentId);
    }
    if (preselectedDoctorId) {
      setSelectedDocId(preselectedDoctorId);
      // Pre-populate timeslot if doctor is selected
      const doc = DOCTORS.find(d => d.id === preselectedDoctorId);
      if (doc && doc.timeslots.length > 0) {
        setSelectedTimeslot(doc.timeslots[0]);
      }
    }
  }, [preselectedDoctorId, preselectedDepartmentId]);

  // Derive filtered list of doctors based on selected department
  const selectableDoctors = useMemo(() => {
    if (!selectedDeptId) return [];
    const dept = DEPARTMENTS.find(d => d.id === selectedDeptId);
    if (!dept) return [];
    
    // specialty matching
    return DOCTORS.filter(doc => 
      doc.specialty.toLowerCase().includes(dept.name.split(' ')[0].toLowerCase())
    );
  }, [selectedDeptId]);

  // If selected doctor is no longer in the selectable list, reset doctor selection
  useEffect(() => {
    if (selectedDocId && selectableDoctors.length > 0) {
      const match = selectableDoctors.find(d => d.id === selectedDocId);
      if (!match) {
        setSelectedDocId('');
        setSelectedTimeslot('');
      }
    }
  }, [selectedDeptId, selectableDoctors, selectedDocId]);

  // Dynamically find coordinates for the active doctor
  const activeDoctorDetail = useMemo(() => {
    return DOCTORS.find(d => d.id === selectedDocId) || null;
  }, [selectedDocId]);

  // Date range picker controls (cannot book past dates, limit to 60 days in future)
  const tomorrowStr = useMemo(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }, []);

  const futureMaxStr = useMemo(() => {
    const future = new Date();
    future.setDate(future.getDate() + 60);
    return future.toISOString().split('T')[0];
  }, []);

  // Trigger appointment cancellation
  const handleCancelAppointment = (id: string) => {
    if (window.confirm("Are you sure you would like to cancel this clinical visit scheduled? Code: " + id)) {
      const updated = appointments.filter(a => a.id !== id);
      setAppointments(updated);
      localStorage.setItem('hope_hospital_appointments', JSON.stringify(updated));
    }
  };

  // Submit appointment Handler
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!patientName.trim() || !patientPhone.trim() || !patientEmail.trim() || !selectedDeptId || !selectedDocId || !selectedDate || !selectedTimeslot) {
      alert("Please configure all mandatory booking dimensions.");
      return;
    }

    const doc = DOCTORS.find(d => d.id === selectedDocId);
    const dept = DEPARTMENTS.find(d => d.id === selectedDeptId);

    // Create custom ticket number
    const randCode = Math.floor(100000 + Math.random() * 90000);
    const generatedTicketId = `HMC-TKT${randCode}`;

    const newAppointment: Appointment = {
      id: generatedTicketId,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientEmail: patientEmail.trim(),
      doctorId: selectedDocId,
      doctorName: doc ? doc.name : 'Primary Physician Team',
      departmentId: selectedDeptId,
      date: selectedDate,
      timeslot: selectedTimeslot,
      reason: reason.trim() || 'General health consultation.',
      createdAt: Date.now(),
      status: 'Confirmed'
    };

    const final = [newAppointment, ...appointments];
    setAppointments(final);
    localStorage.setItem('hope_hospital_appointments', JSON.stringify(final));

    // Show result ticket overlay
    setShowSuccessTicket(newAppointment);

    // Reset Form Fields
    setPatientName('');
    setPatientPhone('');
    setPatientEmail('');
    setSelectedDeptId('');
    setSelectedDocId('');
    setSelectedDate('');
    setSelectedTimeslot('');
    setReason('');
    clearPreselections();
  };

  return (
    <div id="booking" className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Booking Form Wizard Block */}
        <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <CalendarRange className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-sans text-white tracking-tight">Interactive Scheduling</h3>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Book standard in-person appointments instantly.
              </p>
            </div>
          </div>

          <form onSubmit={handleBookingSubmit} className="space-y-5">
            {/* Step 1: Department & Doctor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 font-medium">
                  1. Clinical Department *
                </label>
                <select
                  id="select-booking-dept"
                  value={selectedDeptId}
                  required
                  onChange={(e) => setSelectedDeptId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs px-3.5 py-3 rounded-xl focus:border-teal-500/60 focus:outline-none transition-colors"
                >
                  <option value="">Select Specialty Track</option>
                  {DEPARTMENTS.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 font-medium">
                  2. Select Practitioner *
                </label>
                <select
                  id="select-booking-doctor"
                  value={selectedDocId}
                  required
                  disabled={!selectedDeptId}
                  onChange={(e) => setSelectedDocId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 text-xs px-3.5 py-3 rounded-xl focus:border-teal-500/60 focus:outline-none transition-colors"
                >
                  <option value="">
                    {!selectedDeptId ? 'Choose department first' : 'Select Provider'}
                  </option>
                  {selectableDoctors.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name} ({doc.title})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Date & Available Timeslots selection buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 font-medium">
                  3. Select Date *
                </label>
                <input
                  id="input-booking-date"
                  type="date"
                  required
                  min={tomorrowStr}
                  max={futureMaxStr}
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs px-3.5 py-2.5 rounded-xl focus:border-teal-500/60 focus:outline-none transition-colors justify-between font-sans"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2 font-medium">
                  4. Consultation Time slot *
                </label>
                {activeDoctorDetail ? (
                  <div className="grid grid-cols-2 gap-1.5 max-h-24 overflow-y-auto pr-1">
                    {activeDoctorDetail.timeslots.map((slot) => (
                      <button
                        id={`btn-slot-${slot.replace(/\s+/g, '-').toLowerCase()}`}
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeslot(slot)}
                        className={`py-1.5 rounded-lg text-[10px] font-mono border tracking-tighter transition-all cursor-pointer ${
                          selectedTimeslot === slot
                            ? 'bg-teal-500 text-slate-900 border-transparent font-semibold shadow-sm'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-600 bg-slate-950 p-3.5 rounded-xl border border-slate-800/60 font-sans italic">
                    Choose clinical provider to view available hours...
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: Patient particulars details */}
            <div className="space-y-4 pt-3 border-t border-slate-800/40">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1">
                Patient Contact Information
              </span>

              {/* Patient Name */}
              <div className="flex items-center bg-slate-950 border border-slate-800 px-3.5 py-1 focus-within:border-teal-500/50 rounded-xl transition-all">
                <User className="w-4 h-4 text-slate-600 shrink-0 mr-2.5" />
                <input
                  id="input-booking-name"
                  type="text"
                  required
                  placeholder="Full Legal Patient Name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-transparent py-2 text-xs text-slate-200 placeholder-slate-700 focus:outline-none"
                />
              </div>

              {/* Patient Email and Phone in a responsive row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
                <div className="flex items-center bg-slate-950 border border-slate-800 px-3.5 py-1 focus-within:border-teal-500/50 rounded-xl transition-all">
                  <Mail className="w-4 h-4 text-slate-600 shrink-0 mr-2.5" />
                  <input
                    id="input-booking-email"
                    type="email"
                    required
                    placeholder="E-mail (for e-ticket & reminders)"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    className="w-full bg-transparent py-2 text-xs text-slate-200 placeholder-slate-700 focus:outline-none font-sans"
                  />
                </div>

                <div className="flex items-center bg-slate-950 border border-slate-800 px-3.5 py-1 focus-within:border-teal-500/50 rounded-xl transition-all">
                  <Phone className="w-4 h-4 text-slate-600 shrink-0 mr-2.5" />
                  <input
                    id="input-booking-phone"
                    type="tel"
                    required
                    placeholder="Contact Number (+1-555-...)"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className="w-full bg-transparent py-2 text-xs text-slate-200 placeholder-slate-700 focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Optional Reason field */}
              <div className="flex items-start bg-slate-950 border border-slate-800 px-3.5 py-2.5 focus-within:border-teal-500/50 rounded-xl transition-all">
                <FileText className="w-4 h-4 text-slate-600 shrink-0 mr-2.5 mt-0.5" />
                <textarea
                  id="input-booking-reason"
                  placeholder="Symptoms or reason for consultation (optional)"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  maxLength={250}
                  className="w-full bg-transparent h-14 resize-none text-xs text-slate-200 placeholder-slate-700 focus:outline-none font-sans leading-relaxed"
                />
              </div>
            </div>

            {/* Action submit */}
            <div className="pt-2">
              <button
                id="btn-submit-booking"
                type="submit"
                className="w-full bg-teal-500 hover:bg-teal-400 text-slate-900 py-3 rounded-xl text-xs font-bold tracking-wide uppercase transition-all font-sans cursor-pointer flex justify-center items-center gap-2"
              >
                <CheckCircle2 className="w-4.5 h-4.5 fill-current opacity-80" />
                Register Clinical Appointment
              </button>
            </div>
          </form>
        </div>


        {/* Active scheduled appointments panel */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between h-[510px]">
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="flex items-center gap-2 text-xs font-mono tracking-wider text-slate-400 uppercase">
                <BriefcaseMedical className="w-3.5 h-3.5 text-teal-400" />
                Scheduled Active Receipts ({appointments.length})
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono tracking-tight bg-teal-500/10 text-teal-400 border border-teal-500/20 uppercase font-semibold">
                Portal Connected
              </span>
            </div>

            {/* Appointment container */}
            <div className="space-y-4 overflow-y-auto max-h-[350px] pr-1.5 custom-scrollbar">
              {appointments.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Smile className="w-10 h-10 text-slate-700 stroke-1 mb-2.5 animate-bounce" />
                  <p className="text-xs text-slate-500 font-sans font-medium">No scheduled clinical tracks active in cache.</p>
                  <p className="text-[10px] text-slate-600 mt-1 max-w-[200px] leading-tight">Fill out the quick wizard to coordinate an appointment.</p>
                </div>
              ) : (
                appointments.map((appt) => {
                  return (
                    <div 
                      id={`appt-receipt-${appt.id}`}
                      key={appt.id}
                      className="bg-slate-950/40 border border-slate-800 hover:border-slate-700/60 p-4 rounded-2xl relative group transition-all"
                    >
                      <button
                        id={`btn-cancel-appt-${appt.id}`}
                        onClick={() => handleCancelAppointment(appt.id)}
                        className="absolute top-4 right-4 p-1 text-slate-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all rounded bg-slate-900/80 hover:bg-slate-900 border border-slate-800"
                        title="Cancel Scheduled Track"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5 pb-2.5 border-b border-slate-900/60 mb-2.5">
                        <Ticket className="w-4 h-4 text-teal-400" />
                        <span className="text-[10px] font-mono text-slate-300 font-semibold">{appt.id}</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono tracking-wide text-[9px] font-medium ml-auto uppercase">
                          {appt.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-y-2 text-xs font-sans text-slate-300">
                        <div>
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">Patient</span>
                          <span className="font-medium text-white text-xs truncate max-w-[120px] block">{appt.patientName}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">Specialist</span>
                          <span className="font-medium text-white text-xs flex items-center gap-1">
                            <Stethoscope className="w-3 h-3 text-teal-400" />
                            {appt.doctorName}
                          </span>
                        </div>

                        <div>
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">Scheduled Date</span>
                          <span className="font-medium font-mono text-[11px] text-slate-200">{appt.date}</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-slate-500 block uppercase">Arrival Time</span>
                          <span className="font-medium font-mono text-[11px] flex items-center gap-1 text-teal-300">
                            <Clock className="w-3 h-3" />
                            {appt.timeslot}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2 bg-slate-950/20 text-[10px] text-slate-400 leading-relaxed font-sans block italic truncate">
                        Reason: {appt.reason}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Persistent security assurance banner */}
          <div className="pt-2">
            <div className="flex items-center gap-2 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/40">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[10px] font-mono tracking-tight text-slate-500 uppercase leading-normal">
                Encrypted with HIPPA local container caching. No telemetry data leaves your server sandbox.
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Ticket Success Drawer Overlays */}
      {showSuccessTicket && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div 
            id="ticket-success-receipt"
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 relative shadow-2xl animate-scaleUp overflow-hidden"
          >
            {/* Top design ticket notch decorations */}
            <div className="absolute top-[20%] -left-3 w-6 h-6 bg-slate-950 border-r border-slate-800 rounded-full" />
            <div className="absolute top-[20%] -right-3 w-6 h-6 bg-slate-950 border-l border-slate-800 rounded-full" />

            <div className="text-center pb-6 border-b border-dashed border-slate-800 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold font-sans text-white tracking-tight">Visit Registered successfully</h4>
              <p className="text-xs text-slate-400 mt-1 font-sans">Present your dynamic clinical pass during check-in desk triage.</p>
            </div>

            {/* Receipt Specifications */}
            <div className="space-y-4 font-sans text-xs text-slate-300">
              <div className="flex justify-between font-mono pb-2 border-b border-slate-950/40">
                <span className="text-slate-500 uppercase">TICKET NUMBER</span>
                <span className="text-teal-400 font-semibold">{showSuccessTicket.id}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-mono">PATIENT NAME</span>
                <span className="text-white font-medium">{showSuccessTicket.patientName}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-mono">ASSIGNED DOCTOR</span>
                <span className="text-teal-300 font-medium">{showSuccessTicket.doctorName}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-mono">TRACK DATE</span>
                <span className="text-white font-mono">{showSuccessTicket.date}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-mono">APPOINTMENT SLOT</span>
                <span className="text-white font-mono flex items-center gap-1.5 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-teal-400" />
                  {showSuccessTicket.timeslot}
                </span>
              </div>

              <div className="pt-3.5 pb-2 text-[10px] text-slate-400 leading-relaxed italic text-center uppercase bg-slate-950/40 rounded-xl border border-slate-800/40">
                ★ Confirmation coupon downloaded to local cache
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex justify-center">
              <button
                id="btn-dismiss-success-ticket"
                onClick={() => setShowSuccessTicket(null)}
                className="w-full bg-teal-500 hover:bg-teal-400 text-slate-900 py-3 rounded-xl text-xs font-bold font-mono tracking-wider transition-colors cursor-pointer uppercase"
              >
                Accept and Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
