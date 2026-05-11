import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MapPin, Instagram, Facebook, Star, 
  Sparkles, CheckCircle, Clock, Calendar, Heart, Eye, 
  Scissors, Sun, User
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Permanent Make Up', href: '#pmu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-serif text-xl tracking-widest uppercase text-salon-ink">The Beauty Works</span>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 text-rose-gold -mt-1 font-sans font-bold">Permanent Make Up</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs uppercase tracking-widest hover:text-rose-gold transition-colors font-sans font-medium"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://fresha.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-rose-gold text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-sans font-semibold hover:bg-salon-ink transition-all shadow-lg shadow-rose-gold/20"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-salon-ink p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white border-t border-blush shadow-xl p-8 md:hidden flex flex-col space-y-6 overflow-hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-sm uppercase tracking-widest font-sans font-medium hover:text-rose-gold"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://fresha.com" 
              className="bg-rose-gold text-white px-6 py-3 rounded-full text-center text-xs uppercase tracking-widest font-sans font-bold"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background with soft overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Salon Interior" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/80 to-cream"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px bg-rose-gold opacity-50"></div>
            <span className="text-[11px] tracking-[0.4em] uppercase text-rose-gold font-sans font-bold">Westham, East Sussex</span>
            <div className="w-12 h-px bg-rose-gold opacity-50"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif text-salon-ink leading-[1.1]">
            Your Beauty, <br />
            <span className="italic font-light text-rose-gold">Your Space</span>
          </h1>
          <p className="text-lg md:text-xl text-salon-ink/70 font-serif leading-relaxed max-w-2xl mx-auto">
            A private one-to-one home salon experience designed for <br className="hidden md:block" /> relaxation and expert beauty transformation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
        >
          <a 
            href="https://fresha.com" 
            className="w-full sm:w-auto bg-salon-ink text-white px-12 py-5 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-rose-gold hover:scale-105 transition-all duration-300 shadow-xl shadow-salon-ink/10"
          >
            Book Appointment
          </a>
          <a 
            href="#services" 
            className="w-full sm:w-auto border border-rose-gold/40 text-rose-gold px-12 py-5 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-rose-gold hover:text-white transition-all duration-300"
          >
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Floating Sparkle decorations */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] opacity-30 hidden lg:block"
      >
        <Sparkles size={80} strokeWidth={0.5} className="text-rose-gold" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }} 
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] opacity-30 hidden lg:block"
      >
        <Sparkles size={100} strokeWidth={0.5} className="text-rose-gold" />
      </motion.div>
    </section>
  );
};

