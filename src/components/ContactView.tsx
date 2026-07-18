import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Check, 
  MessageSquare, 
  Map, 
  Navigation, 
  ShieldAlert,
  Calendar,
  Building
} from 'lucide-react';
import { ContactMessage } from '../types';

export default function ContactView() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [activeMapTab, setActiveMapTab] = useState<'roadmap' | 'satellite' | 'directions'>('roadmap');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  // Load message logs from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('venite_contact_messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please supply your Name, Email, and Message.");
      return;
    }

    const newMessage: ContactMessage = {
      id: "MSG-" + Math.floor(1000 + Math.random() * 9000),
      name: formData.name,
      email: formData.email,
      phone: formData.phone || "N/A",
      subject: formData.subject,
      message: formData.message,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + " Today",
      status: 'unread'
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('venite_contact_messages', JSON.stringify(updated));

    setFormSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'General Inquiry',
      message: ''
    });

    // Reset success animation state after 4 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    localStorage.setItem('venite_contact_messages', JSON.stringify(updated));
  };

  const directionsSteps = [
    { start: "Ado-Ekiti (State Capital)", action: "Take the Ado-Iyin-Aramoko Road heading west.", dist: "20 km" },
    { start: "Aramoko-Ekiti Junction", action: "Turn north towards Efon-Alaaye / Ijero-Ekiti road.", dist: "15 km" },
    { start: "Ijero-Ekiti bypass", action: "Continue straight on the Ijero-Iloro expressway.", dist: "10 km" },
    { start: "Iloro-Ekiti Town Gate", action: "Locate the prominent Venite University Entrance Archway on the right.", dist: "2 km" }
  ];

  return (
    <div className="overflow-hidden">
      {/* Banner */}
      <section className="relative h-72 md:h-96 bg-brand-blue flex items-center justify-center pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/src/assets/images/venite_campus_hero_1784391105208.jpg"
            alt="University Gate and Campus"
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
            Contact Admissions
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-1 bg-brand-gold mx-auto mt-4 rounded-full"
          />
          <p className="text-gray-300 text-sm md:text-base mt-4 max-w-2xl mx-auto font-sans leading-relaxed">
            We're here to help you begin your academic journey. Reach out with questions about accredited programs, fees, and accommodation.
          </p>
        </div>
      </section>

      {/* Grid of contact information */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Details Card (Col-5) */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">GET IN TOUCH</h2>
              <p className="text-2xl md:text-3.5xl font-bold font-display text-brand-blue leading-tight">
                Connect With Our Team Directly
              </p>

              <p className="text-gray-500 text-sm font-sans leading-relaxed">
                Whether you are a prospective student seeking curriculum clarity or a parent checking residency security parameters, our channels are constantly open.
              </p>

              {/* Direct links list */}
              <div className="space-y-4 pt-4">
                {/* Map location */}
                <div className="p-4 rounded-2xl border border-gray-150 flex items-start space-x-4 hover:border-brand-gold/30 transition-colors">
                  <div className="p-3 bg-brand-blue/5 rounded-xl border border-brand-gold/15 text-brand-blue shrink-0">
                    <MapPin className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 font-display text-sm">Campus Address</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-1">Venite University, Iloro-Ekiti, Ekiti State, Nigeria.</p>
                  </div>
                </div>

                {/* Hotlines */}
                <div className="p-4 rounded-2xl border border-gray-150 flex items-start space-x-4 hover:border-brand-gold/30 transition-colors">
                  <div className="p-3 bg-brand-blue/5 rounded-xl border border-brand-gold/15 text-brand-blue shrink-0">
                    <Phone className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 font-display text-sm">Admissions Hotline</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-1">
                      +234 803 000 0000 / +234 805 000 0000
                    </p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">Saturdays: 9:00 AM – 1:00 PM</p>
                  </div>
                </div>

                {/* Email Support */}
                <div className="p-4 rounded-2xl border border-gray-150 flex items-start space-x-4 hover:border-brand-gold/30 transition-colors">
                  <div className="p-3 bg-brand-blue/5 rounded-xl border border-brand-gold/15 text-brand-blue shrink-0">
                    <Mail className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 font-display text-sm">Inquiry Email</h4>
                    <a href="mailto:admissions@venite.edu.ng" className="text-xs text-brand-blue font-semibold hover:underline mt-1 block">
                      admissions@venite.edu.ng
                    </a>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="p-4 rounded-2xl border border-gray-150 flex items-start space-x-4 hover:border-brand-gold/30 transition-colors">
                  <div className="p-3 bg-brand-blue/5 rounded-xl border border-brand-gold/15 text-brand-blue shrink-0">
                    <Clock className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-950 font-display text-sm">Office Hours</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-1">
                      Monday – Friday: 8:00 AM – 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Contact Form (Col-7) */}
            <div className="lg:col-span-7 bg-gray-50 border border-gray-150 rounded-2xl p-6 md:p-8 shadow-sm">
              <h3 className="font-bold text-brand-blue font-display text-lg mb-6 flex items-center space-x-2">
                <MessageSquare className="w-5.5 h-5.5 text-brand-gold" />
                <span>Send An Admissions inquiry</span>
              </h3>

              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-8 text-center bg-white border border-emerald-150 rounded-xl space-y-3 shadow-inner"
                  >
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-gray-900 font-display text-base">Message Logged!</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Thank you for contacting Venite University. Your inquiry has been successfully queued in our client-side messages tracking center below.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-gray-700 font-display uppercase">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border transition-all ${
                            focusedField === 'name' ? 'border-brand-gold ring-1 ring-brand-gold/30' : 'border-gray-200'
                          }`}
                          placeholder="e.g. Samuel Alao"
                        />
                      </div>
                      
                      {/* Email */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-gray-700 font-display uppercase">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border transition-all ${
                            focusedField === 'email' ? 'border-brand-gold ring-1 ring-brand-gold/30' : 'border-gray-200'
                          }`}
                          placeholder="e.g. samuel@gmail.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-gray-700 font-display uppercase">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border transition-all ${
                            focusedField === 'phone' ? 'border-brand-gold ring-1 ring-brand-gold/30' : 'border-gray-200'
                          }`}
                          placeholder="e.g. +234 812 000 0000"
                        />
                      </div>
                      
                      {/* Subject */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-gray-700 font-display uppercase">Subject</label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full bg-white text-gray-800 text-xs px-3 py-2.5 rounded-lg border border-gray-200"
                        >
                          <option value="General Inquiry">General Inquiry</option>
                          <option value="Tuition Fee Structure">Tuition Fee Structure</option>
                          <option value="Nursing Admissions">Nursing Science Admission</option>
                          <option value="Hostel Accommodation">Hostel Accommodation</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-gray-700 font-display uppercase">Inquiry Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full bg-white text-gray-800 text-xs px-3.5 py-2.5 rounded-lg border transition-all resize-none ${
                          focusedField === 'message' ? 'border-brand-gold ring-1 ring-brand-gold/30' : 'border-gray-200'
                        }`}
                        placeholder="Type your message details here..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-5 py-3 rounded-lg bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold font-display uppercase tracking-wider flex items-center justify-center space-x-2 transition-all duration-300 shadow hover:shadow-md cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-brand-gold" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

          </div>

          {/* Local message history queue (Client value-add) */}
          {messages.length > 0 && (
            <div className="mt-16 bg-white border border-gray-150 rounded-2xl p-6">
              <h3 className="font-bold text-brand-blue font-display text-sm border-b border-gray-100 pb-3.5 mb-4 uppercase tracking-wider">
                My Sent Messages Tracker ({messages.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {messages.map((m) => (
                  <div key={m.id} className="bg-gray-50 border border-gray-200 p-4 rounded-xl flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 border-b border-gray-200 pb-2 mb-2">
                        <div>
                          <p className="font-bold text-gray-950 text-xs">{m.name}</p>
                          <p className="text-[10px] text-gray-400 font-mono mt-0.5">{m.id} | {m.timestamp}</p>
                        </div>
                        <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-150">
                          {m.subject}
                        </span>
                      </div>
                      <p className="text-gray-600 text-xs leading-relaxed italic">"{m.message}"</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-200/60 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-gray-500">Status: Administrative review pending</span>
                      <button
                        onClick={() => handleDeleteMessage(m.id)}
                        className="text-[10px] font-semibold text-rose-500 hover:text-rose-700 cursor-pointer"
                      >
                        Delete log
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Find Us Interactive Map module */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-bold text-brand-gold tracking-widest uppercase font-display">LOCATION MAP</h2>
            <p className="text-2xl md:text-3xl font-bold font-display text-brand-blue mt-1">Find Us in Iloro-Ekiti</p>
            <p className="text-gray-500 text-xs font-sans mt-3">Toggle views or calculate driving directions to our peaceful campus.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Map Canvas (Col-7) */}
            <div className="lg:col-span-7 bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between h-[400px]">
              {/* Mock map render */}
              <div className="relative bg-blue-50/50 flex-1 flex items-center justify-center p-6 border-b border-gray-100 overflow-hidden">
                
                {/* Roadmap View SVG representation */}
                {activeMapTab === 'roadmap' && (
                  <div className="absolute inset-0 bg-emerald-50/20 p-8 flex flex-col justify-between select-none">
                    {/* Stylized vector roads */}
                    <div className="absolute top-1/2 left-0 w-full h-8 bg-gray-200 border-y border-white -translate-y-4 rotate-3 flex items-center justify-center text-[9px] font-bold text-gray-400 uppercase tracking-widest font-mono">Ijero - Iloro Expressway</div>
                    <div className="absolute top-0 left-1/3 w-10 h-full bg-gray-200 border-x border-white -translate-x-5 -rotate-12 flex items-center justify-center text-[9px] font-bold text-gray-400 uppercase tracking-widest font-mono [writing-mode:vertical-lr]">University Way</div>
                    
                    {/* Rivers & Greens */}
                    <div className="absolute bottom-10 left-10 w-24 h-4 bg-sky-200 rounded-full blur-xs opacity-60" />
                    <div className="absolute top-10 right-10 w-32 h-16 bg-emerald-100 rounded-3xl blur-sm opacity-50" />
                    
                    {/* PIN */}
                    <div className="absolute top-[40%] left-[34%] z-10 flex flex-col items-center">
                      <div className="relative">
                        <MapPin className="w-9 h-9 text-rose-600 fill-white animate-bounce" />
                        <span className="absolute top-2 left-2.5 w-4 h-4 bg-brand-gold rounded-full" />
                      </div>
                      <div className="bg-brand-blue text-white text-[10px] font-bold px-3 py-1.5 rounded shadow border border-brand-gold/40 mt-1 font-display uppercase tracking-wider text-center">
                        <p>Venite University</p>
                        <p className="text-[8px] text-brand-gold-light mt-0.5">Iloro-Ekiti, Ekiti State</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Satellite View (Photorealistic) representation */}
                {activeMapTab === 'satellite' && (
                  <div className="absolute inset-0 bg-emerald-950/85 p-8 flex flex-col justify-between select-none">
                    {/* Greens and Buildings outlines */}
                    <div className="absolute top-1/4 right-1/4 w-36 h-24 bg-gray-800/80 rounded-xl border border-white/20 p-2 text-[9px] text-gray-400 font-mono">
                      [Satellite Image Area]<br />Venite Main Hostels & Admin Blocks
                    </div>
                    
                    {/* PIN */}
                    <div className="absolute top-[40%] left-[34%] z-10 flex flex-col items-center">
                      <MapPin className="w-9 h-9 text-brand-gold fill-white animate-pulse" />
                      <div className="bg-black/80 text-white text-[10px] font-bold px-3 py-1.5 rounded shadow border border-white/20 mt-1 font-display uppercase tracking-wider text-center">
                        <p>Venite Coordinates</p>
                        <p className="text-[8px] text-gray-400 mt-0.5 font-mono">7.8385° N, 5.0682° E</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Directions listing */}
                {activeMapTab === 'directions' && (
                  <div className="absolute inset-0 bg-white p-6 overflow-y-auto space-y-4">
                    <h4 className="font-bold text-gray-900 font-display text-sm flex items-center space-x-1.5 border-b pb-2">
                      <Navigation className="w-4.5 h-4.5 text-brand-blue" />
                      <span>Driving Steps from Ado-Ekiti (Capital)</span>
                    </h4>
                    <div className="space-y-3">
                      {directionsSteps.map((step, idx) => (
                        <div key={idx} className="flex items-start space-x-3 text-xs">
                          <span className="w-5 h-5 rounded-full bg-brand-blue/15 text-brand-blue font-bold font-display flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <div>
                            <p className="font-bold text-gray-900">{step.start}</p>
                            <p className="text-gray-500 text-[11px] mt-0.5">{step.action}</p>
                            <span className="text-[10px] font-bold text-brand-blue bg-blue-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                              Distance: {step.dist}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Map compass logo decor */}
                <div className="absolute bottom-3 right-3 bg-white/80 p-2 rounded shadow text-[9px] font-mono font-bold text-gray-500 z-10 select-none">
                  N ▲
                </div>
              </div>

              {/* Map Controls Footer */}
              <div className="px-4 py-3 bg-gray-50 flex gap-2">
                {[
                  { id: 'roadmap', label: 'Roadmap View', icon: <Map className="w-4 h-4" /> },
                  { id: 'satellite', label: 'Satellite View', icon: <Building className="w-4 h-4" /> },
                  { id: 'directions', label: 'Driving Directions', icon: <Navigation className="w-4 h-4" /> }
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => setActiveMapTab(b.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-display uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer ${
                      activeMapTab === b.id
                        ? 'bg-brand-blue text-white'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {b.icon}
                    <span>{b.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Travel Guide Panel (Col-5) */}
            <div className="lg:col-span-5 bg-white border border-gray-150 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2.5 mb-4 border-b border-gray-100 pb-3">
                  <ShieldAlert className="w-5 h-5 text-brand-gold shrink-0" />
                  <h4 className="font-bold text-brand-blue font-display text-sm uppercase tracking-wide">Ekiti Transit Security</h4>
                </div>
                
                <p className="text-xs text-gray-600 leading-relaxed space-y-3 font-sans">
                  The town of <strong>Iloro-Ekiti</strong> is celebrated as one of the most serene, agriculturally abundant, and structurally peaceful areas in South-Western Nigeria.
                </p>

                <ul className="list-disc pl-5 text-[11px] text-gray-500 mt-4 space-y-2 font-sans">
                  <li><strong>Uninterrupted Studies:</strong> Free from the typical traffic, air pollution, and municipal noise of commercial centers.</li>
                  <li><strong>Security Patrols:</strong> Constant institutional security guards paired with national police checkpoints ensure a highly protected campus.</li>
                  <li><strong>Stable Microgrid:</strong> Solar farm installations provide stable electricity to computing labs and residential hostels.</li>
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-gray-100 text-center">
                <p className="text-[10px] text-gray-400 font-mono">Location Coordinates: 7°50'18.6"N 5°04'05.5"E</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
