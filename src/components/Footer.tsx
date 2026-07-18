import React, { useState } from 'react';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  X as CloseIcon, 
  BookOpen, 
  DollarSign, 
  HelpCircle,
  GraduationCap
} from 'lucide-react';

// Custom X icon for Twitter/X
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const [modalType, setModalType] = useState<'requirements' | 'tuition' | 'faqs' | null>(null);

  const faqs = [
    {
      q: "Is Venite University fully accredited by the NUC?",
      a: "Yes! Venite University is fully licensed by the National Universities Commission (NUC) of Nigeria. Our professional courses, including Nursing Science, hold full professional accreditation."
    },
    {
      q: "Where is Venite University located?",
      a: "The university is situated in the serene and peaceful town of Iloro-Ekiti, Ekiti State, Nigeria—an environment highly conducive for academic excellence, moral grounding, and research."
    },
    {
      q: "Does the university accept transfer students?",
      a: "Yes, we accept transfer students from other accredited universities, subject to transcript evaluations and meeting our minimum admission requirements."
    },
    {
      q: "Is residency compulsory on campus?",
      a: "Yes, to ensure safety, character-building, stable electricity, and constant access to world-class learning infrastructure, comfortable residential hostels are provided on-campus for all students."
    }
  ];

  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8 border-t-4 border-brand-gold relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-gold bg-white flex items-center justify-center">
                <img
                  src="/src/assets/images/venite_logo_1784391157170.jpg"
                  alt="Venite University Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="block text-lg font-bold tracking-tight font-display text-white">VENITE UNIVERSITY</span>
                <span className="block text-[10px] tracking-widest text-brand-gold font-display uppercase font-semibold">ILORO-EKITI, NIGERIA</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed font-sans pt-2">
              Raising self-reliant, innovative graduates with strong character, professional competence, and global competitiveness.
            </p>
            {/* Social icons */}
            <div className="flex space-x-3 pt-3">
              <a href="#facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-blue flex items-center justify-center transition-colors duration-200">
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a href="#instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-blue flex items-center justify-center transition-colors duration-200">
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a href="#twitter" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-blue flex items-center justify-center transition-colors duration-200">
                <TwitterIcon className="w-4.5 h-4.5" />
              </a>
              <a href="#linkedin" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-blue flex items-center justify-center transition-colors duration-200">
                <Linkedin className="w-4.5 h-4.5" />
              </a>
              <a href="#youtube" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-blue flex items-center justify-center transition-colors duration-200">
                <Youtube className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-brand-gold font-display font-bold text-base tracking-wide border-b border-white/10 pb-3 mb-4">Quick Links</h3>
            <ul className="space-y-2.5 font-sans text-sm text-gray-300">
              <li>
                <button onClick={() => onPageChange('home')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('about')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('programmes')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                  Academic Programmes
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('admissions')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                  Admissions
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('contact')} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Admissions Info */}
          <div>
            <h3 className="text-brand-gold font-display font-bold text-base tracking-wide border-b border-white/10 pb-3 mb-4">Admissions Info</h3>
            <ul className="space-y-2.5 font-sans text-sm text-gray-300">
              <li>
                <button onClick={() => onPageChange('admissions')} className="hover:text-brand-gold transition-colors text-left font-semibold flex items-center space-x-2 cursor-pointer">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                  <span>Apply Now Online</span>
                </button>
              </li>
              <li>
                <button onClick={() => setModalType('requirements')} className="hover:text-brand-gold transition-colors text-left flex items-center space-x-2 cursor-pointer">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span>Entry Requirements</span>
                </button>
              </li>
              <li>
                <button onClick={() => setModalType('tuition')} className="hover:text-brand-gold transition-colors text-left flex items-center space-x-2 cursor-pointer">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span>Tuition & Fees</span>
                </button>
              </li>
              <li>
                <button onClick={() => setModalType('faqs')} className="hover:text-brand-gold transition-colors text-left flex items-center space-x-2 cursor-pointer">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span>Frequently Asked Questions</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-brand-gold font-display font-bold text-base tracking-wide border-b border-white/10 pb-3 mb-4">Contact</h3>
            <ul className="space-y-3.5 font-sans text-sm text-gray-300">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span>Venite University, Iloro-Ekiti, Ekiti State, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                <span>+234 803 000 0000 / +234 805 000 0000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4.5 h-4.5 text-brand-gold shrink-0" />
                <a href="mailto:admissions@venite.edu.ng" className="hover:text-brand-gold transition-colors">
                  admissions@venite.edu.ng
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-10" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-sans">
          <p className="text-center md:text-left mb-4 md:mb-0">
            &copy; 2026 Venite University. All Rights Reserved. Fully Licensed by the National Universities Commission (NUC), Nigeria.
          </p>
          <div className="flex space-x-4">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Admission</a>
          </div>
        </div>
      </div>

      {/* MODALS */}
      {modalType && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 text-gray-800 dark:text-gray-100 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative border-2 border-brand-gold/20">
            
            {/* Header */}
            <div className="bg-brand-blue text-white p-5 sticky top-0 flex justify-between items-center z-10">
              <div className="flex items-center space-x-2.5">
                {modalType === 'requirements' && <BookOpen className="w-5.5 h-5.5 text-brand-gold" />}
                {modalType === 'tuition' && <DollarSign className="w-5.5 h-5.5 text-brand-gold" />}
                {modalType === 'faqs' && <HelpCircle className="w-5.5 h-5.5 text-brand-gold" />}
                <h2 className="text-lg font-bold font-display tracking-tight uppercase">
                  {modalType === 'requirements' && "Entry & Admission Requirements"}
                  {modalType === 'tuition' && "Tuition & Fees Schedule"}
                  {modalType === 'faqs' && "Frequently Asked Questions (FAQs)"}
                </h2>
              </div>
              <button 
                onClick={() => setModalType(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <CloseIcon className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 font-sans text-sm space-y-6 leading-relaxed">
              {modalType === 'requirements' && (
                <div className="space-y-4">
                  <div className="bg-blue-50 dark:bg-slate-800/50 border-l-4 border-brand-blue p-4 rounded-r-lg">
                    <p className="font-semibold text-brand-blue dark:text-brand-gold-light font-display">General Requirements:</p>
                    <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">Candidates seeking admission into undergraduate programmes must have at least 5 O'Level Credits (including English Language & Mathematics) in not more than two sittings at WAEC, NECO, or NABTEB.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white font-display text-sm">1. UTME Admissions (100 Level)</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">Candidates must sit for the Unified Tertiary Matriculation Examination (UTME) and obtain a satisfactory score. Choose Venite University as your first choice on the JAMB portal.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white font-display text-sm">2. Direct Entry Admissions (200 Level)</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">Candidates holding ND (Upper Credit), HND, NCE, or IJMB/A-Levels with good grades in relevant fields can apply for direct entry into 200 Level.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white font-display text-sm">3. Specific College Prerequisites</h3>
                    <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300 space-y-1 mt-1 text-xs">
                      <li><strong>Medicine / Nursing / MLS:</strong> O'Level credits must include English, Mathematics, Biology, Chemistry, and Physics in one sitting. Suitable UTME subjects: Biology, Chemistry, Physics.</li>
                      <li><strong>Computing & Engineering:</strong> Credits in Mathematics, English, Physics, Chemistry, and one other science subject.</li>
                      <li><strong>Social & Management Sciences:</strong> English, Mathematics, Economics, and two other arts/social science subjects.</li>
                    </ul>
                  </div>
                </div>
              )}

              {modalType === 'tuition' && (
                <div className="space-y-4">
                  <p className="text-gray-600 dark:text-gray-300">Venite University offers competitive, student-friendly tuition structures. Installment payment plans are available to ease academic budgeting.</p>
                  
                  <div className="overflow-x-auto border border-gray-200 dark:border-slate-800 rounded-xl">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-800">
                      <thead className="bg-gray-50 dark:bg-slate-800/50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-semibold uppercase font-display text-gray-600 dark:text-gray-300">College / Programme</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold uppercase font-display text-gray-600 dark:text-gray-300">Per Session (NGN)</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold uppercase font-display text-gray-600 dark:text-gray-300">Hostel & Admin</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-slate-850 text-xs text-gray-600 dark:text-gray-300">
                        <tr>
                          <td className="px-4 py-2.5 font-semibold text-gray-950 dark:text-white">Medicine and Surgery (MBBS)</td>
                          <td className="px-4 py-2.5">₦2,500,000</td>
                          <td className="px-4 py-2.5">Included (Standard room)</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2.5 font-semibold text-gray-950 dark:text-white">Nursing Science / MLS</td>
                          <td className="px-4 py-2.5">₦1,200,000</td>
                          <td className="px-4 py-2.5">₦250,000 / session</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2.5 font-semibold text-gray-950 dark:text-white">Computing & Engineering</td>
                          <td className="px-4 py-2.5">₦750,000</td>
                          <td className="px-4 py-2.5">₦200,000 / session</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2.5 font-semibold text-gray-950 dark:text-white">Arts, Social & Management</td>
                          <td className="px-4 py-2.5">₦550,000</td>
                          <td className="px-4 py-2.5">₦200,000 / session</td>
                        </tr>
                        <tr>
                          <td className="px-4 py-2.5 font-semibold text-gray-950 dark:text-white">College of Agriculture</td>
                          <td className="px-4 py-2.5">₦450,000</td>
                          <td className="px-4 py-2.5">₦150,000 / session</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-amber-50 dark:bg-amber-950/40 border-l-4 border-amber-500 p-3 rounded-r-lg text-xs text-amber-900 dark:text-amber-200">
                    <strong>Payment Installments:</strong> 60% may be paid in the First Semester before registration, and the remaining 40% before the commencement of Second Semester exams.
                  </div>
                </div>
              )}

              {modalType === 'faqs' && (
                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <div key={i} className="border-b border-gray-100 dark:border-slate-800 pb-3.5 last:border-0 last:pb-0">
                      <p className="font-bold text-gray-900 dark:text-white font-display mb-1">{faq.q}</p>
                      <p className="text-gray-600 dark:text-gray-300 text-xs">{faq.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-gray-50 dark:bg-slate-900/80 border-t border-gray-100 dark:border-slate-800 flex justify-end space-x-2.5">
              <button 
                onClick={() => setModalType(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition cursor-pointer"
              >
                Close
              </button>
              <button 
                onClick={() => {
                  setModalType(null);
                  onPageChange('admissions');
                }}
                className="px-5 py-2 rounded-lg bg-brand-blue text-white text-xs font-bold font-display hover:bg-brand-blue-dark shadow transition cursor-pointer flex items-center space-x-1.5"
              >
                <GraduationCap className="w-4 h-4 text-brand-gold" />
                <span>Open Admissions Portal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
