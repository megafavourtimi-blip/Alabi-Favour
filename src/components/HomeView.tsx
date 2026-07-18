import React from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ShieldCheck, 
  Laptop, 
  Building, 
  Sparkles,
  HeartPulse,
  Cpu,
  Sprout,
  Users
} from 'lucide-react';
import { COLLEGES_DATA, UNIVERSITY_STATS, TESTIMONIALS } from '../data';

interface HomeViewProps {
  onPageChange: (page: string) => void;
}

export default function HomeView({ onPageChange }: HomeViewProps) {
  // Map icons dynamically
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartPulse': return <HeartPulse className="w-8 h-8 text-brand-gold" />;
      case 'Cpu': return <Cpu className="w-8 h-8 text-brand-gold" />;
      case 'Sprout': return <Sprout className="w-8 h-8 text-brand-gold" />;
      case 'Users': return <Users className="w-8 h-8 text-brand-gold" />;
      default: return <GraduationCap className="w-8 h-8 text-brand-gold" />;
    }
  };

  const whyChooseUsData = [
    {
      title: "Accredited Degree Programmes",
      desc: "NUC Full Accreditation for Nursing Science, Medical Laboratory Science, and other approved professional programmes.",
      icon: <CheckCircle2 className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "Modern Learning Environment",
      desc: "Smart classrooms, ultra-modern sciences & medicine laboratories, an advanced ICT hub, and robust library access.",
      icon: <Building className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "Safe and Peaceful Campus",
      desc: "Located in the serene, scenic, and crime-free town of Iloro-Ekiti, offering standard security and uninterrupted study focus.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold" />
    },
    {
      title: "Career-Oriented Education",
      desc: "A curriculum deeply combining academic rigor, entrepreneurship courses, leadership modules, and robust ethical values.",
      icon: <Sparkles className="w-6 h-6 text-brand-gold" />
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center justify-center bg-brand-blue/95 pt-20">
        {/* Parallax Slow Zoom Background */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <motion.img
            src="/src/assets/images/venite_campus_hero_1784391105208.jpg"
            alt="Venite University Campus"
            className="w-full h-full object-cover opacity-25 object-center"
            initial={{ scale: 1.15 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 10, ease: "easeOut" }}
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/70 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center text-white py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/30 text-brand-gold text-xs font-bold uppercase tracking-wider mb-6 font-display"
          >
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping" />
            <span>Admissions Open for 2026/2027 Academic Session</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight font-display text-white max-w-5xl mx-auto leading-tight"
          >
            Shape Your Future at <span className="text-brand-gold">Venite University</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed font-sans"
          >
            Join one of Nigeria's fast-growing private universities where innovation, academic excellence, and character development prepare students to become globally competitive leaders.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-sm sm:text-base text-gray-300 max-w-3xl mx-auto leading-relaxed font-sans"
          >
            Located in the peaceful town of Iloro-Ekiti, Venite University provides accredited programmes, world-class facilities, and a supportive learning environment that empowers every student to succeed.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-5"
          >
            <button
              onClick={() => onPageChange('admissions')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-bold font-display text-base tracking-wide transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <GraduationCap className="w-5 h-5" />
              <span>Apply Now</span>
            </button>
            <button
              onClick={() => onPageChange('programmes')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent hover:bg-white/10 text-white font-semibold font-display text-base tracking-wide border-2 border-white/40 hover:border-white transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Angled Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden h-12 bg-white" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }} />
      </section>

      {/* STATS SECTION (Additional design recommendations) */}
      <section className="bg-white py-12 relative z-10 -mt-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
            {UNIVERSITY_STATS.map((stat, idx) => (
              <div key={idx} className="text-center p-4">
                <p className="text-3xl md:text-4xl font-extrabold font-display text-brand-blue">{stat.value}</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{stat.label}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Our Colleges & Programmes */}
      <section className="bg-gray-50/50 py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">ACADEMIC EXCELLENCE</h2>
            <p className="text-3xl md:text-4xl font-bold font-display text-brand-blue mt-2">Discover Your Path to Success</p>
            <p className="text-gray-600 font-sans mt-4 text-sm leading-relaxed">
              Venite University offers industry-relevant programmes through four dynamic colleges designed to equip students with practical skills, professional competence, and leadership qualities.
            </p>
          </div>

          {/* Interactive Colleges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COLLEGES_DATA.map((college, idx) => (
              <motion.div
                key={college.id}
                whileHover={{ y: -6, boxShadow: "0 15px 30px -10px rgba(11,61,145,0.12)" }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-6 border border-gray-150/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-14 h-14 rounded-xl bg-brand-blue/5 border border-brand-gold/20 flex items-center justify-center shrink-0">
                      {getIcon(college.icon)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-950 font-display text-lg leading-tight">{college.name}</h3>
                      <p className="text-xs text-brand-blue font-semibold mt-0.5">{college.programmes.length} Course Options</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed mb-4">{college.description}</p>
                  
                  {/* Preview some courses */}
                  <div className="border-t border-gray-100 pt-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Featured Courses</p>
                    <div className="flex flex-wrap gap-2">
                      {college.programmes.slice(0, 4).map((p, pIdx) => (
                        <span key={pIdx} className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold">
                          {p.name} {p.name === 'Nursing Science' && '🌟'}
                        </span>
                      ))}
                      {college.programmes.length > 4 && (
                        <span className="px-2.5 py-1 rounded-full bg-brand-blue/5 text-brand-blue text-xs font-bold">
                          +{college.programmes.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-sans italic">Fully NUC Accredited</span>
                  <button
                    onClick={() => onPageChange('programmes')}
                    className="text-brand-blue font-display font-bold text-xs flex items-center space-x-1 hover:text-brand-gold transition-colors cursor-pointer"
                  >
                    <span>View Curriculum</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onPageChange('programmes')}
              className="px-6 py-3.5 rounded-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold font-display text-sm tracking-wide shadow-md transition-colors cursor-pointer"
            >
              View All Programmes
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 3: Why Choose Venite University? */}
      <section className="bg-white py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual element / Image Collage */}
            <div className="relative">
              {/* Stack of cards mimicking a collage */}
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 border-4 border-white shadow-xl z-10">
                <img
                  src="/src/assets/images/venite_graduates_1784391125590.jpg"
                  alt="Venite University Students"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Absolutes decorative badge */}
              <div className="absolute -bottom-6 -right-6 bg-brand-gold text-brand-blue p-5 rounded-2xl shadow-xl border border-brand-blue/10 z-20 max-w-xs">
                <p className="text-xs font-bold font-display uppercase tracking-widest text-brand-blue/80">ACCELERATED PATHWAY</p>
                <p className="text-sm font-semibold mt-1">NUC Accreditation ensures standard timelines without strike disruptions!</p>
              </div>

              {/* Decorative dotted grid */}
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-[radial-gradient(#0B3D91_1.5px,transparent_1.5px)] [background-size:8px_8px] opacity-20 -z-10" />
            </div>

            {/* Why choose content */}
            <div>
              <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">THE VENITE ADVANTAGE</h2>
              <p className="text-3xl md:text-4xl font-bold font-display text-brand-blue mt-2">Why Students & Parents Trust Us</p>
              
              <div className="mt-8 space-y-6">
                {whyChooseUsData.map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex items-start space-x-4 p-4 rounded-xl border border-gray-100 hover:border-brand-gold/30 hover:bg-gray-50/50 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-brand-blue/5 border border-brand-gold/10">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-950 font-display text-base">{benefit.title}</h3>
                      <p className="text-gray-600 text-xs mt-1 leading-relaxed">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Vision Highlight */}
              <div className="mt-10 p-6 rounded-2xl bg-brand-blue text-white border-l-4 border-brand-gold">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-gold font-display">Our Institutional Vision</p>
                <blockquote className="text-sm md:text-base font-medium font-sans italic mt-2 leading-relaxed">
                  "To raise self-reliant, innovative graduates with strong character, professional competence, and global competitiveness."
                </blockquote>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION (Highly recommended to increase trust) */}
      <section className="bg-gray-50 py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">TESTIMONIALS</h2>
            <p className="text-2xl md:text-3xl font-bold font-display text-brand-blue mt-1">What Our Community Says</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200/60 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-brand-gold text-2xl mb-2 font-serif">“</div>
                  <p className="text-gray-600 text-xs italic leading-relaxed font-sans">{t.quote}</p>
                </div>
                <div className="flex items-center space-x-3.5 mt-6 pt-4 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-brand-gold/30">
                    <img src={t.avatar} alt={t.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 font-display text-xs">{t.author}</h4>
                    <p className="text-[10px] text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Admissions Quick Guide */}
      <section className="bg-white py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Steps & Roadmap */}
            <div>
              <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">ADMISSIONS 2026/2027</h2>
              <p className="text-3xl md:text-4xl font-bold font-display text-brand-blue mt-2">Begin Your Admission Journey</p>
              <p className="text-gray-600 text-sm mt-3 font-sans">
                Applying to Venite University is simple, transparent, and completely online.
              </p>

              {/* Visual step timeline */}
              <div className="mt-8 relative pl-6 border-l-2 border-brand-blue/10 space-y-8">
                {[
                  { step: "1", title: "Visit Admission Portal", desc: "Go to the Venite University secure applicant portal." },
                  { step: "2", title: "Create Your Profile", desc: "Establish your user profile using email & phone." },
                  { step: "3", title: "Fill Application Form", desc: "Select preferred courses and submit bio-data details." },
                  { step: "4", title: "Upload Credentials", desc: "Scan and attach O'Level results, JAMB slips & photos." },
                  { step: "5", title: "Submit and Track", desc: "Review details, pay the portal fee, and check progress." }
                ].map((s, i) => (
                  <div key={i} className="relative">
                    <span className="absolute -left-10 top-0.5 w-8 h-8 rounded-full bg-brand-blue border-2 border-white text-brand-gold font-bold font-display flex items-center justify-center text-xs shadow-md">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-950 font-display text-sm">{s.title}</h3>
                      <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action buttons */}
              <div className="mt-10">
                <button
                  onClick={() => onPageChange('admissions')}
                  className="px-8 py-4 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-bold font-display text-sm transition-all duration-300 shadow-lg cursor-pointer flex items-center space-x-2"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>Start Application Portal</span>
                </button>
              </div>
            </div>

            {/* Image Placeholder + Contact Information */}
            <div className="bg-gray-50 p-6 md:p-8 rounded-3xl border border-gray-150/80 shadow-md">
              <div className="rounded-2xl overflow-hidden aspect-video shadow-sm border border-gray-200 mb-6">
                <img
                  src="/src/assets/images/venite_admission_portal_1784391141763.jpg"
                  alt="Student Applying Online"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <h3 className="text-lg font-bold font-display text-brand-blue mb-4">Admissions Information Center</h3>
              
              <div className="space-y-4 text-xs font-sans text-gray-600">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-950">Campus Office:</p>
                    <p>Venite University, Iloro-Ekiti, Ekiti State, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-950">Phone Numbers:</p>
                    <p>+234 803 000 0000, +234 805 000 0000</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-950">Email Support:</p>
                    <a href="mailto:admissions@venite.edu.ng" className="text-brand-blue hover:underline">admissions@venite.edu.ng</a>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gray-950">Official Website:</p>
                    <p className="text-brand-blue">www.venite.edu.ng</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-150 mt-6">
                <p className="text-xs text-gray-500 italic text-center">
                  Need help applying? Call our admissions officers available Monday to Friday from 8:00 AM to 4:00 PM.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
