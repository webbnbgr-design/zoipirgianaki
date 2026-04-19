import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Scale, Gavel, GraduationCap, ShieldCheck, ChevronRight, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Αρχική', href: '#' },
    { name: 'Η Δικηγόρος', href: '#the-lawyer' },
    { name: 'Τομείς Δικαίου', href: '#services' },
    { name: 'Ποινικό & Εγκληματολογία', href: '#criminal' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        <div className="flex flex-col">
          <span className={`font-serif text-2xl font-bold tracking-tight ${scrolled ? 'text-[#0f172a]' : 'text-white'}`}>
            ΖΩΗ ΠΥΡΓΙΑΝΑΚΗ
          </span>
          <span className={`text-[10px] uppercase tracking-widest font-semibold ${scrolled ? 'text-[#c5a059]' : 'text-[#c5a059]'}`}>
            ΔΙΚΗΓΟΡΟΣ • ΜΔΕ ΠΟΙΝΙΚΩΝ ΕΠΙΣΤΗΜΩΝ
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors ${scrolled ? 'text-[#0f172a] hover:text-[#c5a059]' : 'text-white hover:text-[#c5a059]'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="tel:6936595197"
            className="bg-[#c5a059] text-white px-6 py-2.5 rounded-sm text-sm font-bold hover:bg-opacity-90 transition-all shadow-lg"
          >
            693 659 5197
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X className={scrolled ? 'text-[#0f172a]' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-[#0f172a]' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[#0f172a] text-lg font-serif border-b border-gray-100 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:6936595197"
              className="bg-[#0f172a] text-white text-center py-3 rounded-sm font-bold tracking-wider"
            >
              ΚΛΗΣΗ: 693 659 5197
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with Gradient and Pattern */}
      <div className="absolute inset-0 z-0 bg-[#0f172a]">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-block text-[#c5a059] font-semibold tracking-[0.2em] text-sm mb-4 uppercase">
            Επιστημονική Εξειδίκευση & Σύγχρονη Δικηγορία
          </span>
          <h1 className="text-white text-5xl md:text-7xl font-serif leading-tight mb-8">
            Εξειδικευμένη νομική υποστήριξη <span className="italic text-[#c5a059]">με επίκεντρο</span> τις Ποινικές Επιστήμες.
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
            Αποτελεσματική εκπροσώπηση και προστασία των δικαιωμάτων σας, βασισμένη στην άριστη ακαδημαϊκή κατάρτιση και τη δυναμική προσέγγιση κάθε υπόθεσης.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden bg-legal-gold text-white px-10 py-5 rounded-sm font-bold text-center tracking-wider transition-all shadow-2xl flex items-center justify-center gap-3"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative">ΠΡΟΓΡΑΜΜΑΤΙΣΜΟΣ ΡΑΝΤΕΒΟΥ</span>
              <ChevronRight size={18} className="relative group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href="tel:6936595197"
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
              whileTap={{ scale: 0.98 }}
              className="border-2 border-white/20 text-white backdrop-blur-md px-10 py-5 rounded-sm font-bold text-center tracking-wider transition-all flex items-center justify-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center group-hover:bg-red-500/40 transition-colors">
                <Phone size={20} className="text-red-400 group-hover:rotate-12 transition-transform" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-white/60 mb-0.5">ΕΠΕΙΓΟΥΣΑ ΑΝΑΓΚΗ</span>
                <span className="block text-lg">693 659 5197</span>
              </div>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical badge */}
      <div className="absolute right-0 bottom-0 hidden lg:flex flex-col items-center gap-4 py-12 px-6 border-l border-white/10 text-white/50">
        <span className="[writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.3em] font-bold">ESTABLISHED IN HERAKLION</span>
        <div className="w-[1px] h-20 bg-[#c5a059]/50"></div>
      </div>
    </section>
  );
};

const SectionHeading = ({ subtitle, title, centered = false }: { subtitle: string; title: string; centered?: boolean }) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    <span className="text-[#c5a059] font-bold tracking-[0.3em] text-xs uppercase mb-3 block">{subtitle}</span>
    <h2 className="text-3xl md:text-5xl font-serif text-[#0f172a]">{title}</h2>
  </div>
);

