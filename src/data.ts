import { College, AdmissionStep } from './types';

export const UNIVERSITY_STATS = [
  { value: "100%", label: "NUC Approved", subtext: "Full accreditation for key courses" },
  { value: "12:1", label: "Student-to-Lecturer Ratio", subtext: "Personalized mentorship" },
  { value: "15+", label: "Modern Laboratories", subtext: "Hands-on practical training" },
  { value: "95%", label: "Career Placement Rate", subtext: "Self-reliant & innovative graduates" },
];

export const TESTIMONIALS = [
  {
    quote: "Venite University's College of Medicine and Health Sciences offers world-class lab facilities. The clinical postings and NUC-accredited Nursing curriculum have prepared me to excel globally.",
    author: "Adesola Adesina",
    role: "Nursing Science, 400 Level",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "In Software Engineering, we don't just study code. We build solutions. The smart classrooms and ICT hub on campus let us collaborate on projects that solve real African challenges.",
    author: "Emmanuel Chidi",
    role: "Software Engineering, 300 Level",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "As a parent, my priority was safety and academic integrity. Venite's serene, peaceful environment in Iloro-Ekiti has allowed my daughter to focus, grow spiritually, and excel academically.",
    author: "Chief (Mrs.) Olufunke Alao",
    role: "Parent (Nursing Science Student)",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  }
];

export const COLLEGES_DATA: College[] = [
  {
    id: "medicine-health",
    name: "College of Medicine & Health Sciences",
    icon: "HeartPulse",
    description: "Nurturing compassionate and professionally competent healthcare practitioners equipped with state-of-the-art laboratory training.",
    programmes: [
      {
        name: "Nursing Science",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Clinical Nurse Specialist", "Nurse Educator", "Public Health Director", "Global Health Consultant"]
      },
      {
        name: "Medical Laboratory Science",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Clinical Laboratory Scientist", "Pathology Researcher", "Diagnostic Specialist", "Quality Control Officer"]
      },
      {
        name: "Public Health",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Epidemiologist", "Health Policy Analyst", "Community Health Advocate", "Global Health Program Manager"]
      },
      {
        name: "Medicine and Surgery",
        accredited: true,
        durationYears: 6,
        careerPaths: ["Medical Practitioner", "Surgeon", "Medical Researcher", "Clinical Academician"]
      }
    ]
  },
  {
    id: "computing-engineering",
    name: "College of Computing, Engineering & Sciences",
    icon: "Cpu",
    description: "Empowering next-generation technologists, scientists, and engineers through innovation-driven software, hardware, and analytical skills.",
    programmes: [
      {
        name: "Computer Science",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Systems Analyst", "IT Project Manager", "Database Administrator", "Tech Entrepreneur"]
      },
      {
        name: "Cyber Security",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Information Security Analyst", "Ethical Hacker", "Security Architect", "Digital Forensics Investigator"]
      },
      {
        name: "Software Engineering",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Full-Stack Developer", "Software Architect", "Mobile App Engineer", "DevOps Engineer"]
      },
      {
        name: "Information Technology",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Network Administrator", "Cloud Engineer", "IT Consultant", "Systems Support Engineer"]
      },
      {
        name: "Biochemistry",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Pharmaceutical Researcher", "Toxicologist", "Clinical Research Associate", "Biotechnologist"]
      },
      {
        name: "Microbiology",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Quality Assurance Officer", "Environmental Microbiologist", "Food Safety Auditor", "Medical Microbiologist"]
      },
      {
        name: "Civil Engineering",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Structural Engineer", "Transportation Planner", "Project Manager", "Geotechnical Engineer"]
      },
      {
        name: "Electrical & Electronic Engineering",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Power Systems Engineer", "Electronics Designer", "Control Systems Specialist", "Telecommunications Engineer"]
      },
      {
        name: "Mechanical Engineering",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Automotive Engineer", "Design Analyst", "HVAC Engineer", "Robotics Integrator"]
      }
    ]
  },
  {
    id: "agriculture",
    name: "College of Agriculture",
    icon: "Sprout",
    description: "Developing innovative agricultural leaders and entrepreneurs utilizing sustainable farming practices and advanced agribusiness methods.",
    programmes: [
      {
        name: "Agricultural Economics",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Agribusiness Consultant", "Farm Manager", "Agricultural Policy Analyst", "Commodity Trader"]
      },
      {
        name: "Animal Science",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Livestock Operations Manager", "Animal Geneticist", "Feed Nutrition Specialist", "Veterinary Consultant"]
      },
      {
        name: "Crop Science",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Agronomist", "Crop Breeder", "Soil Scientist", "Pest Management Consultant"]
      },
      {
        name: "Fisheries and Aquaculture",
        accredited: true,
        durationYears: 5,
        careerPaths: ["Aquaculture Farm Specialist", "Hatchery Manager", "Fishery Biologist", "Aquatic Products Marketer"]
      }
    ]
  },
  {
    id: "arts-social-management",
    name: "College of Arts, Social & Management Sciences",
    icon: "Users",
    description: "Nurturing future dynamic corporate, diplomatic, legal, and communication leaders equipped with critical thinking and leadership skills.",
    programmes: [
      {
        name: "Accounting",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Chartered Accountant", "Financial Auditor", "Tax Consultant", "Forensic Accountant"]
      },
      {
        name: "Business Administration",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Corporate Strategist", "Human Resource Manager", "Operations Director", "Startup Founder"]
      },
      {
        name: "Economics",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Financial Analyst", "Economic Researcher", "Investment Banker", "Market Policy Consultant"]
      },
      {
        name: "Mass Communication",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Broadcast Journalist", "PR Specialist", "Content Director", "Media Communications Lead"]
      },
      {
        name: "Criminology & Security Studies",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Intelligence Analyst", "Security Consultant", "Law Enforcement Administrator", "Risk Assessment Manager"]
      },
      {
        name: "International Relations",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Diplomat", "Foreign Service Officer", "NGO Project Lead", "International Policy Consultant"]
      },
      {
        name: "Political Science",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Policy Analyst", "Political Campaign Specialist", "Public Administrator", "Legislative Assistant"]
      },
      {
        name: "History & International Studies",
        accredited: true,
        durationYears: 4,
        careerPaths: ["Archivist", "Cultural Heritage Officer", "Foreign Analyst", "Strategic Researcher"]
      }
    ]
  }
];

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: 1,
    title: "Admission Portal Visit",
    description: "Navigate to the secure Venite University Admission Portal to register a candidate account.",
    icon: "Globe"
  },
  {
    step: 2,
    title: "Create Admission Profile",
    description: "Provide a valid email address and phone number to verify and configure your unique candidate ID.",
    icon: "UserCheck"
  },
  {
    step: 3,
    title: "Fill Application Form",
    description: "Carefully input personal demographics, select your desired College/Course, and supply academic bio-data.",
    icon: "FileText"
  },
  {
    step: 4,
    title: "Upload Required Credentials",
    description: "Scan and upload credentials (JAMB result slip, WAEC/NECO/GCE results, state origin certificates, and passport photo).",
    icon: "UploadCloud"
  },
  {
    step: 5,
    title: "Submit and Await Offer",
    description: "Review and submit the form. Track application status and download official admission offer letter.",
    icon: "CheckCircle2"
  }
];
