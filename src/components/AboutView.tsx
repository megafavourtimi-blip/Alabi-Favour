import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Shield, 
  Lightbulb, 
  Users, 
  UserCheck, 
  HeartHandshake, 
  ClipboardList, 
  Layout, 
  Code, 
  TestTube, 
  CloudLightning, 
  Settings, 
  CheckCircle2, 
  BookOpen, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function AboutView() {
  const [activePhase, setActivePhase] = useState<number>(1);

  const coreValues = [
    { name: "Excellence", icon: <Award className="w-5 h-5 text-brand-gold" />, desc: "Upholding the highest standards in academics, research, and general conduct." },
    { name: "Integrity", icon: <Shield className="w-5 h-5 text-brand-gold" />, desc: "Fostering absolute honesty, ethical principles, and transparency in all relationships." },
    { name: "Innovation", icon: <Lightbulb className="w-5 h-5 text-brand-gold" />, desc: "Encouraging critical thinking, creative problem-solving, and novel entrepreneurship." },
    { name: "Leadership", icon: <Users className="w-5 h-5 text-brand-gold" />, desc: "Nurturing responsible leaders who guide communities with moral strength and wisdom." },
    { name: "Discipline", icon: <UserCheck className="w-5 h-5 text-brand-gold" />, desc: "Promoting self-control, punctuality, respect, and order in student and staff life." },
    { name: "Service", icon: <HeartHandshake className="w-5 h-5 text-brand-gold" />, desc: "Instilling a dedication to community development, philanthropy, and civic values." }
  ];

  const methodologyPhases = [
    {
      phase: 1,
      title: "Requirements Analysis",
      icon: <ClipboardList className="w-6 h-6 text-brand-gold" />,
      tag: "PHASE 01 — UNDERSTAND",
      summary: "Gathering and documenting precise academic prerequisites, curriculum frameworks, and admissions steps.",
      desc: "During this initial phase, thorough research was conducted on Venite University's organizational values, accredited colleges, admission workflow, and core curriculum details. User specifications from parents and students were collected to identify the essential feature scopes required for the application."
    },
    {
      phase: 2,
      title: "System Design",
      icon: <Layout className="w-6 h-6 text-brand-gold" />,
      tag: "PHASE 02 — ARCHITECT",
      summary: "Structuring navigation, custom brand palettes, typography scales, and responsive card systems.",
      desc: "Next, we created wireframes, high-fidelity layouts, and navigation architectures. A custom UI theme was designated using Venite's official Deep Blue (#0B3D91) representing integrity, and Gold (#D4AF37) representing prestige. We selected Google Fonts Poppins for display headers and Open Sans for body texts to match the style guide."
    },
    {
      phase: 3,
      title: "Development",
      icon: <Code className="w-6 h-6 text-brand-gold" />,
      tag: "PHASE 03 — BUILD",
      summary: "Coding responsive page structures, interactive portals, and CSS styling animations.",
      desc: "In the coding phase, the website was structured into modular, reusable React components including custom state engines, scroll-activated timelines, search filters, and an interactive admissions portal. All layouts were styled with mobile-responsive Tailwind utility classes, leveraging motion transitions for maximum fluidity."
    },
    {
      phase: 4,
      title: "Testing",
      icon: <TestTube className="w-6 h-6 text-brand-gold" />,
      tag: "PHASE 04 — AUDIT",
      summary: "Verifying interactive forms, link integrity, fast loading speeds, and multi-browser layouts.",
      desc: "Extensive verification audits were executed. The client-side forms (admissions tracker, contact submission, search filters) were validated for logic loops and extreme conditions. Responsiveness was tested on simulated mobile, tablet, and ultra-wide monitor views to ensure visual consistency."
    },
    {
      phase: 5,
      title: "Deployment",
      icon: <CloudLightning className="w-6 h-6 text-brand-gold" />,
      tag: "PHASE 05 — SHIP",
      summary: "Pre-compiling static files with esbuild and hosting on secure container servers.",
      desc: "The codebase was built into optimized production assets using Vite and esbuild, stripping unused tokens to secure rapid cold starts. The compiled artifact was prepared for live server staging, creating a highly stable preview environment."
    },
    {
      phase: 6,
      title: "Maintenance",
      icon: <Settings className="w-6 h-6 text-brand-gold" />,
      tag: "PHASE 06 — GROW",
      summary: "Applying ongoing updates to course offerings, admission states, security rules, and performance logs.",
      desc: "Regular updates are performed to maintain fast performance, refresh academic details, and support newly introduced college offerings. An offline local storage safety net is implemented to let users retrieve completed forms if they reload."
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Banner */}
      <section className="relative h-72 md:h-96 bg-brand-blue flex items-center justify-center pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/src/assets/images/venite_campus_hero_1784391105208.jpg"
            alt="Panoramic Campus View"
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
            About Venite University
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-1 bg-brand-gold mx-auto mt-4 rounded-full"
          />
          <p className="text-gray-300 text-xs md:text-sm mt-3 uppercase tracking-widest font-semibold font-display">
            Iloro-Ekiti, Ekiti State, Nigeria
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Primary Text Content */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">WHO WE ARE</h2>
              <p className="text-2xl md:text-3.5xl font-bold font-display text-brand-blue leading-tight">
                Nurturing the Next Generation of Global Leaders and Innovators
              </p>
              
              <div className="text-gray-600 font-sans text-sm leading-relaxed space-y-4">
                <p>
                  Venite University is a premier private institution of higher learning located in the peaceful and scenic town of <strong>Iloro-Ekiti, Ekiti State, Nigeria</strong>. The university is deeply committed to delivering cutting-edge, quality education through innovative teaching, active research, practical entrepreneurship, and continuous community service.
                </p>
                <p>
                  We provide a serene, safe, and academically stimulating learning environment where students are mentored by experienced, dedicated lecturers using modern instructional technology. Our programmes are carefully curated to remain globally competitive and industrially relevant, combining standard theories with heavy laboratory sessions and real-world internships.
                </p>
                <p>
                  At Venite University, we believe that academic excellence must be firmly anchored on strong character and high moral standards. Our ultimate goal is to produce self-reliant, ethical graduates who possess the professional competence and leadership qualities needed to excel anywhere in the world.
                </p>
              </div>
            </div>

            {/* Mission & Vision Bento Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Vision Card */}
              <div className="bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white p-8 rounded-2xl shadow-md border-l-4 border-brand-gold">
                <div className="flex items-center space-x-3 mb-4">
                  <Sparkles className="w-6 h-6 text-brand-gold" />
                  <h3 className="text-lg font-bold font-display uppercase tracking-wider text-brand-gold">Our Vision</h3>
                </div>
                <p className="font-sans text-sm leading-relaxed text-gray-200 font-medium">
                  "To raise self-reliant, innovative graduates with strong character, professional competence, and global competitiveness."
                </p>
              </div>

              {/* Mission Card */}
              <div className="bg-gray-50 p-8 rounded-2xl border border-gray-150 shadow-sm border-l-4 border-brand-blue">
                <div className="flex items-center space-x-3 mb-4">
                  <BookOpen className="w-6 h-6 text-brand-blue" />
                  <h3 className="text-lg font-bold font-display uppercase tracking-wider text-brand-blue">Our Mission</h3>
                </div>
                <p className="font-sans text-sm leading-relaxed text-gray-700">
                  "To provide quality education through modern, tech-forward teaching, active research, entrepreneurship, and community development while nurturing disciplined, highly responsible graduates."
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values Bento Grid */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">INSTITUTIONAL CORE</h2>
            <p className="text-3xl font-bold font-display text-brand-blue mt-2">Our Core Values</p>
            <p className="text-gray-500 font-sans text-xs mt-3 leading-relaxed">
              Six foundational pillars that govern all educational, moral, and social practices at Venite University.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-blue/5 border border-brand-gold/15 flex items-center justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="font-bold text-gray-900 font-display text-base mb-2">{value.name}</h3>
                <p className="text-gray-600 text-xs leading-relaxed font-sans">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: Project Development Methodology */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">PROJECT ARCHITECTURE</h2>
            <p className="text-3xl md:text-4xl font-bold font-display text-brand-blue mt-2">Project Development Methodology</p>
            <p className="text-gray-600 font-sans text-sm mt-4 leading-relaxed">
              The Venite University portal was fully modeled and built following the structured <strong>Waterfall Software Development Methodology</strong>—a reliable sequential engineering framework that guarantees compliance with core design guidelines.
            </p>
          </div>

          {/* Interactive Timeline Wrapper */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Sidebar list of steps */}
            <div className="lg:col-span-5 space-y-3">
              {methodologyPhases.map((phase) => (
                <button
                  key={phase.phase}
                  onClick={() => setActivePhase(phase.phase)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    activePhase === phase.phase
                      ? 'bg-brand-blue text-white border-brand-gold shadow-md scale-102 pl-6'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100/70'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <span className={`w-8 h-8 rounded-full font-bold font-display text-xs flex items-center justify-center ${
                      activePhase === phase.phase ? 'bg-brand-gold text-brand-blue' : 'bg-gray-200 text-gray-700'
                    }`}>
                      0{phase.phase}
                    </span>
                    <div>
                      <p className="font-bold font-display text-xs tracking-wide leading-tight">{phase.title}</p>
                      <p className={`text-[10px] mt-0.5 ${activePhase === phase.phase ? 'text-gray-300' : 'text-gray-500'}`}>
                        {phase.summary.slice(0, 50)}...
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    activePhase === phase.phase ? 'text-brand-gold translate-x-1' : 'text-gray-400'
                  }`} />
                </button>
              ))}
            </div>

            {/* Selected Phase Detail Card */}
            <div className="lg:col-span-7">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-gray-50 border border-gray-150 p-8 rounded-2xl h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 rounded-xl bg-brand-blue/5 border border-brand-gold/20 flex items-center justify-center">
                        {methodologyPhases[activePhase - 1].icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold tracking-widest text-brand-gold block font-display leading-none">
                          {methodologyPhases[activePhase - 1].tag}
                        </span>
                        <h3 className="text-xl font-bold font-display text-brand-blue mt-1 leading-none">
                          {methodologyPhases[activePhase - 1].title}
                        </h3>
                      </div>
                    </div>
                    <span className="text-3xl font-extrabold font-display text-gray-200 select-none">
                      P0{activePhase}
                    </span>
                  </div>

                  <p className="text-brand-blue text-sm font-semibold font-display mb-4 italic leading-relaxed">
                    "{methodologyPhases[activePhase - 1].summary}"
                  </p>

                  <p className="text-gray-600 text-xs leading-relaxed font-sans">
                    {methodologyPhases[activePhase - 1].desc}
                  </p>
                </div>

                {/* Progress Indicators */}
                <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between text-xs text-gray-400">
                  <span className="font-mono">Status: Completed Phase ✔</span>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5, 6].map((pNum) => (
                      <span 
                        key={pNum} 
                        className={`w-2.5 h-1 rounded-full transition-all duration-300 ${
                          pNum <= activePhase ? 'bg-brand-gold w-4' : 'bg-gray-200'
                        }`} 
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