const About = () => {
  return (
    <section id="the-lawyer" className="py-24 bg-[#fdfcf0]/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-legal-navy rounded-sm relative z-10 shadow-2xl flex items-center justify-center border border-legal-gold/20">
              <div className="text-legal-gold/10 absolute inset-0 flex items-center justify-center select-none overflow-hidden">
                <span className="text-[200px] font-serif rotate-12 opacity-5">Π</span>
              </div>
              <Scale size={120} className="text-legal-gold/20" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-full h-full border-[1px] border-[#c5a059] z-0 translate-x-3 translate-y-3"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading subtitle="Η ΔΙΚΗΓΟΡΟΣ" title="Ζωή Πυργιανάκη" />
            <div className="space-y-6 text-slate-700 text-lg leading-relaxed">
              <p>
                Απόφοιτος της <strong>Νομικής Σχολής του Δημοκριτείου Πανεπιστημίου Θράκης (ΔΠΘ)</strong>, η Ζωή Πυργιανάκη συνδυάζει το στέρεο ακαδημαϊκό υπόβαθρο με μια σύγχρονη και δυναμική ματιά στη δικηγορία.
              </p>
              <p>
                Κατέχει <strong>Μεταπτυχιακό Δίπλωμα Ειδίκευσης (ΜΔΕ) στις Ποινικές και Εγκληματολογικές Επιστήμες</strong>, γεγονός που της επιτρέπει να προσεγγίζει τις υποθέσεις όχι μόνο νομικά, αλλά και εγκληματολογικά, προσφέροντας μια ολοκληρωμένη στρατηγική υπεράσπισης.
              </p>
              <p className="italic font-medium text-[#0f172a]">
                Το γραφείο της κ. Πυργιανάκη (Γιαμαλάκη 20-22, Ηράκλειο) δεσμεύεται για την παροχή έγκυρων νομικών υπηρεσιών, με απόλυτη εχεμύθεια και προσήλωση στο συμφέρον του εντολέα.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <GraduationCap className="text-[#c5a059]" size={32} />
                <span className="font-serif font-bold text-lg text-[#0f172a]">Ακαδημαϊκή Αριστεία</span>
                <p className="text-sm text-slate-500">Νομική ΔΠΘ & ΜΔΕ Ποινικών Επιστημών.</p>
              </div>
              <div className="flex flex-col gap-2">
                <ShieldCheck className="text-[#c5a059]" size={32} />
                <span className="font-serif font-bold text-lg text-[#0f172a]">Απόλυτη Προστασία</span>
                <p className="text-sm text-slate-500">Προάσπιση δικαιωμάτων σε κάθε στάδιο.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const serviceList = [
    {
      icon: <Gavel size={32} />,
      title: 'Ποινικό Δίκαιο',
      description: 'Εξειδικευμένη υπεράσπιση και εκπροσώπηση σε όλο το φάσμα της ποινικής διαδικασίας (Προδικασία, Ακροατήριο).',
      extra: 'Ειδίκευση σε εγκλήματα κατά της ζωής, περιουσίας & ναρκωτικά.'
    },
    {
      icon: <Scale size={32} />,
      title: 'Αστικό & Οικογενειακό Δίκαιο',
      description: 'Διαχείριση υποθέσεων διαζυγίου, επιμέλειας, κληρονομικών και εμπραγμάτων διαφορών με σύγχρονη μεθοδολογία.',
      extra: 'Επίλυση διαφορών με έμφαση στη στρατηγική διαπραγμάτευση.'
    },
    {
      icon: <ShieldCheck size={32} />,
      title: 'Νομική Συμβουλευτική',
      description: 'Στρατηγική καθοδήγηση για ιδιώτες και επιχειρήσεις με σκοπό την πρόληψη νομικών κινδύνων.',
      extra: 'Προληπτικός έλεγχος συμβάσεων και νομικός έλεγχος.'
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading subtitle="ΤΟΜΕΙΣ ΔΙΚΑΙΟΥ" title="Εξειδικευμένες Νομικές Υπηρεσίες" centered />
        
        <div className="grid md:grid-cols-3 gap-8">
          {serviceList.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-10 border border-gray-100 hover:border-[#c5a059]/30 hover:bg-[#fdfcf0]/20 transition-all duration-500 relative flex flex-col h-full"
            >
              <div className="text-[#c5a059] mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="text-2xl font-serif text-[#0f172a] mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6 flex-grow">{service.description}</p>
              <p className="text-xs font-semibold text-[#c5a059] tracking-wider uppercase border-t border-gray-100 pt-4">{service.extra}</p>
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="text-[#c5a059]" size={20} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CriminalFocus = () => {
  return (
    <section id="criminal" className="py-24 bg-[#0f172a] text-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none flex items-center justify-center">
        <div className="text-[400px] font-serif select-none">Δ</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 font-serif">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#c5a059] font-sans font-bold tracking-[0.3em] text-xs uppercase mb-4 block underline underline-offset-8 decoration-1">ΤΟ ΠΛΕΟΝΕΚΤΗΜΑ</span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Ποινικό Δίκαιο <br/> & <span className="italic">Εγκληματολογία</span></h2>
            <p className="text-white/70 text-xl font-sans leading-relaxed mb-12">
              Η εξειδίκευση σε επίπεδο Μεταπτυχιακού Διπλώματος (ΜΔΕ) στις Ποινικές Επιστήμες επιτρέπει στο γραφείο μας να αναλύει τις υποθέσεις μέσα από το πρίσμα της σύγχρονης εγκληματολογικής σκέψης, συνδυάζοντας την επιστημονική θεωρεία με την πρακτική υπεράσπιση.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-10 font-sans">
              <div className="border-l border-[#c5a059]/40 pl-6">
                <span className="text-[#c5a059] font-bold text-lg mb-2 block tracking-tight">Ολοκληρωμένη Υπεράσπιση</span>
                <p className="text-sm text-white/50 leading-relaxed">Από το στάδιο της προανάκρισης έως το Εφετείο, εξασφαλίζουμε ότι κάθε δικονομικό δικαίωμα αξιοποιείται στο έπακρο.</p>
              </div>
              <div className="border-l border-[#c5a059]/40 pl-6">
                <span className="text-[#c5a059] font-bold text-lg mb-2 block tracking-tight">Εγκληματολογική Προσέγγιση</span>
                <p className="text-sm text-white/50 leading-relaxed">Βαθιά γνώση του φαινομένου της εγκληματικότητας, που αποτελεί κρίσιμο εργαλείο για τον χειρισμό σύνθετων υποθέσεων.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading subtitle="ΕΠΙΚΟΙΝΩΝΙΑ" title="Στοιχεία Γραφείου" />
            <p className="text-slate-600 mb-12 text-lg">
              Το γραφείο μας βρίσκεται στην καρδιά του Ηρακλείου. Είμαστε στη διάθεσή σας για οποιαδήποτε νομική συμβουλή ή επείγον ποινικό ζήτημα.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#fdfcf0] flex items-center justify-center rounded-sm shrink-0 border border-[#c5a059]/20">
                  <MapPin className="text-[#c5a059]" size={24} />
                </div>
                <div>
                  <h4 className="text-[#0f172a] font-serif font-bold text-xl mb-1">Διεύθυνση</h4>
                  <p className="text-slate-500 italic">Γιαμαλάκη 20-22, Ηράκλειο Κρήτης, 71202</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#fdfcf0] flex items-center justify-center rounded-sm shrink-0 border border-[#c5a059]/20">
                  <Phone className="text-[#c5a059]" size={24} />
                </div>
                <div>
                  <h4 className="text-[#0f172a] font-serif font-bold text-xl mb-1">Τηλέφωνο Επικοινωνίας</h4>
                  <a href="tel:6936595197" className="text-2xl font-sans font-bold text-[#0f172a] tracking-tight hover:text-[#c5a059] transition-colors">693 659 5197</a>
                  <p className="text-slate-400 text-sm mt-1">Διαθέσιμο 24/7 για επείγοντα ποινικά ζητήματα.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[450px] bg-slate-50 rounded-sm relative overflow-hidden border border-gray-100 shadow-inner flex flex-col items-center justify-center p-12 text-center"
          >
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:15px_15px]"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-legal-cream rounded-full flex items-center justify-center mx-auto mb-6 border border-legal-gold/30">
                <MapPin className="text-legal-gold" size={32} />
              </div>
              <h3 className="font-serif text-2xl text-legal-navy mb-4">Επισκεφθείτε το Γραφείο μας</h3>
              <p className="text-slate-500 mb-8 max-w-sm mx-auto">
                Βρισκόμαστε στην οδό Γιαμαλάκη 20-22, στον κεντρικό ιστό του Ηρακλείου, προσφέροντας εύκολη πρόσβαση και άμεση εξυπηρέτηση.
              </p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Γιαμαλάκη+20-22+Ηράκλειο" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-legal-navy text-white px-8 py-3 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-legal-gold transition-all"
              >
                ΠΡΟΒΟΛΗ ΣΤΟ GOOGLE MAPS
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-white/40 py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="md:col-span-1">
            <h3 className="text-white font-serif text-2xl font-bold mb-2 tracking-tight uppercase">Ζωή Πυργιανάκη</h3>
            <p className="text-[10px] tracking-[0.2em] text-[#c5a059] font-bold mb-6">ΔΙΚΗΓΟΡΟΣ • ΜΔΕ ΠΟΙΝΙΚΩΝ ΕΠΙΣΤΗΜΩΝ</p>
            <p className="text-sm leading-relaxed max-w-xs">
              Επιστημονική κατάρτιση και δυναμική υπεράσπιση των δικαιωμάτων σας με επίκεντρο τις Ποινικές και Εγκληματολογικές Επιστήμες.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-serif font-bold mb-6 italic">Σύνδεσμοι</h4>
            <ul className="text-sm space-y-4 font-sans">
              <li><a href="#" className="hover:text-white transition-colors">Αρχική</a></li>
              <li><a href="#the-lawyer" className="hover:text-white transition-colors">Η Δικηγόρος</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Τομείς Δικαίου</a></li>
              <li><a href="#criminal" className="hover:text-white transition-colors">Ποινικό & Εγκληματολογία</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold mb-6 italic">Επικοινωνία</h4>
            <ul className="text-sm space-y-4 font-sans">
              <li className="flex items-center gap-3"><MapPin size={14} className="text-[#c5a059]" /> Γιαμαλάκη 20-22, Ηράκλειο</li>
              <li className="flex items-center gap-3 underline underline-offset-4 decoration-[#c5a059]/40"><Phone size={14} className="text-[#c5a059]" /> 693 659 5197</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-widest font-medium">
          <p>&copy; {new Date().getFullYear()} Δικηγορικό Γραφείο Ζωή Πυργιανάκη.</p>
          <p className="opacity-40">ΔΕΟΝΤΟΛΟΓΙΑ & ΕΠΑΓΓΕΛΜΑΤΙΣΜΟΣ</p>
        </div>
      </div>
    </footer>
  );
};

const Philosophy = () => {
  const principles = [
    {
      title: 'Επιστημονική Αριστεία',
      text: 'Η νομική επιστήμη εξελίσσεται. Παραμένουμε στην αιχμή των εξελίξεων μέσω συνεχούς έρευνας και εξειδίκευσης στις Ποινικές Επιστήμες.',
      number: '01'
    },
    {
      title: 'Στρατηγική Σκέψη',
      text: 'Κάθε υπόθεση είναι μοναδική. Σχεδιάζουμε εξατομικευμένες στρατηγικές που στοχεύουν στην αποτελεσματική προάσπιση των συμφερόντων σας.',
      number: '02'
    },
    {
      title: 'Ανθρωποκεντρική Προσέγγιση',
      text: 'Πίσω από κάθε δικογραφία υπάρχει ένας άνθρωπος. Δεσμευόμαστε για μια ειλικρινή συνεργασία με επίκεντρο τον σεβασμό και την εμπιστοσύνη.',
      number: '03'
    }
  ];

  return (
    <section className="py-32 bg-white border-y border-gray-100 overflow-hidden relative">
      <div className="absolute left-10 top-20 text-[300px] font-serif text-slate-50 select-none pointer-events-none">Φ</div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading subtitle="ΟΙ ΑΞΙΕΣ ΜΑΣ" title="Νομική Φιλοσοφία & Αρχές" centered />
        
        <div className="grid md:grid-cols-3 gap-12 mt-20">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative group"
            >
              <span className="block text-6xl font-serif text-legal-gold/20 mb-6 group-hover:text-legal-gold/40 transition-colors uppercase">{p.number}</span>
              <h3 className="text-2xl font-serif text-legal-navy mb-4 border-b border-legal-gold/10 pb-4">{p.title}</h3>
              <p className="text-slate-500 leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: 'Πρώτη Συμβουλευτική', desc: 'Ανάλυση του ιστορικού και αξιολόγηση των νομικών δεδομένων της υπόθεσης.' },
    { title: 'Στρατηγικός Σχεδιασμός', desc: 'Διαμόρφωση της βέλτιστης γραμμής υπεράσπισης με βάση τη νομολογία και τα στοιχεία.' },
    { title: 'Δικονομικός Χειρισμός', desc: 'Σύνταξη υπομνημάτων, προτάσεων και εκπροσώπηση σε όλα τα στάδια της διαδικασίας.' },
    { title: 'Δικαστική Εκπροσώπηση', desc: 'Δυναμική παρουσία στο ακροατήριο με στόχο τη βέλτιστη δυνατή έκβαση.' }
  ];

  return (
    <section className="py-32 bg-legal-cream/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeading subtitle="Η ΔΙΑΔΙΚΑΣΙΑ" title="Η Πορεία της Υπεράσπισης" />
            <p className="text-slate-600 text-lg mb-12">
              Η νομική διαδικασία απαιτεί μεθοδικότητα και ακρίβεια. Ακολουθούμε ένα δομημένο πλάνο ενεργειών για να εξασφαλίσουμε τη θωράκιση των δικαιωμάτων σας.
            </p>
            <div className="space-y-4">
              {steps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 items-start group"
                >
                  <div className="w-10 h-10 rounded-full border border-legal-gold flex items-center justify-center shrink-0 font-serif text-legal-navy group-hover:bg-legal-gold group-hover:text-white transition-all">
                    {i + 1}
                  </div>
                  <div className="border-b border-gray-100 pb-4 w-full">
                    <h4 className="text-lg font-serif font-bold text-legal-navy mb-1">{step.title}</h4>
                    <p className="text-sm text-slate-500">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-legal-navy rounded-sm shadow-2xl flex items-center justify-center p-12 overflow-hidden border border-legal-gold/20">
               <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:30px_30px]"></div>
               <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="w-full h-full border-2 border-legal-gold/10 rounded-full flex items-center justify-center p-8 border-dashed"
               >
                 <div className="w-full h-full border border-legal-gold/20 rounded-full flex items-center justify-center p-8">
                   <Gavel size={140} className="text-legal-gold/30" />
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: 'Ποια είναι η σημασία της προδικασίας στις ποινικές υποθέσεις;',
      a: 'Η προδικασία είναι το κρισιμότερο στάδιο, καθώς εκεί θεμελιώνεται η υπερασπιστική γραμμή και συλλέγονται τα αποδεικτικά μέσα που θα κρίνουν την έκβαση στο ακροατήριο.'
    },
    {
      q: 'Τι προσφέρει η εγκληματολογική προσέγγιση σε μια υπεράσπιση;',
      a: 'Επιτρέπει την βαθύτερη κατανόηση των αιτίων της πράξης και της προσωπικότητας του δράστη, προσφέροντας ισχυρότερα επιχειρήματα για την επιμέτρηση της ποινής ή την αθώωση.'
    },
    {
      q: 'Πώς διασφαλίζεται η εχεμύθεια στις υποθέσεις που αναλαμβάνετε;',
      a: 'Το δικηγορικό απόρρητο είναι ιερό. Κάθε πληροφορία που μοιράζεστε προστατεύεται απόλυτα από το νόμο και τη δεοντολογία μας.'
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <SectionHeading subtitle="ΣΥΧΝΕΣ ΕΡΩΤΗΣΕΙΣ" title="Απαντήσεις σε Νομικά Ζητήματα" centered />
        
        <div className="mt-16 space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.q}
              className="border border-gray-100 rounded-sm overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full text-left p-6 flex justify-between items-center bg-legal-cream/5 hover:bg-legal-cream/10 transition-colors"
              >
                <span className="font-serif text-xl text-legal-navy">{faq.q}</span>
                <ChevronRight className={`text-legal-gold transition-transform duration-300 ${activeIndex === i ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-500 leading-relaxed bg-legal-cream/5 border-t border-gray-50/50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ScrollProgress = () => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      setWidth((scrollPos / scrollTotal) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[60] pointer-events-none">
      <div className="h-full bg-legal-gold transition-all duration-100 ease-out" style={{ width: `${width}%` }}></div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-[#c5a059]/30 selection:text-[#0f172a] bg-white scroll-smooth">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Philosophy />
        
        {/* Decorative Vertical Rail */}
        <div className="fixed left-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-12 pointer-events-none z-40">
           <div className="w-[1px] h-32 bg-legal-gold/20"></div>
           <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] uppercase tracking-[0.4em] font-bold text-legal-navy/20">
             ADVANCED CRIMINAL DEFENSE & CRIMINOLOGY
           </span>
           <div className="w-[1px] h-32 bg-legal-gold/20"></div>
        </div>

        <Services />
        <CriminalFocus />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
