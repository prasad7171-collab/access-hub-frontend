/**
 * patients.ts — Patient API client using live Backend (PostgreSQL).
 */

export interface PatientRecord {
  id: string;
  // Demographics
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: string;
  ssn_last4: string;
  // Contact
  phone: string;
  email: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  zip: string;
  // Insurance
  insurance_provider: string;
  insurance_plan: string;
  insurance_member_id: string;
  group_number: string;
  // Clinical
  diagnosis_code: string;
  diagnosis_description: string;
  medication_name: string;
  medication_dosage: string;
  prescribing_npi: string;
  prescribing_physician: string;
  // PA Status fields
  patient_name_present: number;
  dob_present: number;
  insurance_id_present: number;
  prescription_present: number;
  lab_results_present: number;
  npi_present: number;
  // Case info
  case_id: string;
  programme_id: string;
  enrollment_date: string;
  status: 'Pending' | 'Active' | 'Approved' | 'Denied' | 'Under Review';
}

import patientsData from './patients_data.json';

/**
 * Fetches all patients from the synced JSON data (from Postgres).
 */
export async function fetchPatients(): Promise<PatientRecord[]> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 600));
  return patientsData as PatientRecord[];
}

/**
 * Fetches a single patient by ID from the synced JSON data.
 */
export async function fetchPatientById(id: string): Promise<PatientRecord | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return (patientsData as PatientRecord[]).find((p) => p.id === id);
}
