import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Wind, ChevronDown, User, Users, MapPin, Clock, MessageCircle, Info, CheckCircle2, XCircle, Instagram, ChevronLeft, ChevronRight, Phone, Mail } from 'lucide-react';
import { db, signInAnonymous } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import emailjs from '@emailjs/browser';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Herken jij jezelf?', href: '#reality-journey' },
    { name: 'Werkwijze', href: '#werkwijze' },
    { name: 'Aanbod', href: '#methode' },
    { name: 'Over Martin', href: '#over' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="fixed w-full z-50 top-0">
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3 border-b border-powder-blue/25' : 'bg-bg-base/80 backdrop-blur-sm py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center gap-8">
          {/* Zone 1: Brand wordmark */}
          <a 
            href="#" 
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-blue rounded-lg"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img 
              src="https://i.ibb.co/LdxFtVKT/logo.png" 
              alt="Nieuwe Adem Logo" 
              className="h-10 md:h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-xl md:text-2xl font-semibold tracking-tight text-slate-blue whitespace-nowrap shrink-0">
              Nieuwe Adem
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium tracking-wide text-text-dark/80 hover:text-slate-blue hover:underline underline-offset-4 decoration-slate-blue/40 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="#contact-form"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 bg-leaf-green-dark text-white text-sm font-medium rounded-full hover:bg-forest-green transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0"
            >
              Contact
            </a>

            <button
              className="lg:hidden p-2 -mr-2 text-slate-blue hover:text-text-dark transition-colors rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-blue"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Sluit menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col space-y-4 lg:hidden border-t border-powder-blue/25"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-medium text-text-dark/90 hover:text-slate-blue py-1.5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-leaf-green-dark text-white text-center font-medium rounded-full mt-2 shadow-sm hover:bg-forest-green transition-colors whitespace-nowrap"
              >
                Contact
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

const SlideImage = ({ src, alt, priority }: { src: string, alt: string, priority: boolean }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-powder-blue/10">
      {/* Blurred background layer using the same image */}
      {isLoaded && (
        <img
          src={src}
          alt=""
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 object-cover w-full h-full scale-125 blur-2xl opacity-40 transition-opacity duration-1000"
          referrerPolicy="no-referrer"
        />
      )}
      
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-soft-lavender/30 animate-pulse">
        </div>
      )}
      
      {/* Main Foreground Image */}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        loading={priority ? "eager" : "lazy"}
        className={`relative z-10 object-contain w-full h-full transition-all duration-700 ${isLoaded ? 'opacity-100 blur-none scale-100' : 'opacity-0 blur-md scale-95'}`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

const ImageSlideshow = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images]);

  // Preload next image
  useEffect(() => {
    if (images.length > 1) {
      const nextIndex = (currentIndex + 1) % images.length;
      const img = new Image();
      img.src = images[nextIndex];
    }
  }, [currentIndex, images]);

  return (
    <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-xl bg-powder-blue/20">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <SlideImage 
            src={images[currentIndex]} 
            alt={`Praktijkruimte slide ${currentIndex + 1}`} 
            priority={currentIndex === 0}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const Hero = () => {
  const heroImages = [
    "https://i.ibb.co/99p59PJW/IMG-20260515-142332aang.jpg",
    "https://i.ibb.co/Cp5Bh1zH/IMG-20260515-142531aang.jpg",
    "https://i.ibb.co/R4BBkvQx/IMG-20260515-142622aang.jpg",
    "https://i.ibb.co/chNDxFPF/IMG-20260515-142939aang.jpg",
    "https://i.ibb.co/wNhXLLSw/IMG-20260515-142957aang.jpg",
    "https://i.ibb.co/YBQLGvFv/IMG-20260515-143010aang.jpg",
    "https://i.ibb.co/Dh8FJpd/IMG-20260515-143335aang.jpg",
    "https://i.ibb.co/cXTj6JZs/IMG-20260515-143343aang.jpg",
    "https://i.ibb.co/PZbCFrgF/IMG-20260515-143353aang.jpg",
    "https://i.ibb.co/tM3D5nmZ/IMG-20260515-143404aang.jpg",
    "https://i.ibb.co/hJs4W3S7/IMG-20260515-145604aang.jpg",
    "https://i.ibb.co/b5MRxbYL/IMG-20260515-145855aang.jpg",
    "https://i.ibb.co/PGSXTrB1/IMG-20260515-145916aang.jpg"
  ];

  const trustSignals = [
    {
      title: "Ruach Ademcentrum",
      subtitle: "Gecertificeerd Ademcoach"
    },
    {
      title: "5.0 ★ Google Reviews",
      subtitle: "Ervaringen uit de praktijk"
    },
    {
      title: "Bergen op Zoom",
      subtitle: "Veilige, rustige praktijkruimte"
    },
    {
      title: "Zorgachtergrond",
      subtitle: "Persoonlijk Begeleider"
    }
  ];

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden bg-bg-base">
      {/* Soft decorative background elements */}
      <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-soft-lavender/45 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-powder-blue/25 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-slate-blue mb-4">
              Adem als startpunt voor verandering
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold text-slate-blue leading-[1.15] tracking-tight mb-6 text-balance">
              Van overleven naar voluit leven.
            </h1>
            <p className="text-base md:text-lg text-text-dark/85 mb-8 leading-relaxed max-w-xl">
              In een wereld die nooit uitstaat, is je ademhaling de directe weg terug naar jezelf. Het is de snelste manier om je zenuwstelsel te kalmeren: door je adempatroon te optimaliseren, geef je je lichaam het signaal dat het veilig is. Wetenschappelijk onderbouwd, fysiek voelbaar. Spanning maakt plaats voor ruimte, en energie gaat weer stromen.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact-form"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-leaf-green-dark text-white text-base font-medium rounded-full hover:bg-forest-green transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0"
              >
                Plan een kennismaking
              </a>
              <a
                href="#methode"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('methode')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-slate-blue border border-powder-blue/70 text-base font-medium rounded-full hover:border-slate-blue hover:bg-white/80 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Bekijk aanbod
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 relative min-h-[340px] md:min-h-[440px] lg:min-h-[480px] w-full"
          >
            <ImageSlideshow images={heroImages} />
          </motion.div>
        </div>

        {/* Full-Width Trust & Credentials Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mt-14 md:mt-16 pt-8 border-t border-powder-blue/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-powder-blue/35"
        >
          {trustSignals.map((signal, idx) => (
            <div key={idx} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <p className="font-display text-base md:text-lg font-semibold text-slate-blue">
                {signal.title}
              </p>
              <p className="text-sm text-text-light mt-1">
                {signal.subtitle}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="over" className="py-24 md:py-32 relative bg-bg-base overflow-hidden">
      {/* Clearly visible background image from practice space */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co/Dh8FJpd/IMG-20260515-143335aang.jpg')" }}
      />
      <div className="absolute inset-0 bg-bg-base/55 backdrop-blur-[1px]" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 items-stretch gap-10 md:gap-14 relative z-10">
        <div className="md:col-span-5">
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] md:h-full shadow-xl border-4 border-white/90 bg-white">
            <img 
              src="https://i.ibb.co/hJs4W3S7/IMG-20260515-145604aang.jpg" 
              alt="Martin - Ademcoach" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="md:col-span-7 flex">
          <div className="bg-white/95 backdrop-blur-md p-8 md:p-12 rounded-[2rem] shadow-lg border border-powder-blue/25 flex flex-col justify-center w-full">
            <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
              Kennismaking
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue mb-3 text-balance">
              Over Martin
            </h2>
            <h3 className="text-lg md:text-xl text-slate-blue/85 font-medium mb-6">
              Geef je adem de ruimte, geef jezelf rust.
            </h3>
            <div className="space-y-5 text-text-dark/85 text-base md:text-lg leading-relaxed">
              <p>
                Ik ben Martin, mijn eigen reis met ademwerk begon vanuit een zoektocht naar een betere balans tussen mijn werk en privéleven. Pas toen ik zelf een verbonden ademhalingssessie ontving, ervaarde ik de werkelijke kracht en helende potentie van de adem. Die ervaring was zo’n eye-opener dat ik besloot het eigen te maken en nadat ik mijn opleiding bij het Ruach ademcentrum had afgerond, deze kennis door gaan geven.
              </p>
              <p>
                Naast mijn werk als gecertificeerd ademcoach ben ik werkzaam als <a href="https://www.sdw.nl/over-sdw/ervaringen/stap-voor-stap-krijgt-michael-zijn-leven-terug" target="_blank" rel="noopener noreferrer" className="text-slate-blue underline underline-offset-4 hover:text-leaf-green-dark transition-colors font-medium">Persoonlijk Begeleider in de gehandicaptenzorg.</a> Het begeleiden van mensen zit in mijn natuur; ik ben geduldig, rustig en empathisch. Tijdens mijn ademsessies creëer ik een veilige bedding waarin ik werk met zachtheid, lichte aanraking, drukpunten, muziek, geluid en energie.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SessionProcess = () => {
  const steps = [
    {
      step: "01",
      title: "Intake & Intentie",
      meta: "Voorbereiding · ca. 15 min",
      desc: "We nemen rustig de tijd om kennis te maken, je hulpvraag of spanning te bespreken en een heldere intentie voor de sessie neer te zetten."
    },
    {
      step: "02",
      title: "De Verbonden Ademsessie",
      meta: "Ademwerk · ca. 50 min",
      desc: "Terwijl je comfortabel en warm ligt, begeleid ik je in een vloeiend ademritme. Met stem, muziek en eventueel lichte drukpunten ontstaat er ruimte om los te laten."
    },
    {
      step: "03",
      title: "Rust & Integratie",
      meta: "Landen & nazorg · ca. 25 min",
      desc: "Na de actieve ademfase volgt een diepe rustfase zodat je zenuwstelsel kan kalmeren en je lichaam alles integreert. We sluiten af met een korte nabespreking."
    }
  ];

  return (
    <section id="werkwijze" className="py-24 md:py-28 relative bg-white overflow-hidden border-y border-powder-blue/25">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
            Van intake tot integratie
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance mb-4">
            Zo verloopt een ademsessie
          </h2>
          <p className="text-base md:text-lg text-text-dark/80 leading-relaxed">
            Een sessie is een veilig en gestructureerd proces, volledig afgestemd op jouw tempo en wat er op dat moment nodig is.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-bg-base/70 p-8 md:p-9 rounded-2xl border border-powder-blue/35 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-5 pb-4 border-b border-powder-blue/30">
                  <span className="font-display text-3xl font-semibold text-slate-blue tabular-nums">
                    {item.step}.
                  </span>
                  <span className="text-xs font-medium text-text-light">
                    {item.meta}
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-medium text-text-dark mb-3">
                  {item.title}
                </h3>
                <p className="text-text-dark/80 text-base leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact-form"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center px-8 py-3.5 bg-leaf-green-dark text-white text-base font-medium rounded-full hover:bg-forest-green transition-colors duration-200 shadow-sm whitespace-nowrap shrink-0"
          >
            Plan een sessie
          </a>
        </div>
      </div>
    </section>
  );
};

const Aanbod = () => {
  return (
    <section 
      id="methode" 
      className="py-24 md:py-32 relative bg-bg-base overflow-hidden"
    >
      {/* Background Image from practice space - clearly visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co/R4BBkvQx/IMG-20260515-142622aang.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/80 via-bg-base/55 to-bg-base/75 backdrop-blur-[1px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
            Begeleiding op maat
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance mb-4">
            Aanbod & Tarieven
          </h2>
          <p className="text-base md:text-lg text-text-dark/85 leading-relaxed">
            Kies de sessie die bij je past of vraag naar andere mogelijkheden. Of je nu een eerste stap wilt zetten of klaar bent voor een dieper traject, ik begeleid je graag op jouw pad naar meer rust en ruimte.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Ademsessie Individueel",
              price: <span className="tabular-nums">€ 80,00</span>,
              details: [
                { icon: <User size={18} />, text: "1 ademsessie" },
                { icon: <MapPin size={18} />, text: "Locatie: Bergen op Zoom" },
                { icon: <Clock size={18} />, text: "Tijd: ca 90 min" },
                { icon: <MessageCircle size={18} />, text: "+ intakegesprek" }
              ],
              buttonText: "Neem contact op",
              buttonHref: "#contact-form",
              isExternal: false
            },
            {
              title: "Adempakket Individueel",
              price: <span className="tabular-nums">€ 299,00</span>,
              details: [
                { icon: <User size={18} />, text: "4 ademsessies" },
                { icon: <MapPin size={18} />, text: "Locatie: Bergen op Zoom" },
                { icon: <Clock size={18} />, text: "Tijd: ca 90 min per sessie" },
                { icon: <MessageCircle size={18} />, text: "+ intakegesprek & opvolging" }
              ],
              buttonText: "Neem contact op",
              buttonHref: "#contact-form",
              isExternal: false
            },
            {
              title: "Ademcirkel",
              price: (
                <a 
                  href="https://hipsy.nl/nieuwe-adem" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-2xl md:text-3xl text-leaf-green-dark hover:underline font-semibold transition-colors"
                >
                  Zie Hipsy!
                </a>
              ),
              details: [
                { icon: <Users size={18} />, text: "Groepssessie" },
                { icon: <MapPin size={18} />, text: "Locatie: Bergen op Zoom" },
                { icon: <Clock size={18} />, text: "Tijd: ca 120 min" },
                { icon: <Info size={18} />, text: "Verbonden ademen in veilige bedding" }
              ],
              buttonText: "Zie Hipsy!",
              buttonHref: "https://hipsy.nl/nieuwe-adem",
              isExternal: true
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-[2rem] border border-powder-blue/30 shadow-md hover:border-slate-blue/40 hover:shadow-xl transition-all duration-200 flex flex-col h-full text-center"
            >
              <h3 className="font-display text-2xl font-medium text-text-dark mb-4">{item.title}</h3>
              <div className="mb-8 flex justify-center items-center min-h-[64px]">
                <div className="text-3xl md:text-4xl font-semibold text-slate-blue">{item.price}</div>
              </div>
              
              <ul className="space-y-3.5 mb-10 flex-grow border-t border-powder-blue/25 pt-6 text-left">
                {item.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-text-dark/85 text-sm md:text-base">
                    <span className="text-slate-blue shrink-0 mt-0.5">{detail.icon}</span>
                    <span className="leading-relaxed">{detail.text}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href={item.buttonHref || "#contact-form"}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                onClick={!item.isExternal ? (e) => {
                  e.preventDefault();
                  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                } : undefined}
                className="w-full py-3.5 px-6 rounded-full font-medium transition-colors duration-200 shadow-sm text-center block bg-leaf-green-dark text-white hover:bg-forest-green whitespace-nowrap"
              >
                {item.buttonText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [visibleReviewCount, setVisibleReviewCount] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  const googleReviews = [
    { name: "Inge Thoen", text: "Martin heeft kennis van zaken, zijn voorbereiding op de sessie heeft hij met mij van te voren uitgebreid doorgenomen. Tijdens de sessie voelde ik me erg op mijn gemak, zijn stem is heel prettig om naar te luisteren, wat maakte dat ik het als heel fijn en ontspannen heb ervaren." },
    { name: "Remon Kleijn", text: "Martin is een fijn en rustig persoon. Hij begeleid je goed. En stelt je erg op je gemak. Ben normaal best gesloten. Maar tijdens de ademsessie kwamen er de nodige emoties los. Na de sessie wordt er veel aandacht gegeven. En voelde mij hierdoor erg ontspannen en opgelucht. Zitten er emoties vast. Zou ii de ademsessie erg aanraden." },
    { name: "Francien Klap", text: "In 1 woord WOW!!! Als ik iets heel erg belangrijk vind is het wel je veilig voelen bij een therapeut! Ik heb bij Martin een liefdevolle, zachte en veilige bedding ervaren. Van het begin tot het eind van de sessie een goede uitleg gehad en een hele fijne begeleiding. Er kwam het nodige los en ik kijk nu al uit naar een volgende sessie! Al veel healing werk gedaan, en op dit moment brengt mij dit weer een stap verder en dichter naar mijn ware zelf. Dankjewel Martin ❤️" },
    { name: "Sofie Stes", text: "De ademsessie was een mooie ervaring. Martin's begeleiding was rustig, ontspannen en professioneel. Aangename praktijkruimte. Zeker een aanrader." },
    { name: "Brigitte Wensveen", text: "Als je een rustige ademcoach zoekt ben je bij Martin aan het goede adres. Martin is een echt mensenmens en neemt de tijd om een ontspannen omgeving te creëren waarin je je veilig kunt voelen. Hij begeleidt je vakkundig door de ademsessie en heeft oog voor wat er met je gebeurt en zegt op de juiste momenten de juiste dingen, zeker niet te veel maar ook niet te weinig. Na de ademsessie zat ik meer ontspannen in mijn lijf en was ik verbaasd hoeveel er los geademd was waarvan ik me niet eens bewust was dat het vastzat. Dank je wel Martin." },
    { name: "Sabine", text: "Martin is een warm persoon die zich inleeft en een persoonlijke aanpak heeft. Hij legt goed uit wat je kunt verwachten en stemt muziek op wat voor jou het beste werkt tijdens de sessie. Er treedt van alles in werking en dat merk je in je lichaam. Maar nadien voel je letterlijk meer lucht en positiviteit." }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleReviewCount(3);
      } else if (window.innerWidth >= 768) {
        setVisibleReviewCount(2);
      } else {
        setVisibleReviewCount(1);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxReviewIndex = Math.max(0, googleReviews.length - visibleReviewCount);

  useEffect(() => {
    if (isHovered || maxReviewIndex <= 0) return;
    const interval = setInterval(() => {
      setCurrentReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, maxReviewIndex]);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      nextReview();
    } else if (diff < -45) {
      prevReview();
    }
    setTouchStartX(null);
  };

  const nextReview = () => {
    setCurrentReviewIndex((prev) => (prev >= maxReviewIndex ? 0 : prev + 1));
  };

  const prevReview = () => {
    setCurrentReviewIndex((prev) => (prev === 0 ? maxReviewIndex : prev - 1));
  };

  return (
    <section id="resultaten" className="py-24 md:py-32 relative bg-bg-base overflow-hidden">
      {/* Background Image from practice space - clearly visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co/wNhXLLSw/IMG-20260515-142957aang.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/80 via-bg-base/55 to-bg-base/75 backdrop-blur-[1px]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
              De kracht van verbonden ademhaling
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance">
              Wat brengt het jou?
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
              {[
                {
                  title: "Krachtige stressreductie en mentale helderheid",
                  desc: "Door de pauzes tussen de in- en uitademing weg te laten, wordt de activiteit van het parasympathische zenuwstelsel verhoogd. Dit lokt een diepe ontspanningsrespons uit die de spiegel van stresshormonen, zoals cortisol, meetbaar verlaagt. Hierdoor wordt de constante stroom van piekergedachten doorbroken, wat ruimte maakt voor mentale helderheid en een gekalmeerde geest."
                },
                {
                  title: "Verhoogde energie en vitaliteit",
                  desc: "Het ritmische patroon van de verbonden ademhaling optimaliseert de zuurstofcirculatie naar alle cellen in het lichaam. Dit proces helpt bij het \"opschonen\" van fysieke en emotionele blokkades die in de weefsels zijn opgeslagen. Wanneer deze belemmeringen worden getransformeerd, kan de levensenergie weer vrij stromen, wat resulteert in een groter gevoel van vitaliteit."
                },
                {
                  title: "Zenuwstelselregulatie voor een betere nachtrust",
                  desc: "Verbonden ademhaling fungeert als een \"hack\" voor het zenuwstelsel om over te schakelen van de alerte sympathische stand naar de 'rust-en-herstel'-modus. Door deze fysiologische verschuiving komt het lichaam in een staat van diepe rust, wat essentieel is voor het herstellen van een gezond dag-nachtritme en het bevorderen van een diepere, herstellende slaap."
                },
                {
                  title: "Diepere zelfverbinding en intuïtief vertrouwen",
                  desc: "De techniek verlaagt de drempel naar het onderbewustzijn, waardoor u bewuster wordt van lichamelijke sensaties en opgeslagen emoties. Dit vergroot het zelfbewustzijn en leert u te luisteren naar de subtiele signalen van uw lichaam. Deze versterkte verbinding met uw eigen kern helpt om meer te vertrouwen op uw innerlijk weten en intuïtie."
                }
              ].map((benefit, i) => (
                <div key={i} className="flex flex-col sm:flex-row gap-5 p-7 rounded-2xl bg-white/95 backdrop-blur-sm border border-powder-blue/25 shadow-sm hover:shadow-md transition-all duration-200">
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-leaf-green-dark flex items-center justify-center mt-0.5">
                    <Wind size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-medium text-text-dark mb-2.5">{benefit.title}</h3>
                    <p className="text-text-dark/80 text-base leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
          </motion.div>
        </div>

        {/* Google Reviews Sectie */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 w-full"
        >
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
              Cliëntverhalen
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance mb-4">
              Ervaringen van anderen
            </h3>
            <p className="inline-flex flex-wrap items-center justify-center gap-2 text-text-dark text-base font-medium">
              <span>Uitstekend</span>
              <span aria-hidden="true" className="text-text-light">·</span>
              <span className="text-[#C88A00] text-lg tracking-wide" aria-label="5 van 5 sterren">
                ★★★★★
              </span>
              <span aria-hidden="true" className="text-text-light">·</span>
              <span className="text-sm font-normal text-text-dark/80">op basis van Google Reviews</span>
            </p>
          </div>

          <div 
            className="relative max-w-6xl mx-auto px-4 md:px-12 mb-12 select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="overflow-hidden py-4">
              <motion.div
                animate={{ x: `-${currentReviewIndex * (100 / visibleReviewCount)}%` }}
                transition={{ type: "spring", stiffness: 180, damping: 24 }}
                className="flex -mx-3"
              >
                {googleReviews.map((review, i) => (
                  <div
                    key={i}
                    className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-3 flex"
                  >
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full w-full cursor-default">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4285F4]/20 to-[#4285F4]/10 text-[#4285F4] flex items-center justify-center font-bold text-lg">
                              {review.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-medium text-text-dark">{review.name}</h4>
                              <p className="text-xs text-text-dark/50">Geverifieerde review</p>
                            </div>
                          </div>
                          {/* Google 'G' Logo Placeholder */}
                          <div className="w-6 h-6 flex-shrink-0">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                              <path d="M1 1h22v22H1z" fill="none" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex text-[#FFC107] text-lg mb-4">
                          ★★★★★
                        </div>
                        <p className="text-text-dark/70 font-light leading-relaxed flex-grow text-[15px]">
                          "{review.text}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Left and Right Navigation Buttons */}
            {maxReviewIndex > 0 && (
              <>
                <button
                  onClick={prevReview}
                  className="absolute left-[-15px] md:left-[-25px] top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-md border border-powder-blue/30 flex items-center justify-center text-slate-blue hover:bg-bg-base hover:scale-105 active:scale-95 transition-all duration-200 z-20 cursor-pointer"
                  aria-label="Vorige review"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextReview}
                  className="absolute right-[-15px] md:right-[-25px] top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-md border border-powder-blue/30 flex items-center justify-center text-slate-blue hover:bg-bg-base hover:scale-105 active:scale-95 transition-all duration-200 z-20 cursor-pointer"
                  aria-label="Volgende review"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {/* Dots Indicators */}
            {maxReviewIndex > 0 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: maxReviewIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentReviewIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      currentReviewIndex === index ? 'bg-slate-blue w-6' : 'bg-slate-blue/30 w-2.5 hover:bg-slate-blue/60'
                    }`}
                    aria-label={`Ga naar slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
            <a 
              href="https://www.google.com/maps/place/Nieuwe+Adem/@51.4958499,4.2840367,17z/data=!4m8!3m7!1s0x47c46d2b0e502c3d:0xa96943104be36d02!8m2!3d51.4958466!4d4.2866116!9m1!1b1!16s%2Fg%2F11z7fp982f?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUxMS4wIKXMDSoASAFQAw%3D%3D" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white border border-gray-200 rounded-full text-text-dark font-medium shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Bekijk al mijn reviews op Google
            </a>
            <a 
              href="https://g.page/r/CQJt40sQQ2mpEBM/review" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#4285F4] text-white rounded-full font-medium shadow-sm hover:shadow-md hover:bg-[#3367D6] transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <div className="bg-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              </div>
              Laat een review achter op Google
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};



const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Voor wie is ademwerk geschikt?",
      a: "Ademwerk is in de basis een waardevolle methode voor iedereen die verlangt naar meer fysiologische rust, vitale energie en een diepere verbinding met zichzelf. Door bewust te ademen, beïnvloed je direct je zenuwstelsel om stress effectief te reguleren en vastgezette spanning los te laten. Omdat intensieve technieken (zoals verbonden ademhaling) krachtige processen in het lichaam activeren, is het echter niet voor iedereen zonder overleg veilig toe te passen. Er gelden specifieke contra-indicaties, zoals hart- en vaatziekten, epilepsie, zwangerschap en ernstige psychische aandoeningen zoals psychoses of zware PTSS. Val je binnen een van deze doelgroepen of twijfel je of deze vorm van ademwerk momenteel passend is voor jouw gezondheid? Neem dan altijd eerst contact op, zodat we kunnen overleggen of een zachte, aangepaste ademtechniek veiliger en beter voor jou is."
    },
    {
      q: "Hoe ziet een sessie eruit?",
      a: (
        <div className="space-y-4">
          <p>Een ademsessie is een veilig en gestructureerd proces, afgestemd op jouw persoonlijke behoeften. De sessie is opgebouwd uit de volgende drie fases:</p>
          <p><strong>Voorgesprek & Intentie:</strong> We starten met een korte afstemming om te bespreken waar je op dit moment staat en we zetten een heldere intentie voor de sessie.</p>
          <p><strong>De Ademsessie:</strong> Terwijl je comfortabel en warm ligt, begeleid ik je door de specifieke ademtechnieken. Met behulp van gerichte coaching, ondersteunende muziek en (alleen indien jij dit prettig vindt) lichte fysieke aanraking, helpen we jouw zenuwstelsel te reguleren en vastgezette spanning los te laten.</p>
          <p><strong>Ontspanning & Integratie:</strong> We sluiten de sessie af met een diepe rustfase. Dit is fysiologisch gezien een cruciaal moment: je lichaam krijgt de tijd om de zuurstof- en CO2-balans te herstellen, terwijl je zenuwstelsel optimaal kalmeert en opgedane inzichten integreert.</p>
        </div>
      )
    },
    {
      q: "Hoeveel sessies heb ik nodig?",
      a: "Het effect van ademwerk op het lichaam is heel persoonlijk. Sommige cliënten ervaren na één sessie al een enorme verschuiving, met een directe en merkbare afname van fysieke spanning of mentale onrust. Echter, wanneer (stress)patronen al langere tijd in het zenuwstelsel zijn opgeslagen, heeft het lichaam simpelweg herhaling nodig om nieuwe fysiologische veiligheid te verankeren. Voor een diepgaande en blijvende transformatie raad ik daarom vaak een traject van 4 sessies aan. Op deze manier geven we jouw systeem de tijd om vastgezette spanning structureel los te laten en bouwen we duurzaam aan een gezond, functioneel adempatroon."
    },
    {
      q: "Is het normaal dat ik emotioneel word?",
      a: (
        <div className="space-y-4">
          <p>Ja, absoluut. Dit is een veelvoorkomende en fysiologisch verklaarbare reactie. Je ademhaling functioneert als de afstandsbediening van je zenuwstelsel. In tijden van stress of spanning hebben we de neiging om emoties fysiek in ons lichaam vast te zetten. Door bewust en verdiept te ademen, geef je jouw zenuwstelsel het signaal dat het veilig is om deze onderdrukte spanning weer in beweging te brengen en los te laten.</p>
          <p>Tijdens dit proces van ontladen mag alles er zijn: van tranen en boosheid tot lachen, trillen of een gevoel van intense opluchting. De sessie biedt een veilige, begeleide ruimte waarin jouw lichaam precies datgene kan loslaten wat het nodig heeft om weer in balans te komen.</p>
        </div>
      )
    }
  ];

  return (
    <section 
      id="faq" 
      className="py-24 md:py-32 relative bg-bg-base overflow-hidden"
    >
      {/* Background Image from practice space - clearly visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co/cXTj6JZs/IMG-20260515-143343aang.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/80 via-bg-base/55 to-bg-base/75 backdrop-blur-[1px]" />

      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
            Praktische informatie
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance mb-3">
            Veelgestelde Vragen
          </h2>
          <p className="text-base md:text-lg text-text-dark/80 mx-auto">
            Alles wat je moet weten voor je eerste sessie.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden border border-powder-blue/25 shadow-sm hover:border-slate-blue/40 hover:shadow-md transition-all duration-200"
            >
              <button
                className="w-full px-6 md:px-8 py-5 text-left flex justify-between items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-blue cursor-pointer"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="text-base md:text-lg font-medium text-text-dark pr-6">{faq.q}</span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${openIndex === i ? 'bg-slate-blue text-white' : 'bg-soft-lavender/70 text-slate-blue'}`}>
                  <ChevronDown 
                    className={`transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`} 
                    size={20} 
                  />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 md:px-8 pb-6 pt-1 text-text-dark/80 leading-relaxed text-base">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: 'Nieuw bericht via website', message: '' });
  const isSubmittingRef = useRef(false);
  const lastSubmitTimestampRef = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    signInAnonymous().catch(err => console.warn('Anonymous auth init notice:', err));
  }, []);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 8000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    // Strikt beveiligd tegen dubbele verzending: synchrone lock + minimaal 4 sec cooldown
    if (isSubmittingRef.current || isSubmitting || (now - lastSubmitTimestampRef.current < 4000)) {
      return;
    }
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    
    isSubmittingRef.current = true;
    lastSubmitTimestampRef.current = now;
    setIsSubmitting(true);
    let isSuccess = false;
    let errorMessage = '';

    // 1. Dual save: Firestore backup so messages are safely stored
    try {
      const appId = '57c6bd42-54bc-4e53-b191-aba26ca0d214';
      const colRef = collection(db, 'artifacts', appId, 'public', 'data', 'submissions');
      await addDoc(colRef, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.phone.trim() 
          ? `Telefoon: ${formData.phone.trim()}\n\nBericht:\n${formData.message.trim()}`
          : formData.message.trim(),
        createdAt: serverTimestamp()
      });
      isSuccess = true;
    } catch (dbErr) {
      console.warn('Firestore submission notice:', dbErr);
    }

    // 2. EmailJS browser send: verstuur beide templates na elkaar (sequentieel voor maximale stabiliteit)
    try {
      const SERVICE_ID = 'service_fjxk3t7';
      const TEMPLATE_OWNER_ID = 'template_sc93w6u';
      const TEMPLATE_CUSTOMER_ID = 'template_6boj6lk';
      const PUBLIC_KEY = '6DAm-rgSiGI9l5MU-';

      // Template 1 parameters: Bericht naar Martin (eigenaar)
      const ownerParams = {
        name: formData.name.trim(),
        from_name: formData.name.trim(),
        user_name: formData.name.trim(),
        email: formData.email.trim(),
        from_email: formData.email.trim(),
        reply_to: formData.email.trim(),
        user_email: formData.email.trim(),
        phone: formData.phone.trim() || '-',
        telephone: formData.phone.trim() || '-',
        message: formData.message.trim(),
        to_email: 'martin.nieuweadem@gmail.com',
        to_name: 'Martin',
        subject: `Nieuw bericht via website van ${formData.name.trim()}`
      };

      // Template 2 parameters: Automatische bevestiging naar de klant
      const customerParams = {
        name: formData.name.trim(),
        to_name: formData.name.trim(),
        to_email: formData.email.trim(),
        email: formData.email.trim(),
        customer_email: formData.email.trim(),
        from_name: 'Martin | Nieuwe Adem',
        from_email: 'martin.nieuweadem@gmail.com',
        reply_to: 'martin.nieuweadem@gmail.com',
        user_name: formData.name.trim(),
        user_email: formData.email.trim(),
        phone: formData.phone.trim() || '-',
        telephone: formData.phone.trim() || '-',
        message: formData.message.trim(),
        subject: 'Bevestiging van je bericht - Nieuwe Adem'
      };

      // Stap 1: Verstuur notificatie naar Martin (slechts 1x)
      const ownerRes = await emailjs.send(SERVICE_ID, TEMPLATE_OWNER_ID, ownerParams, PUBLIC_KEY);
      console.info('EmailJS: Notificatie naar eigenaar verstuurd:', ownerRes.status);

      // Stap 2: Verstuur bevestiging naar klant (slechts 1x)
      const customerRes = await emailjs.send(SERVICE_ID, TEMPLATE_CUSTOMER_ID, customerParams, PUBLIC_KEY);
      console.info('EmailJS: Bevestiging naar klant verstuurd:', customerRes.status);

      isSuccess = true;
    } catch (emailErr: any) {
      console.error('EmailJS direct error details:', emailErr?.text || emailErr?.message || emailErr);
      if (!errorMessage) {
        errorMessage = emailErr?.text || emailErr?.message || 'Fout bij verzenden via EmailJS';
      }
    }

    if (isSuccess) {
      showToast('Bedankt voor je bericht! Ik neem zo spoedig mogelijk contact met je op.', 'success');
      setFormData({ name: '', email: '', phone: '', subject: 'Nieuw bericht via website', message: '' });
    } else {
      showToast(
        errorMessage 
          ? `Verzenden mislukt (${errorMessage}). Neem gerust direct contact op via WhatsApp of telefonisch.`
          : 'Er ging iets mis bij het verzenden. Neem gerust direct contact op via WhatsApp of telefonisch.', 
        'error'
      );
    }
    setIsSubmitting(false);
    isSubmittingRef.current = false;
  };

  return (
    <section 
      id="contact" 
      className="py-24 md:py-32 relative bg-bg-base overflow-hidden"
    >
      {/* Background Image from practice space - clearly visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co/hJs4W3S7/IMG-20260515-145604aang.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/80 via-bg-base/55 to-bg-base/80 backdrop-blur-[1px]" />

      {/* Toast Notification - positioned away from bottom-right floating socials */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 md:bottom-8 z-[110] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 max-w-md w-[90%] md:w-auto ${
              toast.type === 'success' ? 'bg-white text-leaf-green-dark border border-leaf-green-dark/20' : 'bg-white text-red-600 border border-red-600/20'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle2 size={24} className="flex-shrink-0" /> : <XCircle size={24} className="flex-shrink-0" />}
            <span className="font-medium text-text-dark text-sm md:text-base leading-snug">{toast.message}</span>
            <button 
              onClick={() => setToast(prev => ({ ...prev, show: false }))}
              className="ml-auto text-text-dark/50 hover:text-text-dark transition-colors p-1 cursor-pointer"
              aria-label="Sluit melding"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center relative z-10">
          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
              Kennismaking & Aanmelden
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance mb-4">
              Klaar om je adem in beweging te zetten?
            </h2>
            <p className="text-base md:text-lg text-text-dark/85">
              Neem vrijblijvend contact op voor vragen of het plannen van een eerste ademsessie in Bergen op Zoom.
            </p>
          </div>

          <div id="contact-form" className="max-w-xl mx-auto scroll-mt-24">
            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white/95 backdrop-blur-md p-8 md:p-10 rounded-[2rem] border border-powder-blue/25 shadow-xl text-left"
            >
                <div className="mb-5">
                  <label htmlFor="name" className="block text-text-dark font-medium text-sm mb-2 ml-1">Naam *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-powder-blue/50 bg-white focus:outline-none focus:ring-2 focus:ring-slate-blue/30 focus:border-slate-blue transition-all placeholder:text-text-light"
                    placeholder="Jouw naam"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="email" className="block text-text-dark font-medium text-sm mb-2 ml-1">E-mailadres *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-powder-blue/50 bg-white focus:outline-none focus:ring-2 focus:ring-slate-blue/30 focus:border-slate-blue transition-all placeholder:text-text-light"
                    placeholder="jouw@email.nl"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="phone" className="block text-text-dark font-medium text-sm mb-2 ml-1">Telefoonnummer (optioneel)</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-powder-blue/50 bg-white focus:outline-none focus:ring-2 focus:ring-slate-blue/30 focus:border-slate-blue transition-all placeholder:text-text-light"
                    placeholder="06 12345678"
                    disabled={isSubmitting}
                  />
                </div>
                <input type="hidden" name="from_name" value={formData.name} />
                <input type="hidden" name="user_name" value={formData.name} />
                <input type="hidden" name="reply_to" value={formData.email} />
                <input type="hidden" name="from_email" value={formData.email} />
                <input type="hidden" name="user_email" value={formData.email} />
                <input type="hidden" name="subject" value={formData.subject} />
                <div className="mb-7">
                  <label htmlFor="message" className="block text-text-dark font-medium text-sm mb-2 ml-1">Je bericht *</label>
                  <textarea 
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-xl border border-powder-blue/50 bg-white focus:outline-none focus:ring-2 focus:ring-slate-blue/30 focus:border-slate-blue transition-all resize-none placeholder:text-text-light"
                    placeholder="Voor meer informatie of het plannen van een ademsessie..."
                    required
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-leaf-green-dark text-white rounded-full font-medium hover:bg-forest-green transition-colors duration-200 shadow-sm text-base flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Wind className="animate-spin" size={20} />
                      Bezig met verzenden...
                    </>
                  ) : (
                    'Verstuur bericht'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  };

interface FooterProps {
  onOpenLegal: (type: 'privacy' | 'voorwaarden') => void;
}

const Footer = ({ onOpenLegal }: FooterProps) => {
  return (
    <footer className="bg-charcoal text-white py-20 border-t border-charcoal/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <a href="#" className="mb-6 flex flex-col items-start gap-4">
            <div className="bg-white p-3 rounded-2xl shadow-sm">
              <img 
                src="https://i.ibb.co/LdxFtVKT/logo.png" 
                alt="Nieuwe Adem Logo" 
                className="h-16 md:h-20 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display text-xl md:text-2xl font-semibold tracking-wide text-white">Nieuwe Adem</span>
          </a>
          <p className="text-white/80 font-light max-w-sm leading-relaxed">
            Begeleiding naar diepe innerlijke rust en transformatie door de kracht van bewust ademen.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a 
              href="https://www.instagram.com/martinnieuweadem/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-3 group"
              aria-label="Volg mij op Instagram"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-lg group-hover:scale-105 transition-transform">
                <Instagram size={20} />
              </span>
              <span className="text-white/85 font-medium group-hover:text-white transition-colors">
                Volg mij via Instagram
              </span>
            </a>
            <a 
              href="https://www.facebook.com/nieuweadem.nl" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-3 group"
              aria-label="Volg mij op Facebook"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#1877F2] text-white shadow-lg group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.28-1.73 1.76-1.73z" />
                </svg>
              </span>
              <span className="text-white/85 font-medium group-hover:text-white transition-colors">
                Volg mij via Facebook
              </span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-medium mb-6 text-powder-blue tracking-wide">Navigatie</h4>
          <ul className="space-y-4 text-white/80 font-light">
            <li><a href="#reality-journey" className="hover:text-powder-blue transition-colors">Herken jij jezelf?</a></li>
            <li><a href="#resultaten" className="hover:text-powder-blue transition-colors">Wat brengt het jou?</a></li>
            <li><a href="#werkwijze" className="hover:text-powder-blue transition-colors">Werkwijze</a></li>
            <li><a href="#methode" className="hover:text-powder-blue transition-colors">Aanbod</a></li>
            <li><a href="#over" className="hover:text-powder-blue transition-colors">Over Martin</a></li>
            <li><a href="#faq" className="hover:text-powder-blue transition-colors">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-6 text-powder-blue tracking-wide">Contact</h4>
          <ul className="space-y-4 text-white/80 font-light">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-powder-blue/80 shrink-0" />
              <span>Bergen op Zoom, Nederland</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-powder-blue/80 shrink-0" />
              <a href="tel:0628348341" className="hover:text-powder-blue transition-colors">0628348341</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-powder-blue/80 shrink-0" />
              <a href="mailto:martin.nieuweadem@gmail.com" className="hover:text-powder-blue transition-colors">martin.nieuweadem@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-white/20 text-white/60 text-sm flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} Nieuwe Adem. Alle rechten voorbehouden.</p>
        <div className="flex space-x-6 mt-6 md:mt-0 items-center">
          <button 
            onClick={() => onOpenLegal('privacy')} 
            className="hover:text-powder-blue transition-colors cursor-pointer text-left"
          >
            Privacy
          </button>
          <button 
            onClick={() => onOpenLegal('voorwaarden')} 
            className="hover:text-powder-blue transition-colors cursor-pointer text-left"
          >
            Voorwaarden
          </button>
        </div>
      </div>
    </footer>
  );
};

const LegalModal = ({ 
  activeModal, 
  onClose 
}: { 
  activeModal: 'privacy' | 'voorwaarden' | null; 
  onClose: () => void; 
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeModal) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  return (
    <div 
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-bg-base/50">
          <h3 className="text-xl font-semibold text-text-dark">
            {activeModal === 'privacy' ? 'Privacyverklaring' : 'Algemene Voorwaarden & Contra-indicaties'}
          </h3>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200/60 text-text-dark/60 hover:text-text-dark transition-colors cursor-pointer"
            aria-label="Sluiten"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-6 overflow-y-auto space-y-4 text-text-dark/80 text-sm md:text-base leading-relaxed font-light">
          {activeModal === 'privacy' ? (
            <>
              <p className="font-normal text-text-dark">
                Nieuwe Adem (Martin), gevestigd in Bergen op Zoom, hecht grote waarde aan een zorgvuldige en veilige omgang met jouw persoonsgegevens conform de Algemene Verordening Gegevensbescherming (AVG).
              </p>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">1. Welke gegevens worden verwerkt?</h4>
                <p>Wanneer je contact opneemt via het contactformulier, e-mail of telefonisch, verwerken wij uitsluitend de door jouzelf verstrekte gegevens: je naam, e-mailadres, eventueel telefoonnummer en het bericht dat je verzendt.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">2. Doel van de gegevensverwerking</h4>
                <p>Jouw gegevens worden uitsluitend gebruikt om contact met je op te nemen, je vragen te beantwoorden en eventueel een ademsessie of deelname aan een ademcirkel in te plannen. Jouw gegevens worden nooit met derden gedeeld of voor marketingdoeleinden verkocht.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">3. Bewaartermijn</h4>
                <p>Wij bewaren jouw contactgegevens niet langer dan strikt noodzakelijk is voor de communicatie en het coachingstraject.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">4. Beveiliging</h4>
                <p>De website maakt gebruik van een beveiligde SSL-verbinding (HTTPS) en betrouwbare cloudsystemen. Wij plaatsen geen tracking cookies.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">5. Jouw rechten</h4>
                <p>Je hebt te allen tijde het recht om je persoonsgegevens in te zien, te corrigeren of te laten verwijderen. Neem hiervoor eenvoudig contact op via <a href="mailto:martin.nieuweadem@gmail.com" className="text-ocean-blue underline">martin.nieuweadem@gmail.com</a>.</p>
              </div>
            </>
          ) : (
            <>
              <p className="font-normal text-text-dark">
                Welkom bij Nieuwe Adem. Lees onderstaande voorwaarden en contra-indicaties zorgvuldig door voorafgaand aan een ademsessie.
              </p>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">1. Aard van het ademwerk</h4>
                <p>Ademcoaching is gericht op ontspanning, stressreductie, zenuwstelselregulatie en persoonlijke transformatie. Ademcoaching is géén medische of psychiatrische behandeling en vervangt geen reguliere medische zorg. Raadpleeg bij fysieke of psychische klachten altijd eerst een arts of behandelend specialist.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">2. Contra-indicaties</h4>
                <p>Intensieve verbonden ademhaling activeert krachtige fysiologische processen in het lichaam. Het is zonder voorafgaand medisch advies niet geschikt bij o.a.: hart- en vaatziekten, ernstige hypertensie, epilepsie, zwangerschap, netvliesloslating of acute psychische aandoeningen zoals actuele psychoses of zware PTSS. Twijfel je of heb je een medische voorgeschiedenis? Geef dit altijd voorafgaand aan de sessie aan; we stemmen de ademtechniek dan veilig en zacht op jou af.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">3. Eigen verantwoordelijkheid</h4>
                <p>Deelname aan een individuele sessie of ademcirkel geschiedt te allen tijde op eigen verantwoordelijkheid. Je behoudt altijd de volledige regie om tijdens de sessie aan te geven wat voor jou comfortabel voelt.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">4. Annulering en verzetten</h4>
                <p>Mocht je verhinderd zijn voor een afspraak, verzoek ik je dit minimaal 24 uur van tevoren door te geven via telefoon of WhatsApp (06 28348341). Zo kan de gereserveerde tijd eventueel nog voor iemand anders worden ingezet.</p>
              </div>
              <div>
                <h4 className="font-semibold text-text-dark text-base mb-1">5. Betaling</h4>
                <p>Betaling vindt plaats per overboeking of betaalverzoek conform de op de website vermelde tarieven.</p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-bg-base/30 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-leaf-green-dark text-white rounded-full font-medium hover:bg-forest-green transition-colors shadow-sm text-sm cursor-pointer"
          >
            Sluiten
          </button>
        </div>
      </div>
    </div>
  );
};


const RealityJourney = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const realityItems = [
    {
      title: "Aanhoudende Stress",
      text: "Stress brengt je zenuwstelsel in een staat van constante paraatheid, ook wel 'high arousal' genoemd. In deze actiegerichte staat reageer je vaker impulsief en vanuit overlevingsdrang, waardoor je het gevoel verliest dat je zelf aan het roer staat van je beslissingen."
    },
    {
      title: "Fysieke Spanning",
      text: "Je lichaam houdt onbewust emotionele patronen vast in de vorm van fysieke spanning. Volgens onderzoek zorgt bewuste ademhaling voor een directe en significante afname van deze opgebouwde spanning, doordat de fysieke blokkades in het lichaam worden aangesproken."
    },
    {
      title: "De Drukte van de Dag",
      text: "De constante stroom van externe prikkels en taken veroorzaakt 'mentale frictie', waardoor je aandacht voortdurend naar buiten is gericht. Hierdoor raak je de verbinding met het huidige moment kwijt en word je meegezogen in een stroom van gedachten waar je geen controle over lijkt te hebben."
    },
    {
      title: "Gevoelens van Angst",
      text: "Angst fungeert als een belichaamde spiegel van je innerlijke staat en houdt je vaak gevangen in zorgen over de toekomst of herinneringen aan het verleden. Ademwerk helpt om deze negatieve gevoelens te verminderen en creëert een meer open gemoedstoestand, waardoor je minder gefocust raakt op de dreiging en meer op je eigen kracht."
    },
    {
      title: "Slechte Nachtrust",
      text: "Wanneer de drukte van de dag blijft doorwerken in je systeem, kan je lichaam niet overschakelen naar de herstelmodus. Een verstoord ademhalingsritme belemmert de variabiliteit van je hartslag (HRV), wat essentieel is voor het induceren van een diepe, herstellende slaap."
    },
    {
      title: "De weg naar herstel",
      text: "De weg naar herstel begint bij het cultiveren van introspectie: het vermogen om je aandacht naar binnen te richten en je eigen staat te herkennen zonder oordeel. Door bewust te leren werken met je ademhaling, word je weer de kapitein op je eigen schip. Tijdens deze reis kun je staten van bewustzijn bereiken die vergelijkbaar zijn met diepe meditatie of mystieke ervaringen, wat helpt om hardnekkige patronen te doorbreken. Dit proces ruimt blokkades op in je hele systeem en helpt je algehele veerkracht te vergroten. Zodat je weer vanuit intentie en rust in het leven kunt staan."
    }
  ];

  return (
    <section className="py-24 md:py-28 relative bg-bg-base overflow-hidden" id="reality-journey">
      {/* Background Image from practice space - clearly visible */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://i.ibb.co/chNDxFPF/IMG-20260515-142939aang.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg-base/80 via-bg-base/55 to-bg-base/75 backdrop-blur-[1px]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-slate-blue mb-3">
              Herkenning
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-blue text-balance mb-3">
              Herken jij jezelf in een van deze signalen?
            </h2>
            <p className="text-base md:text-lg text-text-dark/80">
              Klik op een onderwerp om te lezen hoe ademwerk helpt om weer rust te vinden.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {realityItems.map((item, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                className="bg-white/95 backdrop-blur-md rounded-2xl overflow-hidden border border-powder-blue/25 shadow-sm transition-all duration-200 hover:shadow-md hover:border-leaf-green-dark/40"
              >
                <button
                  className="w-full p-7 text-left flex justify-between items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-blue cursor-pointer"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  aria-expanded={openIndex === idx}
                >
                  <span className={`font-display text-xl font-medium transition-colors duration-200 ${openIndex === idx ? 'text-leaf-green-dark' : 'text-text-dark'}`}>
                    {item.title}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${openIndex === idx ? 'bg-leaf-green-dark text-white' : 'bg-leaf-green/15 text-leaf-green-dark'}`}>
                    <ChevronDown 
                      className={`transition-transform duration-200 ${openIndex === idx ? 'rotate-180' : ''}`} 
                      size={20} 
                    />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-7 pb-7 pt-0 text-text-dark/85 text-base leading-relaxed">
                        {item.text}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const FloatingSocials = () => {
  return (
    <div className="fixed bottom-5 lg:bottom-8 right-5 lg:right-8 z-[100] flex flex-col gap-3">
      <motion.a
        href="https://www.facebook.com/nieuweadem.nl"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-[0_6px_24px_rgb(0,0,0,0.14)] hover:shadow-[0_8px_32px_rgb(24,119,242,0.3)] hover:-translate-y-0.5 transition-all duration-200 group"
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.4, type: "spring" }}
        aria-label="Volg mij op Facebook"
      >
        <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-[10px] bg-[#1877F2] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <svg className="text-white w-5 h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.28-1.73 1.76-1.73z" />
          </svg>
        </div>
      </motion.a>
      <motion.a
        href="https://www.instagram.com/martinnieuweadem/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-[0_6px_24px_rgb(0,0,0,0.14)] hover:shadow-[0_8px_32px_rgb(225,48,108,0.28)] hover:-translate-y-0.5 transition-all duration-200 group"
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.4, type: "spring" }}
        aria-label="Volg mij op Instagram"
      >
        <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-[10px] bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Instagram className="text-white w-5 h-5 lg:w-6 lg:h-6" strokeWidth={2.2} />
        </div>
      </motion.a>
      <motion.a
        href="https://wa.me/31628348341"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-[0_6px_24px_rgb(0,0,0,0.14)] hover:shadow-[0_8px_32px_rgb(37,211,102,0.28)] hover:-translate-y-0.5 transition-all duration-200 group"
        initial={{ scale: 0, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.4, type: "spring" }}
        aria-label="Stuur een bericht via WhatsApp"
      >
        <img src="https://i.ibb.co/S4WzZhJn/whatsapp.png" alt="WhatsApp" className="w-7 h-7 lg:w-9 lg:h-9 object-contain group-hover:scale-105 transition-transform duration-200" referrerPolicy="no-referrer" />
      </motion.a>
    </div>
  );
};


export default function App() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'voorwaarden' | null>(null);

  return (
    <div className="min-h-screen font-sans bg-bg-base selection:bg-soft-lavender selection:text-text-dark">
      <Navbar />
      <main>
        <Hero />
        <RealityJourney />
        <Benefits />
        <SessionProcess />
        <Aanbod />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer onOpenLegal={(type) => setLegalModal(type)} />
      <FloatingSocials />
      <LegalModal activeModal={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