const TrustBar = () => {
  const items = [
    { icon: <User size={18} />, text: "Private 1-to-1 Service" },
    { icon: <Star size={18} />, text: "5★ Rated Reviews" },
    { icon: <Calendar size={18} />, text: "Online Booking 24/7" },
    { icon: <MapPin size={18} />, text: "Westham, East Sussex" },
  ];

  return (
    <div className="bg-white border-y border-blush/50 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center text-center space-y-3">
            <div className="text-rose-gold/80">{item.icon}</div>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-semibold opacity-80 font-sans">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    { name: "Nails & Manicures", icon: <Heart size={28} />, desc: "Expert gel construction, acrylics, and calming nail repair." },
    { name: "Lash Treatments", icon: <Eye size={28} />, desc: "From hybrid lashes to classic lifts for captivating eyes." },
    { name: "Spray Tanning", icon: <Sun size={28} />, desc: "Achieve a premium, streak-free sun-kissed glow." },
    { name: "Permanent Make Up", icon: <Sparkles size={28} />, desc: "Wake up beautiful with eyebrow and lip enhancement." },
    { name: "Waxing", icon: <Scissors size={28} />, desc: "Silk-smooth results for face and body using gentle wax." },
    { name: "Facials & Skin", icon: <Sparkles size={28} />, desc: "Tailored treatments for glowing, healthy skin results." },
  ];

  return (
    <section id="services" className="py-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-20 space-y-4">
        <span className="text-rose-gold uppercase tracking-[0.3em] font-bold text-[11px]">Bespoke Treatments</span>
        <h2 className="text-4xl md:text-5xl font-serif">Exquisite Beauty Services</h2>
        <div className="w-12 h-1 bg-rose-gold/30 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -10 }}
            className="group relative p-12 bg-white border border-blush/40 hover:border-rose-gold/20 rounded-[2.5rem] transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-rose-gold/5"
          >
            <div className="w-16 h-16 bg-blush/20 rounded-3xl flex items-center justify-center text-rose-gold mb-8 group-hover:bg-rose-gold group-hover:text-white transition-colors duration-500">
              {item.icon}
            </div>
            <h3 className="text-2xl mb-4 font-serif">{item.name}</h3>
            <p className="text-sm text-salon-ink/60 font-sans leading-relaxed">{item.desc}</p>
            <div className="pt-6">
              <a href="https://fresha.com" className="text-[10px] uppercase font-bold tracking-widest text-rose-gold border-b border-rose-gold/30 pb-1 hover:border-rose-gold transition-all">Book This Service</a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const PMUFeatured = () => {
  return (
    <section id="pmu" className="py-32 bg-white border-y border-blush overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-[4/5] bg-blush rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
             <img 
              src="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1888&auto=format&fit=crop" 
              alt="Permanent Make Up Artist Work" 
              className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-rose-gold/10 rounded-full blur-[80px] -z-0"></div>
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-blush/30 rounded-full blur-[80px] -z-0"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-10"
        >
          <div className="space-y-5">
            <span className="text-[11px] tracking-[0.4em] uppercase text-rose-gold font-bold">The Signature Choice</span>
            <h2 className="text-4xl md:text-6xl font-serif leading-[1.1]">Permanent <br />Make Up & Art</h2>
          </div>
          
          <div className="space-y-8 text-salon-ink/70">
            <p className="text-lg font-serif italic max-w-lg">"Wake up with confidence, every single day."</p>
            <p className="font-sans text-sm leading-[1.8]">Our permanent make-up clinic combines meticulous artistry with high-end aesthetics to enhance your natural beauty. We specialize in long-lasting, natural-looking enhancements tailored to your face shape.</p>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {[
                "Microblading",
                "Ombre Powder Brows",
                "Lip Blush Tint",
                "Eyeliner Definition",
                "Full Aesthetics Check",
                "Sterile Environment"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-xs uppercase tracking-widest font-semibold">
                  <CheckCircle size={14} className="text-rose-gold" />
                  {text}
                </li>
              ))}
            </ul>
            
            <div className="p-8 bg-cream border border-blush rounded-3xl relative">
              <p className="text-xs italic leading-relaxed">
                <span className="font-bold text-rose-gold block mb-2 uppercase tracking-widest">Medical Grade Aftercare</span>
                Your safety and healing are our priority. All PMU procedures include a premium aftercare pack and detailed guide to ensure perfect pigment retention.
              </p>
            </div>
          </div>

          <a 
            href="https://fresha.com" 
            className="inline-block bg-salon-ink text-white px-12 py-5 rounded-full text-xs uppercase tracking-widest font-bold hover:bg-rose-gold transition-all duration-300 shadow-xl shadow-salon-ink/10"
          >
            Book A Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const points = [
    { title: "Private Entrance", text: "Enjoy full discretion and privacy with a dedicated entrance away from main roads." },
    { title: "One-to-One Only", text: "We never double-book. Your time is exclusively yours for a focused treatment." },
    { title: "Relaxing Haven", text: "Escape the noise of busy salons in our tranquil, boutique home environment." },
    { title: "Fully Profession", text: "Fully insured and advanced-certified in every treatment we offer." }
  ];

  return (
    <section className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-3 gap-16">
        <div className="lg:col-span-1 space-y-8">
          <span className="text-[11px] tracking-[0.4em] uppercase text-rose-gold font-bold">Exclusivity</span>
          <h2 className="text-4xl font-serif">Why The Beauty Works?</h2>
          <p className="text-salon-ink/60 font-sans leading-relaxed">We provide more than just beauty treatments; we provide a sanctuary. Our boutique home salon in Westham offers the high-end expertise of a city salon with the warmth and intimacy of a private visit.</p>
          <div className="w-20 h-1 bg-rose-gold/20 rounded-full"></div>
        </div>
        
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-10">
          {points.map((p, i) => (
            <div key={i} className="p-10 border border-blush/30 rounded-[2.5rem] bg-white transition-all hover:bg-blush/10">
              <h4 className="text-2xl mb-4 font-serif italic text-rose-gold">{p.title}</h4>
              <p className="text-[13px] text-salon-ink/70 leading-relaxed font-sans">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { text: "Very professional, a lovely calm and relaxing environment! I've never felt so pampered in a salon before.", author: "Sarah M." },
    { text: "Friendly and professional service - the only place I'll go for my lashes and PMU now. Truly an artist.", author: "Jessica T." },
    { text: "I have recommended to all my friends and family and they now go too. The private setting is just wonderful.", author: "Karen W." }
  ];

  return (
    <section className="py-32 bg-salon-ink text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-gold/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blush/5 rounded-full blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <div className="mb-20">
           <span className="text-[11px] tracking-[0.5em] uppercase text-rose-gold font-bold mb-4 block">Trust & Love</span>
           <h2 className="text-4xl font-serif italic underline decoration-rose-gold/30 underline-offset-[12px]">Client Testimonials</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {reviews.map((r, i) => (
            <div key={i} className="space-y-8 flex flex-col items-center">
              <div className="flex text-rose-gold gap-1.5 opacity-80">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <p className="text-xl font-serif italic leading-relaxed opacity-90 max-w-sm">"{r.text}"</p>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-rose-gold">— {r.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { cat: "Nails", url: "https://images.unsplash.com/photo-1632345031435-872c5dc4fb0f?q=80&w=1887&auto=format&fit=crop" },
    { cat: "Brows", url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop" },
    { cat: "Tanning", url: "https://images.unsplash.com/photo-1502139214982-d0ad34e71260?q=80&w=2070&auto=format&fit=crop" },
    { cat: "Lashes", url: "https://images.unsplash.com/photo-1582207353211-165c8799989d?q=80&w=1887&auto=format&fit=crop" },
    { cat: "Skincare", url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069?q=80&w=2070&auto=format&fit=crop" },
    { cat: "Artistry", url: "https://images.unsplash.com/photo-1604654894611-6973b376cbde?q=80&w=1887&auto=format&fit=crop" },
  ];

  return (
    <section id="gallery" className="py-32 max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <span className="text-[11px] tracking-[0.4em] uppercase text-rose-gold font-bold mb-4 block">Visual Diary</span>
        <h2 className="text-4xl md:text-5xl font-serif">Portfolio & Salon</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 0.98 }}
            className="aspect-square bg-blush overflow-hidden rounded-[2rem] relative group cursor-pointer shadow-lg"
          >
            <img 
              src={img.url} 
              alt={img.cat} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-salon-ink/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white text-[11px] uppercase tracking-[0.4em] font-bold border-y border-white/30 py-3 px-8">{img.cat}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const BookNowSection = () => {
  return (
    <section id="book" className="py-32 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-[4rem] p-16 md:p-28 text-center space-y-12 border border-blush/40 shadow-2xl shadow-rose-gold/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-gold via-blush to-rose-gold"></div>
        
        <div className="space-y-6">
          <span className="text-rose-gold uppercase tracking-[0.5em] font-bold text-[11px]">Ready To Glow?</span>
          <h2 className="text-5xl md:text-7xl font-serif leading-tight">Your private <br />pamper awaits.</h2>
          <p className="text-salon-ink/50 font-serif italic text-xl">Intimate, expert beauty care in Westham.</p>
        </div>

        <div className="flex flex-col items-center space-y-10 pt-4">
          <a 
            href="https://fresha.com" 
            className="bg-salon-ink text-white px-16 py-6 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-rose-gold transition-all duration-300 w-full md:w-auto shadow-2xl shadow-salon-ink/20"
          >
            Book Online with Fresha
          </a>
          <div className="flex flex-col items-center space-y-3">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-rose-gold/60">Or call us to chat</span>
            <a href="tel:+447736311847" className="text-2xl md:text-3xl font-serif hover:text-rose-gold transition-colors flex items-center gap-4 group">
              <Phone size={24} className="text-rose-gold group-hover:scale-110 transition-transform" /> +44 7736 311847
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-white pt-32 pb-16 border-t border-blush/30">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <div className="flex flex-col">
            <span className="font-serif text-3xl tracking-widest uppercase text-salon-ink">The Beauty Works</span>
            <span className="text-xs tracking-[0.4em] uppercase font-bold text-rose-gold font-sans mt-1">Permanent Make Up</span>
          </div>
          <p className="text-sm text-salon-ink/60 leading-relaxed font-sans max-w-xs">A boutique home salon experience offering luxury treatments with a private, one-to-one service in East Sussex.</p>
          <div className="flex gap-5">
            <a href="https://facebook.com/Thebeautyworksandpermanentmakeup" className="w-12 h-12 rounded-full border border-blush flex items-center justify-center text-salon-ink hover:bg-rose-gold hover:text-white transition-all shadow-sm">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-blush flex items-center justify-center text-salon-ink hover:bg-rose-gold hover:text-white transition-all shadow-sm">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-rose-gold">Contact Details</h4>
          <div className="space-y-6 text-[13px] text-salon-ink/70 font-sans">
            <p className="flex items-start gap-4">
              <MapPin size={22} className="text-rose-gold shrink-0 mt-0.5" />
              <span>5 Paddock Cottages, Peelings Lane,<br className="hidden sm:block" />Westham, Pevensey BN24 5HE</span>
            </p>
            <p className="flex items-center gap-4">
              <Phone size={20} className="text-rose-gold" />
              +44 7736 311847
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-rose-gold">At Home Clinic Hours</h4>
          <div className="space-y-4 text-[13px] text-salon-ink/70 font-sans">
            <div className="flex justify-between border-b border-blush/20 pb-3">
              <span>Mon – Fri</span>
              <span className="font-bold">09:00 – 18:00</span>
            </div>
            <div className="flex justify-between border-b border-blush/20 pb-3">
              <span>Saturday</span>
              <span className="font-bold">09:00 – 16:00</span>
            </div>
            <div className="flex justify-between pb-3">
              <span>Sunday</span>
              <span className="font-bold opacity-40 italic">By Appointment</span>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-rose-gold">Our Location</h4>
          <div className="h-56 rounded-3xl overflow-hidden grayscale opacity-80 border border-blush/40 shadow-inner group">
             <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2522.6106677935745!2d0.32283997701103083!3d50.83842605995403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47df03998f86f345%3A0xc399f7831d8e64e5!2sPeelings%20Ln%2C%20Westham%2C%20Pevensey!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 border-t border-blush/20 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-salon-ink/30">
        <p>© {new Date().getFullYear()} The Beauty Works & Permanent Make Up</p>
        <div className="flex gap-10">
          <a href="#" className="hover:text-rose-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-rose-gold transition-colors">Client Guidelines</a>
        </div>
      </div>
    </footer>
  );
};

// --- SEO component for Meta Tags and Schema ---
const SEO = () => {
  useEffect(() => {
    // Basic meta updates
    document.title = "The Beauty Works & Permanent Make Up | Beauty Salon in Westham, Pevensey";
    
    // Schema Injection
    const schemaContent = {
      "@context": "https://schema.org",
      "@type": ["BeautySalon", "HealthAndBeautyBusiness"],
      "name": "The Beauty Works & Permanent Make Up",
      "image": "https://images.unsplash.com/photo-1560750588-73207b1ef5b8",
      "telephone": "+447736311847",
      "url": window.location.origin,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5 Paddock Cottages, Peelings Lane",
        "addressLocality": "Westham, Pevensey",
        "addressRegion": "East Sussex",
        "postalCode": "BN24 5HE",
        "addressCountry": "GB"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 50.838426,
        "longitude": 0.322839
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Saturday",
          "opens": "09:00",
          "closes": "16:00"
        }
      ],
      "sameAs": [
        "https://facebook.com/Thebeautyworksandpermanentmakeup"
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaContent);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
};

// --- Main App Component ---

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-rose-gold/20 selection:text-salon-ink">
      <SEO />
      <Navbar />
      
      <main className="overflow-x-hidden">
        <Hero />
        <TrustBar />
        <Services />
        
        {/* Decorative separator */}
        <div className="flex justify-center items-center gap-8 py-8 opacity-20">
          <div className="h-px w-24 bg-rose-gold"></div>
          <Heart size={20} className="text-rose-gold" />
          <div className="h-px w-24 bg-rose-gold"></div>
        </div>

        <PMUFeatured />
        <WhyUs />
        <Testimonials />
        <Gallery />
        <BookNowSection />
      </main>

      <Footer />
      
      {/* WhatsApp / Call Floating Button for Mobile */}
      <a 
        href="tel:+447736311847"
        className="md:hidden fixed bottom-6 right-6 z-50 bg-rose-gold text-white p-4 rounded-full shadow-2xl animate-bounce"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
