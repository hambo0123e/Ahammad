/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Department, Doctor, FAQItem } from '../types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardio',
    name: 'Cardiology',
    shortDescription: 'Advanced cardiac therapy, heart monitors, and precision vascular surgery.',
    detailedDescription: 'Our Cardiology Division is a state-of-the-art center recognized globally for pioneer clinical work and compassionate, individualized patient wellness tracking. We operate premier cardiac catheterization labs, vascular rehabilitation centers, and routine checkup protocols.',
    iconName: 'HeartPulse',
    services: ['Electrocardiograms (ECG)', 'Stent Implantation', 'Heart Failure Management', 'Hypertension Screenings'],
    bedCapacity: '48 Private Suites',
    emergencyPhone: '+1 (555) 700-1100'
  },
  {
    id: 'peds',
    name: 'Pediatrics & Child Care',
    shortDescription: 'Gentle medical care, infant wellness, and specialized juvenile physical therapies.',
    detailedDescription: 'Hope Pediatrics delivers loving, comprehensive, child-centric medical, surgical, and wellness options. From newborn checkups to growth monitoring, vaccinations, and pediatric trauma cases, our environment is meticulously styled to look warm, friendly, and non-intimidating.',
    iconName: 'Baby',
    services: ['Immunization Schedules', 'Well-Child Checkups', 'Pediatric Asthma Care', 'Developmental Milestone Evaluations'],
    bedCapacity: '35 Family Rooms',
    emergencyPhone: '+1 (555) 700-1122'
  },
  {
    id: 'ortho',
    name: 'Orthopedics & Spine',
    shortDescription: 'Joint rehabilitation, minimally invasive keyhole surgeries, and athletic recovery plans.',
    detailedDescription: 'The Orthopedic Spine & Joint facility features dedicated surgeons and physical therapists aimed at restoring pain-free fluid motion. We leverage the latest in computer-assisted arthroscopic joint replacement, spine therapies, and rapid-recovery sports physical medicine.',
    iconName: 'Activity',
    services: ['Arthroscopic Knee Surgery', 'Total Hip Replacement', 'Spine Rehabilitation', 'Sports Injury Physical Therapy'],
    bedCapacity: '40 Rehab Beds',
    emergencyPhone: '+1 (555) 700-1133'
  },
  {
    id: 'neuro',
    name: 'Neurology & Brain Science',
    shortDescription: 'Cognitive checkups, advanced EEG testing, and complex nervous system treatments.',
    detailedDescription: 'Our Brain Science clinic handles complex diagnostic profiles regarding neuromuscular pain, pediatric epilepsy, sleep disorders, tremors, stroke interventions, and memory tracking. Our advanced EEG and neuro-imaging suites offer unparalleled sensory diagnostics.',
    iconName: 'Brain',
    services: ['EEG & Sleep Disorder Assays', 'Stroke Preventive Care', 'Migraine & Headache Therapy', 'Neuropathy Management'],
    bedCapacity: '25 ICU Beds',
    emergencyPhone: '+1 (555) 700-1144'
  },
  {
    id: 'emergency',
    name: 'Emergency Medicine',
    shortDescription: 'Level 1 response unit with immediate triage assistance working 24/7/365 to preserve lives.',
    detailedDescription: 'A certified Level-1 primary trauma recovery station with multiple ambulance entry points, triage labs, instant digital radiography, and trauma specialists sitting waiting to intervene at the split of a second. High efficiency, absolute priority.',
    iconName: 'ShieldAlert',
    services: ['Critical Trauma Triage', 'Ambulance Evacuation Systems', 'Poison & Toxicological Assays', 'Post-Op Observation Suites'],
    bedCapacity: '15 High-Acute Bays',
    emergencyPhone: '+1 (555) 911-0000'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-elizabeth',
    name: 'Dr. Elizabeth Chen',
    title: 'MD, FACC',
    specialty: 'Cardiology',
    rating: 4.9,
    reviewsCount: 142,
    experienceYears: 16,
    education: 'Harvard Medical School',
    availability: ['Monday', 'Wednesday', 'Friday'],
    timeslots: ['09:00 AM', '10:30 AM', '02:00 PM', '03:30 PM'],
    gender: 'F',
    fee: 150,
    bio: 'Specializing in preventive cardiology and complex coronary interventions with a focus on holistic vascular health.'
  },
  {
    id: 'doc-marcus',
    name: 'Dr. Marcus Vance',
    title: 'MD, FAAP',
    specialty: 'Pediatrics & Child Care',
    rating: 4.8,
    reviewsCount: 218,
    experienceYears: 12,
    education: 'Johns Hopkins School of Medicine',
    availability: ['Tuesday', 'Wednesday', 'Thursday'],
    timeslots: ['08:30 AM', '10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM'],
    gender: 'M',
    fee: 110,
    bio: 'Dedicated to comforting infant care, progressive childhood asthma solutions, and developmental wellness tracking.'
  },
  {
    id: 'doc-sarah',
    name: 'Dr. Sarah Jenkins',
    title: 'MD, FAAOS',
    specialty: 'Orthopedics & Spine',
    rating: 4.95,
    reviewsCount: 185,
    experienceYears: 18,
    education: 'Stanford University (Orthopedic Residency)',
    availability: ['Monday', 'Tuesday', 'Thursday'],
    timeslots: ['10:00 AM', '11:30 AM', '02:30 PM', '04:00 PM'],
    gender: 'F',
    fee: 160,
    bio: 'A pioneer leader in minimally invasive reconstructive knee and shoulder arthroscopy, working often with high-performance athletes.'
  },
  {
    id: 'doc-robert',
    name: 'Dr. Robert Kim',
    title: 'MD, PhD',
    specialty: 'Neurology & Brain Science',
    rating: 4.75,
    reviewsCount: 96,
    experienceYears: 14,
    education: 'UCSF School of Medicine',
    availability: ['Wednesday', 'Thursday', 'Friday'],
    timeslots: ['09:30 AM', '11:00 AM', '01:00 PM', '03:30 PM'],
    gender: 'M',
    fee: 180,
    bio: 'Concurrently conducts advanced neurology trials. Expert in complex seizure profiles, migraine preventative therapy, and nerve conduction assays.'
  },
  {
    id: 'doc-angela',
    name: 'Dr. Angela Martinez',
    title: 'MD, FACEP',
    specialty: 'Emergency Medicine',
    rating: 4.9,
    reviewsCount: 310,
    experienceYears: 11,
    education: 'Yale School of Medicine',
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    timeslots: ['07:00 AM', '09:00 AM', '01:00 PM', '03:00 PM'],
    gender: 'F',
    fee: 140,
    bio: 'Trained to direct rapid critical triage decisions in high-intensity moments. Committed to smooth pre-hospital communication lines.'
  },
  {
    id: 'doc-david',
    name: 'Dr. David Foster',
    title: 'MD, FACC',
    specialty: 'Cardiology',
    rating: 4.85,
    reviewsCount: 125,
    experienceYears: 15,
    education: 'Columbia University College of Physicians',
    availability: ['Tuesday', 'Thursday'],
    timeslots: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'],
    gender: 'M',
    fee: 150,
    bio: 'Expert in adult echocardiology, cardiac pacing device implants, and clinical diagnosis of complex structural valve defects.'
  }
];

export const FAQS: FAQItem[] = [
  {
    category: 'Appointments',
    question: 'How do I reschedule or cancel my appointment?',
    answer: 'You can reschedule or cancel an appointment up to 24 hours beforehand. Use the dashboard check-in system or call our Central Scheduling desk directly at +1 (555) 100-2000.'
  },
  {
    category: 'Billing',
    question: 'What health insurances are processed by Hope Medical?',
    answer: 'We accept most major plans, including BlueCross BlueShield, Aetna, Cigna, UnitedHealthcare, Medicare, and regional state programs. Please upload your insurance credentials during registration or check-in.'
  },
  {
    category: 'Visitor Policy',
    question: 'Are there set visitor hours in the clinical suites?',
    answer: 'General visitation operates daily from 8:00 AM to 8:00 PM. In high-care suites (ICU/Cardiology rehab), visits are limited to immediate relatives with short 30-minute intervals.'
  },
  {
    category: 'Medical Records',
    question: 'Can I access test results or doctor letters online?',
    answer: 'Yes! All laboratory sheets, pharmacy prescriptions, and diagnostic scan writeups automatically download to our secure client patient portal within 12 to 24 hours of clinical validation.'
  }
];
