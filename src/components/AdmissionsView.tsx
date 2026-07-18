import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  User, 
  BookOpen, 
  GraduationCap, 
  ArrowRight, 
  ArrowLeft, 
  RefreshCw, 
  Phone, 
  Mail, 
  MapPin, 
  Check, 
  FileSpreadsheet, 
  IdCard, 
  Award,
  AlertCircle
} from 'lucide-react';
import { COLLEGES_DATA, ADMISSION_STEPS } from '../data';
import { ApplicationProfile } from '../types';

export default function AdmissionsView() {
  const [activeStep, setActiveStep] = useState<number>(0); // Form steps: 0, 1, 2, 3, 4 (Success is 4)
  const [profile, setProfile] = useState<ApplicationProfile | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  
  // Local Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Male',
    stateOfOrigin: 'Ekiti',
    collegeChoice: COLLEGES_DATA[0].id,
    programmeChoice: COLLEGES_DATA[0].programmes[0].name,
    jambScore: 200,
    mathGrade: 'A1',
    englishGrade: 'B2',
    bioGrade: 'C4',
    chemGrade: 'B3',
    physGrade: 'C5',
  });

  // Load existing application from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('venite_admission_profile');
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  // Filter programmes dynamically based on selected College
  const availableProgrammes = COLLEGES_DATA.find(c => c.id === formData.collegeChoice)?.programmes || [];

  useEffect(() => {
    // If college choice changes, update the programme choice to first available in that college
    if (availableProgrammes.length > 0) {
      setFormData(prev => ({ ...prev, programmeChoice: availableProgrammes[0].name }));
    }
  }, [formData.collegeChoice]);

  // Handle Text inputs
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Drag and Drop simulation for credentials
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const simulateFileUpload = (fileNames: string[]) => {
    fileNames.forEach(name => {
      setUploadProgress(prev => ({ ...prev, [name]: 10 }));
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const current = prev[name] || 0;
          if (current >= 100) {
            clearInterval(interval);
            setUploadedFiles(prevFiles => {
              if (!prevFiles.includes(name)) return [...prevFiles, name];
              return prevFiles;
            });
            return { ...prev, [name]: 100 };
          }
          return { ...prev, [name]: current + 30 };
        });
      }, 300);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files) as File[];
    if (files.length > 0) {
      const names = files.map((f: File) => f.name);
      simulateFileUpload(names);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = (e.target.files ? Array.from(e.target.files) : []) as File[];
    if (files.length > 0) {
      const names = files.map((f: File) => f.name);
      simulateFileUpload(names);
    }
  };

  // Step Navigations
  const handleNextStep = () => {
    // Basic validation
    if (activeStep === 0) {
      if (!formData.fullName || !formData.email || !formData.phone) {
        alert("Please complete your full name, email, and phone number.");
        return;
      }
    }
    if (activeStep === 2) {
      if (!formData.jambScore || formData.jambScore < 100) {
        alert("Please enter a valid UTME/JAMB Score.");
        return;
      }
    }
    setActiveStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setActiveStep(prev => prev - 1);
  };

  // Submit Application
  const handleSubmitApplication = () => {
    const appNum = "VU-" + Math.floor(100000 + Math.random() * 900000);
    
    // Determine admission verdict automatically based on score & O'Levels (C6 is pass)
    // WAEC grades can be: A1, B2, B3, C4, C5, C6, D7, E8, F9. O'Level credits mean C6 or above.
    const credits = [formData.mathGrade, formData.englishGrade, formData.bioGrade, formData.chemGrade, formData.physGrade];
    const failedSubjects = credits.filter(g => ['D7', 'E8', 'F9'].includes(g));
    
    let status: 'Pending Review' | 'Documents Under Verification' | 'Admission Offered' | 'Admission Rejected' = 'Pending Review';
    
    if (formData.jambScore >= 180 && failedSubjects.length === 0) {
      status = 'Admission Offered';
    } else if (formData.jambScore >= 160 && failedSubjects.length <= 1) {
      status = 'Documents Under Verification';
    } else if (formData.jambScore < 140 || failedSubjects.length >= 3) {
      status = 'Admission Rejected';
    }

    const newProfile: ApplicationProfile = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      dob: formData.dob || "2008-05-12",
      gender: formData.gender,
      stateOfOrigin: formData.stateOfOrigin,
      collegeChoice: COLLEGES_DATA.find(c => c.id === formData.collegeChoice)?.name || "",
      programmeChoice: formData.programmeChoice,
      jambScore: Number(formData.jambScore),
      waecResults: [
        { subject: 'Mathematics', grade: formData.mathGrade },
        { subject: 'English Language', grade: formData.englishGrade },
        { subject: 'Biology', grade: formData.bioGrade },
        { subject: 'Chemistry', grade: formData.chemGrade },
        { subject: 'Physics', grade: formData.physGrade }
      ],
      documentsUploaded: uploadedFiles.length > 0,
      submitted: true,
      applicationNumber: appNum,
      status: status
    };

    setProfile(newProfile);
    localStorage.setItem('venite_admission_profile', JSON.stringify(newProfile));
    setActiveStep(4);
  };

  const handleResetApplication = () => {
    localStorage.removeItem('venite_admission_profile');
    setProfile(null);
    setActiveStep(0);
    setUploadedFiles([]);
    setUploadProgress({});
  };

  return (
    <div className="overflow-hidden">
      {/* Banner */}
      <section className="relative h-72 md:h-96 bg-brand-blue flex items-center justify-center pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/src/assets/images/venite_admission_portal_1784391141763.jpg"
            alt="Admission Hub"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue to-brand-blue/70" />
        </div>
        <div className="relative text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight"
          >
            Admissions Hub
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-1 bg-brand-gold mx-auto mt-4 rounded-full"
          />
          <p className="text-gray-300 text-sm md:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed">
            Begin your academic journey at Venite University. Register an application profile, supply credentials, and check your admission decision in real-time.
          </p>
        </div>
      </section>

      {/* Guide & Application Form */}
      <section className="py-16 md:py-24 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <AnimatePresence mode="wait">
            {!profile ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Form Progress Indicator (Col-4) */}
                <div className="lg:col-span-4 bg-gray-50 border border-gray-150 p-6 rounded-2xl shadow-sm space-y-6">
                  <h3 className="font-bold text-brand-blue font-display text-lg tracking-tight">Application Progress</h3>
                  
                  <div className="space-y-5">
                    {[
                      { index: 0, title: "Candidate Account", desc: "Your personal details & bio-data" },
                      { index: 1, title: "Academic Programme", desc: "Select target course and college" },
                      { index: 2, title: "Qualifications", desc: "UTME score & O'Level grades" },
                      { index: 3, title: "Document Uploads", desc: "Scan WAEC & JAMB result sheets" }
                    ].map((step) => (
                      <div key={step.index} className="flex items-start space-x-3">
                        <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shrink-0 border-2 transition-all ${
                          activeStep === step.index
                            ? 'bg-brand-blue text-brand-gold border-brand-gold ring-4 ring-brand-blue/10'
                            : activeStep > step.index
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'bg-white text-gray-400 border-gray-200'
                        }`}>
                          {activeStep > step.index ? <Check className="w-4 h-4" /> : step.index + 1}
                        </div>
                        <div>
                          <p className={`font-bold font-display text-xs ${
                            activeStep === step.index ? 'text-brand-blue' : 'text-gray-700'
                          }`}>{step.title}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-200/60 pt-5 text-center text-xs text-gray-400">
                    <p>Venite Admission Portal v2.6</p>
                  </div>
                </div>

                {/* Form Fields (Col-8) */}
                <div className="lg:col-span-8 bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden">
                  
                  {/* Step 1: Candidate Account */}
                  {activeStep === 0 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 md:p-8 space-y-6"
                    >
                      <div>
                        <h3 className="text-xl font-bold font-display text-brand-blue flex items-center space-x-2">
                          <User className="w-5.5 h-5.5 text-brand-gold" />
                          <span>Candidate Account Bio-Data</span>
                        </h3>
                        <p className="text-gray-500 text-xs mt-1">Please fill in your legal details exactly as registered in WAEC or JAMB certificates.</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Full Name</label>
                          <input
                            type="text"
                            name="fullName"
                            placeholder="e.g. Kolawole Adebayo Yusuf"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Email Address</label>
                          <input
                            type="email"
                            name="email"
                            placeholder="e.g. adebayo@gmail.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            placeholder="e.g. +234 812 345 6789"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Date of Birth</label>
                          <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Gender</label>
                          <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">State of Origin</label>
                          <select
                            name="stateOfOrigin"
                            value={formData.stateOfOrigin}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                          >
                            <option value="Ekiti">Ekiti</option>
                            <option value="Lagos">Lagos</option>
                            <option value="Ogun">Ogun</option>
                            <option value="Ondo">Ondo</option>
                            <option value="Osun">Osun</option>
                            <option value="Oyo">Oyo</option>
                            <option value="Kwara">Kwara</option>
                            <option value="Kogi">Kogi</option>
                            <option value="Other">Other State</option>
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Academic Programme Selection */}
                  {activeStep === 1 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 md:p-8 space-y-6"
                    >
                      <div>
                        <h3 className="text-xl font-bold font-display text-brand-blue flex items-center space-x-2">
                          <BookOpen className="w-5.5 h-5.5 text-brand-gold" />
                          <span>Academic Programme Selection</span>
                        </h3>
                        <p className="text-gray-500 text-xs mt-1">Select the College and professional course you wish to study.</p>
                      </div>

                      <div className="space-y-5">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Choose College</label>
                          <select
                            name="collegeChoice"
                            value={formData.collegeChoice}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-blue"
                          >
                            {COLLEGES_DATA.map(c => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">Choose Course / Programme</label>
                          <select
                            name="programmeChoice"
                            value={formData.programmeChoice}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-blue"
                          >
                            {availableProgrammes.map(p => (
                              <option key={p.name} value={p.name}>{p.name}</option>
                            ))}
                          </select>
                        </div>

                        <div className="p-4 rounded-xl bg-blue-50 border border-blue-150 text-xs text-blue-900 leading-relaxed">
                          <strong>Accreditation Check:</strong> The selected programme, <strong>{formData.programmeChoice}</strong>, holds full official accreditation from the National Universities Commission (NUC). Normal study duration is {formData.programmeChoice.includes('Engineering') || formData.programmeChoice.includes('Nursing') || formData.programmeChoice.includes('Laboratory') ? '5' : '4'} academic sessions.
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Academic Qualifications */}
                  {activeStep === 2 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 md:p-8 space-y-6"
                    >
                      <div>
                        <h3 className="text-xl font-bold font-display text-brand-blue flex items-center space-x-2">
                          <FileSpreadsheet className="w-5.5 h-5.5 text-brand-gold" />
                          <span>Academic Qualifications</span>
                        </h3>
                        <p className="text-gray-500 text-xs mt-1">Please enter your UTME score and O'Level credit grades.</p>
                      </div>

                      <div className="space-y-6">
                        <div className="w-1/2 space-y-1.5">
                          <label className="block text-xs font-bold text-gray-700 font-display uppercase">UTME (JAMB) SCORE</label>
                          <input
                            type="number"
                            name="jambScore"
                            min="100"
                            max="400"
                            value={formData.jambScore}
                            onChange={handleInputChange}
                            className="w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold font-bold font-mono"
                          />
                          <p className="text-[10px] text-gray-400">Minimum recommended JAMB score for Venite admissions is 140.</p>
                        </div>

                        <div className="border-t border-gray-100 pt-5">
                          <p className="text-xs font-bold font-display text-gray-900 uppercase mb-3">O'LEVEL RESULT SLIP (WAEC / NECO)</p>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                            {[
                              { label: 'English Lang', name: 'englishGrade' },
                              { label: 'Mathematics', name: 'mathGrade' },
                              { label: 'Biology', name: 'bioGrade' },
                              { label: 'Chemistry', name: 'chemGrade' },
                              { label: 'Physics', name: 'physGrade' }
                            ].map((subj) => (
                              <div key={subj.name} className="space-y-1">
                                <label className="block text-[10px] font-bold text-gray-500 uppercase">{subj.label}</label>
                                <select
                                  name={subj.name}
                                  value={(formData as any)[subj.name]}
                                  onChange={handleInputChange}
                                  className="w-full bg-white text-gray-800 text-xs px-2 py-1.5 rounded border border-gray-200 font-mono"
                                >
                                  {['A1', 'B2', 'B3', 'C4', 'C5', 'C6', 'D7', 'E8', 'F9'].map(g => (
                                    <option key={g} value={g}>{g}</option>
                                  ))}
                                </select>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Document Uploads */}
                  {activeStep === 3 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-6 md:p-8 space-y-6"
                    >
                      <div>
                        <h3 className="text-xl font-bold font-display text-brand-blue flex items-center space-x-2">
                          <UploadCloud className="w-5.5 h-5.5 text-brand-gold" />
                          <span>Credentials Upload</span>
                        </h3>
                        <p className="text-gray-500 text-xs mt-1">Upload scanned copies of WAEC slips, UTME results, and passport photos.</p>
                      </div>

                      {/* Custom Drag Drop Zone */}
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                          dragOver
                            ? 'border-brand-gold bg-brand-blue/5'
                            : 'border-gray-200 hover:border-brand-blue hover:bg-gray-50/50'
                        }`}
                      >
                        <input
                          type="file"
                          id="file-selector"
                          multiple
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <label htmlFor="file-selector" className="cursor-pointer">
                          <UploadCloud className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                          <p className="text-xs font-bold text-gray-800">Drag & drop scanned results here, or <span className="text-brand-blue underline">browse local files</span></p>
                          <p className="text-[10px] text-gray-400 mt-1">Supports PDF, JPG, PNG (Max 5MB each)</p>
                        </label>
                      </div>

                      {/* Upload Progress List */}
                      {Object.keys(uploadProgress).length > 0 && (
                        <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-150">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Upload Queue</p>
                          {Object.keys(uploadProgress).map(name => (
                            <div key={name} className="space-y-1 text-xs">
                              <div className="flex justify-between items-center text-gray-700">
                                <span className="truncate max-w-[80%] font-mono">{name}</span>
                                <span className="font-semibold text-brand-blue">{uploadProgress[name]}%</span>
                              </div>
                              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className="bg-brand-blue h-full transition-all duration-300"
                                  style={{ width: `${uploadProgress[name]}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {uploadedFiles.length > 0 && (
                        <div className="p-4 bg-emerald-50 border border-emerald-150 rounded-xl space-y-1">
                          <p className="text-xs font-bold text-emerald-800 flex items-center space-x-1.5">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Successfully Staged Documents:</span>
                          </p>
                          <ul className="list-disc pl-5 text-[11px] text-emerald-700 font-mono space-y-0.5">
                            {uploadedFiles.map((f, idx) => (
                              <li key={idx}>{f}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Form Action Controls */}
                  <div className="p-4 md:px-8 bg-gray-50 border-t border-gray-150 flex justify-between items-center">
                    <button
                      onClick={handlePrevStep}
                      disabled={activeStep === 0}
                      className={`px-4 py-2 rounded-lg text-xs font-bold font-display flex items-center space-x-1.5 transition-colors cursor-pointer ${
                        activeStep === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>

                    {activeStep < 3 ? (
                      <button
                        onClick={handleNextStep}
                        className="px-5 py-2.5 rounded-lg bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold font-display flex items-center space-x-1.5 transition-colors cursor-pointer"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="w-4 h-4 text-brand-gold" />
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmitApplication}
                        className="px-6 py-2.5 rounded-lg bg-brand-gold hover:bg-brand-gold-dark text-brand-blue text-xs font-bold font-display flex items-center space-x-1.5 transition-colors cursor-pointer shadow-md pulse-button-ring"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Submit Credentials Profile</span>
                      </button>
                    )}
                  </div>

                </div>

              </div>
            ) : (
              /* APPLICATION STATUS TRACKER & SUCCESS VIEW */
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-4xl mx-auto bg-white border border-gray-150 rounded-2xl shadow-xl overflow-hidden"
              >
                {/* Header Banner */}
                <div className="bg-brand-blue text-white p-6 md:p-8 relative border-b-4 border-brand-gold">
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <GraduationCap className="w-6 h-6 text-brand-gold" />
                        <span className="text-xs font-bold tracking-widest text-brand-gold uppercase font-display">Venite Candidate Portal</span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold font-display mt-1">{profile.fullName}</h2>
                      <p className="text-xs text-gray-300 mt-1 font-mono">Registry Reference: {profile.applicationNumber}</p>
                    </div>
                    
                    <button
                      onClick={handleResetApplication}
                      className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-[10px] font-bold font-display tracking-wider uppercase transition self-start md:self-center flex items-center space-x-1 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-brand-gold" />
                      <span>Apply Anew / Log out</span>
                    </button>
                  </div>
                  <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full -mr-8 -mt-8" />
                </div>

                {/* Main Dashboard body */}
                <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                  
                  {/* Status panel (Col-4) */}
                  <div className="md:col-span-4 space-y-6">
                    <div className="bg-gray-50 border border-gray-150 p-5 rounded-xl text-center">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Admission Verdict Status</p>
                      
                      <div className="my-4">
                        {profile.status === 'Admission Offered' && (
                          <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-150 font-bold font-display text-sm">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mr-2 animate-ping" />
                            <span>Admission Offered!</span>
                          </span>
                        )}
                        {profile.status === 'Documents Under Verification' && (
                          <span className="inline-flex items-center px-4 py-2 rounded-full bg-amber-50 text-amber-800 border border-amber-150 font-bold font-display text-sm">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mr-2 animate-pulse" />
                            <span>Verifying Credentials</span>
                          </span>
                        )}
                        {profile.status === 'Pending Review' && (
                          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-800 border border-blue-150 font-bold font-display text-sm">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-2 animate-pulse" />
                            <span>Staged / Stored</span>
                          </span>
                        )}
                        {profile.status === 'Admission Rejected' && (
                          <span className="inline-flex items-center px-4 py-2 rounded-full bg-rose-50 text-rose-800 border border-rose-150 font-bold font-display text-sm">
                            <span className="w-2.5 h-2.5 bg-rose-500 mr-2" />
                            <span>Requirements Unmet</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-500 leading-relaxed font-sans">
                        {profile.status === 'Admission Offered' && "Congratulations! Your credentials meet our high NUC-accredited benchmarks. Print your admission slip below."}
                        {profile.status === 'Documents Under Verification' && "Your O'level/JAMB details are stashed correctly. A registrar will audit the uploaded Waec scans soon."}
                        {profile.status === 'Pending Review' && "Application has been saved locally on your device. Please contact administrative staff."}
                        {profile.status === 'Admission Rejected' && "We regret to inform you that your JAMB score or O'Level credits do not meet the minimum prerequisites. Please review entry requirements."}
                      </p>
                    </div>

                    {/* Applicant details */}
                    <div className="bg-gray-50 border border-gray-150 p-5 rounded-xl space-y-4 text-xs font-sans text-gray-600">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-1.5">Registered Bio-Data</p>
                      <div>
                        <p className="font-bold text-gray-950">Email Address:</p>
                        <p className="truncate font-mono">{profile.email}</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-950">Phone Number:</p>
                        <p className="font-mono">{profile.phone}</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-950">Origin / DOB:</p>
                        <p>{profile.stateOfOrigin} State | {profile.dob}</p>
                      </div>
                    </div>
                  </div>

                  {/* Academic Audit & Offer Letter (Col-8) */}
                  <div className="md:col-span-8 space-y-6">
                    <div className="bg-white border border-gray-200 p-6 rounded-xl space-y-6">
                      <h3 className="font-bold text-brand-blue font-display text-base border-b border-gray-100 pb-3">UTME & O'Level Report Audit</h3>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">UTME (JAMB) Result</p>
                          <div className="p-4 rounded-xl bg-gray-50 border border-gray-150 text-center">
                            <p className="text-2xl font-black font-mono text-brand-blue">{profile.jambScore}</p>
                            <p className="text-[10px] text-gray-500 mt-1 font-semibold">JAMB Score Status: {profile.jambScore >= 180 ? 'PASSED (>=180)' : 'LOW (<180)'}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Target College Choice</p>
                          <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-150 text-xs">
                            <p className="font-bold text-gray-950 truncate">{profile.collegeChoice}</p>
                            <p className="text-brand-blue font-semibold mt-1 font-display text-[10px]">{profile.programmeChoice}</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Verified O'Level Subject Grades</p>
                        <div className="grid grid-cols-5 gap-2 font-mono text-center">
                          {profile.waecResults.map((r) => {
                            const isFailed = ['D7', 'E8', 'F9'].includes(r.grade);
                            return (
                              <div key={r.subject} className="bg-gray-50 border border-gray-150 p-2.5 rounded">
                                <p className="text-[8px] text-gray-400 uppercase truncate font-sans">{r.subject.substring(0, 5)}</p>
                                <p className={`text-sm font-bold mt-1 ${isFailed ? 'text-rose-600' : 'text-emerald-600'}`}>
                                  {r.grade}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Simulating Official Offer Letter Crest */}
                    {profile.status === 'Admission Offered' && (
                      <div className="bg-amber-50/40 border-2 border-brand-gold p-6 rounded-2xl relative shadow-sm font-serif">
                        <div className="text-center space-y-2 border-b border-brand-gold/30 pb-4 mb-4">
                          <img
                            src="/src/assets/images/venite_logo_1784391157170.jpg"
                            alt="Venite crest"
                            className="w-14 h-14 mx-auto rounded-full border border-brand-gold bg-white"
                            referrerPolicy="no-referrer"
                          />
                          <h4 className="text-sm font-black tracking-wider uppercase text-brand-blue">VENITE UNIVERSITY</h4>
                          <p className="text-[9px] uppercase tracking-widest text-gray-500 font-sans -mt-1">OFFICE OF THE REGISTRAR</p>
                        </div>

                        <div className="space-y-3 text-[11px] text-gray-800 leading-relaxed font-sans">
                          <p className="text-[10px] text-right font-mono text-gray-500">Date: July 18, 2026</p>
                          <p>Dear <strong>{profile.fullName}</strong>,</p>
                          <p>
                            We write to officially inform you that you have been offered provisional admission into the <strong>College of {profile.collegeChoice.replace('College of ', '')}</strong> to study for a <strong>Bachelor of Science (B.Sc) / Bachelor of Nursing Science (B.NSc)</strong> degree in <strong>{profile.programmeChoice}</strong>.
                          </p>
                          <p>
                            This offer is subject to the validation of your original credentials (O'Level result sheets and JAMB result slips) upon resumption at the <strong>Iloro-Ekiti campus</strong>.
                          </p>
                          <p className="pt-2 text-[10px] text-gray-500 italic text-center font-bold">
                            "Raising Self-Reliant, Innovative Graduates with Strong Character"
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-brand-gold/20 flex flex-col sm:flex-row justify-between items-center text-xs font-sans text-gray-600 gap-4">
                          <span className="font-mono text-[9px] text-gray-400">VU-ADMISSION-VALID: TRUE</span>
                          <button
                            onClick={() => window.print()}
                            className="px-4 py-2 rounded bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold font-display cursor-pointer shadow flex items-center space-x-1.5"
                          >
                            <span>Print Admission Slip</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {profile.status === 'Documents Under Verification' && (
                      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start space-x-3 text-xs text-amber-900 leading-relaxed">
                        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <strong>Verification Staged:</strong> Your JAMB score ({profile.jambScore}) is satisfactory. However, your waiver requests or O'Level credential uploads must be audited manually by the Office of the Registrar due to borderline grades. You will be contacted via email at <strong>{profile.email}</strong>.
                        </div>
                      </div>
                    )}

                  </div>

                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>
    </div>
  );
}
