export interface Programme {
  name: string;
  accredited: boolean;
  durationYears: number;
  careerPaths: string[];
}

export interface College {
  id: string;
  name: string;
  icon: string;
  description: string;
  programmes: Programme[];
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'unread' | 'replied' | 'archived';
}

export interface ApplicationProfile {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  stateOfOrigin: string;
  collegeChoice: string;
  programmeChoice: string;
  jambScore: number;
  waecResults: { subject: string; grade: string }[];
  documentsUploaded: boolean;
  submitted: boolean;
  applicationNumber: string;
  status: 'Pending Review' | 'Documents Under Verification' | 'Admission Offered' | 'Admission Rejected';
}
