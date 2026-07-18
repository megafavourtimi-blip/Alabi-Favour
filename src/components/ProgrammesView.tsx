import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  GraduationCap, 
  Clock, 
  Briefcase, 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  Cpu, 
  Sprout, 
  Users, 
  HeartPulse, 
  Sparkles,
  Award,
  FlaskConical,
  Compass
} from 'lucide-react';
import { COLLEGES_DATA } from '../data';
import { College, Programme } from '../types';

interface ProgrammesViewProps {
  onPageChange: (page: string) => void;
}

export default function ProgrammesView({ onPageChange }: ProgrammesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCollegeTab, setActiveCollegeTab] = useState<string>('all');
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  // Map icon strings to Lucide components
  const getCollegeIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case 'HeartPulse': return <HeartPulse className={`${className} text-brand-gold`} />;
      case 'Cpu': return <Cpu className={`${className} text-brand-gold`} />;
      case 'Sprout': return <Sprout className={`${className} text-brand-gold`} />;
      case 'Users': return <Users className={`${className} text-brand-gold`} />;
      default: return <GraduationCap className={`${className} text-brand-gold`} />;
    }
  };

  const tabs = [
    { id: 'all', label: 'All Colleges', icon: <BookOpen className="w-4 h-4" /> },
    ...COLLEGES_DATA.map(c => ({ id: c.id, label: c.name.split('College of ')[1] || c.name, icon: getCollegeIcon(c.icon, "w-4 h-4") }))
  ];

  // Search and filter logic
  const filteredColleges = useMemo(() => {
    return COLLEGES_DATA.map(college => {
      // Filter programmes in each college
      const matchingProgrammes = college.programmes.filter(prog => 
        prog.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.careerPaths.some(path => path.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      
      return {
        ...college,
        programmes: matchingProgrammes
      };
    }).filter(college => {
      // Filter colleges by active tab
      if (activeCollegeTab !== 'all' && college.id !== activeCollegeTab) {
        return false;
      }
      // Only keep colleges that have matching courses
      return college.programmes.length > 0;
    });
  }, [searchQuery, activeCollegeTab]);

  const whyStudyReasons = [
    { title: "Industry-focused curriculum", desc: "Curated in collaboration with leading industrial and hospital networks to guarantee current corporate relevance.", icon: <Sparkles className="w-5 h-5 text-brand-gold" /> },
    { title: "Experienced lecturers", desc: "Led by highly qualified, globally published professors committed to academic mentorship and research excellence.", icon: <Award className="w-5 h-5 text-brand-gold" /> },
    { title: "Practical laboratory training", desc: "Gain hands-on skills starting from Year 1 in our state-of-the-art diagnostic, computing, and chemical laboratories.", icon: <FlaskConical className="w-5 h-5 text-brand-gold" /> },
    { title: "Entrepreneurship development", desc: "Mandatory practical entrepreneurship modules prepare graduates to launch profitable self-reliant enterprises.", icon: <Briefcase className="w-5 h-5 text-brand-gold" /> },
    { title: "Internship opportunities", desc: "Direct linkages with hospital systems, tech organizations, and research stations for real-world internship experiences.", icon: <Compass className="w-5 h-5 text-brand-gold" /> },
    { title: "Career readiness", desc: "Character-building courses and mock interview labs empower candidates to successfully pass global professional exams.", icon: <CheckCircle className="w-5 h-5 text-brand-gold" /> }
  ];

  const handleToggleCourse = (courseName: string) => {
    if (expandedCourse === courseName) {
      setExpandedCourse(null);
    } else {
      setExpandedCourse(courseName);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Banner */}
      <section className="relative h-72 md:h-96 bg-brand-blue flex items-center justify-center pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/src/assets/images/venite_graduates_1784391125590.jpg"
            alt="Students in graduation gowns"
            className="w-full h-full object-cover opacity-20 object-top"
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
            Academic Programmes
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-1 bg-brand-gold mx-auto mt-4 rounded-full"
          />
          <p className="text-gray-300 text-sm md:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed">
            Venite University offers accredited undergraduate degree programmes through four highly interactive and specialized colleges.
          </p>
        </div>
      </section>

      {/* Main Browse Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search and Filters */}
          <div className="bg-gray-50 border border-gray-150 p-6 rounded-2xl mb-12 shadow-sm space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search programmes or career paths (e.g. Nursing, Cybersecurity, Auditor)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white text-gray-800 text-sm pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                />
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 text-xs font-semibold text-brand-blue hover:text-brand-gold transition-colors self-end lg:self-auto cursor-pointer"
                >
                  Clear Search
                </button>
              )}
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-t border-gray-200/60 pt-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCollegeTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold font-display transition-all duration-200 flex items-center space-x-2 cursor-pointer ${
                    activeCollegeTab === tab.id
                      ? 'bg-brand-blue text-white border border-brand-gold'
                      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Programmes List */}
          <div className="space-y-16">
            {filteredColleges.length > 0 ? (
              filteredColleges.map((college) => (
                <div key={college.id} className="border-b border-gray-100 pb-12 last:border-b-0 last:pb-0">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/5 border border-brand-gold/20 flex items-center justify-center shrink-0">
                      {getCollegeIcon(college.icon, "w-5 h-5")}
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold font-display text-brand-blue">
                      {college.name}
                    </h2>
                  </div>
                  <p className="text-gray-500 text-xs mb-6 max-w-3xl leading-relaxed -mt-1 font-sans">
                    {college.description}
                  </p>

                  {/* Course Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {college.programmes.map((course) => {
                      const isExpanded = expandedCourse === course.name;
                      return (
                        <div 
                          key={course.name}
                          className={`bg-white rounded-xl border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${
                            isExpanded 
                              ? 'border-brand-gold bg-gray-50/20 shadow-md ring-1 ring-brand-gold/20' 
                              : 'border-gray-150 shadow-sm hover:shadow-md hover:border-gray-300'
                          }`}
                          onClick={() => handleToggleCourse(course.name)}
                        >
                          <div className="p-5">
                            <div className="flex justify-between items-start gap-3">
                              <h3 className="font-bold text-gray-950 font-display text-sm leading-snug">
                                {course.name}
                              </h3>
                              <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-150">
                                NUC Accredited
                              </span>
                            </div>

                            <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500 font-sans">
                              <span className="flex items-center space-x-1">
                                <Clock className="w-3.5 h-3.5 text-gray-400" />
                                <span>{course.durationYears} Years</span>
                              </span>
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                              <span className="text-[10px] uppercase font-semibold text-brand-blue">Undergraduate</span>
                            </div>

                            {/* Expanded Career Paths */}
                            {isExpanded && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-4 pt-4 border-t border-gray-200/60"
                              >
                                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center space-x-1.5">
                                  <Briefcase className="w-3.5 h-3.5" />
                                  <span>Graduate Career Paths</span>
                                </p>
                                <ul className="space-y-1.5 text-xs text-gray-600 pl-1.5">
                                  {course.careerPaths.map((career, cIdx) => (
                                    <li key={cIdx} className="flex items-start space-x-1.5">
                                      <span className="text-brand-gold font-bold">•</span>
                                      <span>{career}</span>
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </div>

                          <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
                            <span>{isExpanded ? 'Hide Career Paths' : 'Click to View Careers'}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-150">
                <p className="text-gray-500 font-medium">No academic programmes match your current search query.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCollegeTab('all');
                  }}
                  className="mt-3 px-4 py-2 bg-brand-blue text-white text-xs font-bold font-display rounded-lg hover:bg-brand-blue-dark transition cursor-pointer"
                >
                  Reset Filters & Search
                </button>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Why Study These Programmes Section */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">THE STUDENT EXPERIENCE</h2>
            <p className="text-3xl font-bold font-display text-brand-blue mt-2">Why Study These Programmes?</p>
            <p className="text-gray-500 font-sans text-xs mt-3 leading-relaxed">
              Every course is structured around our six core pillars of institutional competence to guarantee global employment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyStudyReasons.map((reason, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 border border-brand-gold/15 flex items-center justify-center mb-4">
                  {reason.icon}
                </div>
                <h3 className="font-bold text-gray-950 font-display text-sm mb-2">{reason.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed font-sans">{reason.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-brand-blue text-white rounded-3xl p-8 md:p-12 mt-16 border-b-4 border-brand-gold shadow-lg text-center max-w-4xl mx-auto relative overflow-hidden">
            {/* Decors background */}
            <div className="absolute right-0 top-0 w-36 h-36 bg-white/5 rounded-full -mr-10 -mt-10" />
            
            <h3 className="text-xl md:text-2xl font-bold font-display text-brand-gold">Ready to Begin Your Educational Adventure?</h3>
            <p className="text-gray-300 text-xs md:text-sm max-w-2xl mx-auto mt-3 font-sans leading-relaxed">
              Admissions are officially open for UTME, Direct Entry, and transfer candidates. Fill out your details in our responsive application portal.
            </p>
            <button
              onClick={() => onPageChange('admissions')}
              className="mt-6 px-6 py-3.5 rounded-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-extrabold font-display text-sm shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              Apply for Admission
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
