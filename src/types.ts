/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  education: string;
  availability: string[]; // e.g. ["Mon", "Wed", "Fri"]
  timeslots: string[]; // e.g. ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"]
  gender: 'M' | 'F';
  fee: number;
  bio: string;
}

export interface Department {
  id: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  iconName: string; // lucide class reference key
  services: string[];
  bedCapacity: string;
  emergencyPhone: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  doctorId: string;
  doctorName: string;
  departmentId: string;
  date: string;
  timeslot: string;
  reason: string;
  createdAt: number;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Canceled';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
