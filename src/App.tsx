/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useSpring, 
  useTransform 
} from 'motion/react';
import { 
  Search, 
  User, 
  Menu, 
  X, 
  Play, 
  Star, 
  Clock, 
  Calendar, 
  ArrowUpRight, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Volume2, 
  VolumeX, 
  Compass, 
  Sliders, 
  Share2, 
  RotateCw, 
  Layers, 
  Sparkles,
  Info
} from 'lucide-react';
import SpotlightReveal from './components/SpotlightReveal';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  
  // States for interactive logic
  const [isMuted, setIsMuted] = useState(true);
  const [gravityPreset, setGravityPreset] = useState<'0G' | '0.4G' | '1G'>('0G');
  const [detailDrawerItem, setDetailDrawerItem] = useState<any | null>(null);
  const [solarTime, setSolarTime] = useState<number>(14); // 24-hour dial

  // Coordinates Bento active coordinates
  const [selectedSector, setSelectedSector] = useState<number | null>(null);

  // Slider Refs for premium custom horizontal slider
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderScrollLeft, setSliderScrollLeft] = useState(0);
  const [maxScroll, setMaxScroll] = useState(1);

  // Scroll Progress indicator at screen bottom
  const { scrollYProgress } = useScroll();
  const scaleXProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const navLinks = [
    { name: "Zero-G Hero", href: "#hero" },
    { name: "Atlas Coordinates", href: "#celestial" },
    { name: "Natural Sanctuary", href: "#nature" },
    { name: "Vistas & Horizons", href: "#vistas" },
    { name: "Mountain Light", href: "#mountains" },
    { name: "The Cinematic Reel", href: "#reel-section" },
    { name: "Gravity Lab", href: "#gravity-lab" },
    { name: "Studio Registry", href: "#studio" }
  ];

  const categories = ['All', 'Conceptual', 'Nature', 'Sci-Fi'];

  // Highly premium cinematic content data with Unsplash high quality matching images
  const mediaReels = [
    {
      id: 1,
      title: "Silent Horizon: Gravity Zero",
      category: "Conceptual",
      duration: "18 min",
      rating: "9.2/10",
      vibe: "Meditative & Light",
      themeColor: "from-blue-600/30 to-purple-600/30",
      release: "April, 2025",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80", // Red Sneaker Hero
      desc: "An exploration of suspension principles where classic technical wear exits earthly realms to enter absolute silent vacuums."
    },
    {
      id: 2,
      title: "Verdant Echoes",
      category: "Nature",
      duration: "120 min",
      rating: "9.5/10",
      vibe: "Biophilic Zen",
      themeColor: "from-emerald-600/30 to-teal-600/30",
      release: "May, 2025",
      img: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=1200&q=80", // Lush green pond Unsplash requested
      desc: "Delicately tracing micro-reflections across a deep quiet pond, where flora and dark obsidian coordinates coalesce perfectly."
    },
    {
      id: 3,
      title: "Solar Tectonic Peaks",
      category: "Nature",
      duration: "45 min",
      rating: "8.9/10",
      vibe: "Geometrical Light",
      themeColor: "from-orange-600/30 to-amber-600/30",
      release: "June, 2025",
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", // Rugged mountains requested
      desc: "A mesmerizing time-slice of early morning rays raking across peak granite spines and dark structural basins."
    },
    {
      id: 4,
      title: "Stardust Sanctuary",
      category: "Sci-Fi",
      duration: "75 min",
      rating: "9.1/10",
      vibe: "Cosmic Organic",
      themeColor: "from-fuchsia-600/30 to-rose-600/30",
      release: "October, 2025",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80", // Deep digital cosmic
      desc: "Interweaving deep forest bioluminescence with zero-g crystalline structure designs floating in orbit."
    },
    {
      id: 5,
      title: "Neon Forest Matrix",
      category: "Sci-Fi",
      duration: "62 min",
      rating: "8.8/10",
      vibe: "Techno-Flora",
      themeColor: "from-green-600/30 to-indigo-600/30",
      release: "December, 2025",
      img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80", // Lush green plants close up
      desc: "An architectural digital interface tracking life signs under synthetic rainfall with floating mechanical items."
    }
  ];

  const sectorData = [
    {
      id: 1,
      title: "Sector Null: Obsidian Base",
      coordinates: "42° 11' N, 71° 03' W",
      status: "Floating Synced",
      temp: "-12°C",
      density: "0.01 g/cm³",
      img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
      vibe: "Absolute silent ground station showcasing gravity-defying basalt formations."
    },
    {
      id: 2,
      title: "Sector One: Biophilic Pond",
      coordinates: "01° 44' S, 32° 12' E",
      status: "Submerged Active",
      temp: "18°C",
      density: "0.99 g/cm³",
      img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80",
      vibe: "A perfect emerald ecosystem where botanical water trails simulate organic computer memory loops."
    },
    {
      id: 3,
      title: "Sector Two: Glacier Spines",
      coordinates: "89° 00' N, 00° 00' E",
      status: "Frozen Locked",
      temp: "-56°C",
      density: "0.91 g/cm³",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80",
      vibe: "Stark ridges where sub-zero light slices down razor-sharp granite crevices."
    }
  ];

  // Logic to handle custom smooth slider navigation
  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const amount = clientWidth * 0.8;
      const target = direction === 'left' ? scrollLeft - amount : scrollLeft + amount;
      sliderRef.current.scrollTo({ left: target, behavior: 'smooth' });
    }
  };

  const handleSliderScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setSliderScrollLeft(scrollLeft);
      setMaxScroll(scrollWidth - clientWidth);
    }
  };

  useEffect(() => {
    const handleResize = () => handleSliderScroll();
    window.addEventListener('resize', handleResize);
    // Initial calculation delayed to let styles load
    const timer = setTimeout(() => handleSliderScroll(), 500);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  const filteredReels = activeTab === 'All' 
    ? mediaReels 
    : mediaReels.filter(reel => reel.category === activeTab);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 4000);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex flex-col bg-black text-white font-sans overflow-x-hidden selection:bg-white selection:text-black scroll-smooth">
      
      {/* Scroll indicator - Top of screen */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-white origin-left z-[100]" 
        style={{ scaleX: scaleXProgress }}
      />

      {/* FIXED PREMIUM APPARATUS CONTROLS (Floating widget for overall volume and ambient soundtrack) */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsMuted(!isMuted)}
          className="liquid-glass w-12 h-12 rounded-full flex items-center justify-center text-white/90 hover:text-white pointer-events-auto cursor-pointer shadow-2xl border border-white/10"
          title={isMuted ? "Enable Ambient Audio Feed" : "Mute Sound"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="animate-pulse" />}
        </motion.button>
      </div>

      {/* Hidden background sound track if unmuted */}
      {!isMuted && (
        <iframe
          src="https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1&loop=1&playlist=5qap5aO4i9A&mute=0"
          className="w-0 h-0 absolute pointer-events-none opacity-0"
          allow="autoplay; encrypted-media"
          title="Ambient Soundscape"
        />
      )}

      {/* Navbar (z-index 50, fixed positioned across all dynamic bento blocks) */}
      <header className="w-full fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <nav className="flex items-center justify-between px-4 sm:px-6 md:px-12 py-4 md:py-6">
          {/* Logo */}
          <div
            id="brand-logo"
            className="animate-blur-fade-up h-8 md:h-10 flex items-center justify-center select-none"
            style={{ animationDelay: '0ms' }}
          >
            <a href="#hero" className="flex items-center gap-2 group">
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center"
              >
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </motion.div>
              <span className="text-lg md:text-xl font-bold tracking-tighter text-white uppercase group-hover:text-gray-300 transition-colors">
                CINEMATIC
              </span>
            </a>
          </div>

          {/* Desktop navigation */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-wider text-gray-400 hover:text-white transition-colors duration-200 select-none font-semibold relative py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              id="search-btn"
              onClick={() => alert("Coordinate Database loaded. Filter items inside standard sections below.")}
              className="hidden sm:flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white liquid-glass transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Search size={14} />
              <span>Search</span>
            </button>

            <button
              id="profile-btn"
              onClick={() => alert("Access Registry authorized under guest privileges.")}
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full text-white liquid-glass transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <User size={14} />
            </button>

            {/* Hamburger Button */}
            <button
              id="hamburger-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden w-10 h-10 rounded-full flex items-center justify-center text-white liquid-glass focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Toggle Menu"
            >
              <div className="relative w-5 h-5 flex items-center justify-center">
                <Menu
                  size={18}
                  className={`absolute transition-all duration-500 ease-out transform ${
                    menuOpen ? 'rotate-180 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
                  }`}
                />
                <X
                  size={18}
                  className={`absolute transition-all duration-500 ease-out transform ${
                    menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-180 scale-50 opacity-0'
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute top-[72px] left-0 right-0 z-40 px-4 sm:px-6 py-6 bg-black/95 backdrop-blur-2xl border-b border-white/5 flex flex-col gap-2 overflow-hidden"
            >
              {navLinks.map((link, index) => (
                <motion.a
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.04 }}
                  key={link.name}
                  href={link.href}
                  className="block py-2 px-3 rounded-lg text-sm text-gray-300 font-medium hover:bg-white/5 hover:text-white hover:translate-x-1 transition-all"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3 sm:hidden">
                <button
                  onClick={() => { setMenuOpen(false); alert("Accessing Database..."); }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full text-xs font-semibold uppercase tracking-wider py-3 px-4 text-white liquid-glass cursor-pointer"
                >
                  <Search size={14} />
                  <span>Search</span>
                </button>
                <button
                  onClick={() => { setMenuOpen(false); alert("Guest Credentials Authorized."); }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white liquid-glass cursor-pointer"
                >
                  <User size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* SECTION 1: HERO SPOTLIGHT EXPERIENCE */}
      <section id="hero" className="w-full min-h-screen relative flex flex-col items-center justify-center pt-24 md:pt-36 pb-16">
        {/* Background Interactive Spotlight Reveal isolated inside this section wrapper */}
        <SpotlightReveal
          imageSrc="https://res.cloudinary.com/dtspre1ab/image/upload/v1780850985/Stone_with_green_plants_202606072139_g1bef4.jpg"
          videoSrc="https://res.cloudinary.com/dtspre1ab/video/upload/v1780848782/Sneaker_floating_zero_gravity_loop_202606072202_efkvj5.mp4"
        />

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto select-none pointer-events-auto">
          {/* Metadata row */}
          <div
            id="metadata-row"
            style={{ animationDelay: '300ms' }}
            className="flex flex-wrap items-center justify-center gap-6 mb-8 text-sm animate-blur-fade-up font-medium"
          >
            <div className="flex items-center gap-2">
              <Star size={16} className="fill-white text-white" />
              <span>8.7/10 IMDB</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-300">
              <Clock size={16} />
              <span>132 min</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-300">
              <Calendar size={16} />
              <span>April, 2025</span>
            </div>
          </div>

          {/* Title */}
          <h1
            id="hero-title"
            style={{ animationDelay: '400ms' }}
            className="text-5xl sm:text-7xl font-normal tracking-tight mb-6 max-w-4xl leading-none animate-blur-fade-up"
          >
            Step Through. <br />Work Smarter.
          </h1>

          {/* Description */}
          <p
            id="hero-desc"
            style={{ animationDelay: '500ms' }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed animate-blur-fade-up font-light"
          >
            A voyage through forgotten realms, where past and future intertwine. Move your cursor to pierce the veil and reveal live gravity-defying designs.
          </p>

          {/* CTA Buttons */}
          <div
            id="cta-buttons"
            style={{ animationDelay: '600ms' }}
            className="flex flex-wrap items-center justify-center gap-4 animate-blur-fade-up"
          >
            {/* Explore Reel */}
            <a
              href="#reel-section"
              className="bg-white text-black rounded-full font-semibold px-10 py-4 flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] cursor-pointer text-sm"
            >
              <Play size={16} className="fill-black text-black" />
              <span>Explore Reel</span>
            </a>

            {/* Learn More */}
            <a
              href="#nature"
              className="liquid-glass rounded-full px-10 py-4 font-semibold transition-transform duration-300 hover:scale-105 active:scale-95 hover:bg-white/5 cursor-pointer block text-center text-sm"
            >
              <span>The Sanctuary</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE COSMIC ATLAS COORDINATES (Bento Grid) */}
      <section id="celestial" className="w-full min-h-screen relative flex flex-col justify-center py-28 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-black via-gray-950/30 to-black border-t border-white/5">
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden -z-10 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1600&q=80"
            alt="Star field"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-6xl mx-auto w-full z-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-mono block">QUANTUM GRID DATABASE</span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">Atlas Coordinates</h2>
            </div>
            <p className="text-gray-400 max-w-md text-sm md:text-base leading-relaxed font-light">
              Interactive geographic nodes tracing atmospheric telemetry, biophilic response metrics, and weightless structural centers.
            </p>
          </div>

          {/* Interactive Bento Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sectorData.map((sector, idx) => (
              <motion.div
                key={sector.id}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => setSelectedSector(selectedSector === sector.id ? null : sector.id)}
                className={`liquid-glass p-6 md:p-8 rounded-2xl flex flex-col justify-between min-h-[380px] transition-all duration-500 cursor-pointer overflow-hidden relative group border ${
                  selectedSector === sector.id ? 'border-white/40 ring-1 ring-white/20' : 'border-white/5'
                }`}
              >
                {/* Background image reveal on hover or click */}
                <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
                  <img
                    src={sector.img}
                    alt={sector.title}
                    className="w-full h-full object-cover transition-transform duration-700 opacity-20 group-hover:scale-105 group-hover:opacity-45"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                <div className="space-y-4 relative">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-white/50 block bg-white/5 px-2.5 py-1 rounded-full">{sector.coordinates}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-light mb-2 text-white">{sector.title}</h3>
                    <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
                      {sector.vibe}
                    </p>
                  </div>
                </div>

                {/* Expanded Details inside Bento Card */}
                <AnimatePresence>
                  {selectedSector === sector.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pt-4 mt-4 border-t border-white/10 space-y-3 font-mono text-xs text-white/80"
                    >
                      <div className="flex justify-between">
                        <span>TEMPERATURE:</span>
                        <span>{sector.temp}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ATMOSPHERE DENSITY:</span>
                        <span>{sector.density}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TELEMETRY FEED:</span>
                        <span className="text-emerald-400 tracking-wider">ACTIVE</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 font-mono text-[10px] text-white/40 relative">
                  <span className="uppercase">{sector.status}</span>
                  <div className="flex items-center gap-1 group-hover:text-white transition-colors">
                    <span>{selectedSector === sector.id ? 'CLOSE PARAMETERS' : 'EXPAND LOG'}</span>
                    <ArrowUpRight size={12} className="transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sub bento block for real-time telemetry details */}
          <div className="liquid-glass rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/5">
            <div className="flex items-center gap-4">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
              </span>
              <div className="text-left">
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">Server Coordinates Sync</span>
                <h4 className="text-sm md:text-base font-normal">Active telemetry mapping is connected to server-side processors successfully</h4>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => alert("Simulating global grid calibration...")} 
                className="bg-white/10 hover:bg-white text-white hover:text-black transition-colors px-6 py-2.5 rounded-full text-xs font-mono tracking-wider cursor-pointer font-bold uppercase"
              >
                Auto Calibrate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE LUSH BIOPHILIC SANCTUARY */}
      <section id="nature" className="w-full min-h-screen relative flex flex-col justify-center py-24 px-4 sm:px-6 md:px-12 bg-black">
        {/* Lush pond background image (j-mn1cCaVuU) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <img
            className="w-full h-full object-cover opacity-30 filter saturate-[0.65]"
            src="https://images.unsplash.com/photo-1542224566-6e85f2e6772f?auto=format&fit=crop&w=1600&q=80"
            alt="Lush green pond"
          />
        </div>

        <div className="max-w-6xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-white/80 font-mono inline-block bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
              Biophilic Synthesis
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-tight">
              A serene lake enveloped in lush greenery.
            </h2>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
              We explore the synthesis of fluid mechanics and nature. Under stellar exposure, botanical patterns mirror the zero-gravity sneakers shown in the hero stream, showcasing absolute calmness and perfect suspended animation.
            </p>
            
            {/* Interactive biophilic stats controller */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <motion.div 
                whileHover={{ y: -2 }}
                onClick={() => alert("Analyzing Oxygen levels... Reading optimal.")}
                className="liquid-glass px-5 py-4 rounded-xl flex items-center gap-4 transition-all hover:bg-white/[0.03] cursor-pointer"
              >
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <div className="text-left">
                  <div className="text-xs text-white/40 font-mono uppercase">Flora Synthesis</div>
                  <div className="text-sm font-medium">99.4% Oxygen Output</div>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -2 }}
                onClick={() => alert("Sensor calibrating biophilic density... Perfect ratio index.")}
                className="liquid-glass px-5 py-4 rounded-xl flex items-center gap-4 transition-all hover:bg-white/[0.03] cursor-pointer"
              >
                <div className="w-3 h-3 rounded-full bg-teal-400 animate-pulse" />
                <div className="text-left">
                  <div className="text-xs text-white/40 font-mono uppercase">Refractive Index</div>
                  <div className="text-sm font-medium">1.33 Liquid Absolute</div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* Interactive Bento Card */}
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="liquid-glass p-8 rounded-3xl space-y-6 border border-white/10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <div className="aspect-square w-full rounded-2xl overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80"
                  alt="Deep forest sanctuary path"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-transparent to-transparent flex flex-col justify-end p-5">
                  <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest mb-1">BOTANICAL EXPEDITION</span>
                  <p className="text-xs text-white/90">Click the research link below for raw geographic datasets.</p>
                </div>
              </div>
              <blockquote className="text-sm italic text-gray-300 font-light border-l-2 border-white/20 pl-4">
                "Botanical water trails maintain zero physical residue when interacting with floating carbon fibers under our high-speed solar capture arrays."
              </blockquote>
              <div className="text-xs font-mono text-white/60 flex justify-between items-center bg-white/5 p-3.5 rounded-lg border border-white/5">
                <span>SPECIES CLASSIFIED // #9042</span>
                <button 
                  onClick={() => alert("Downloading botanical telemetry archive ... Success.")} 
                  className="text-white hover:underline cursor-pointer font-bold"
                >
                  DOWNLOAD DATA
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INFINITE VISTAS & HORIZONS */}
      <section id="vistas" className="w-full min-h-screen relative flex flex-col justify-center py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-black via-slate-950/20 to-black">
        {/* Sky / Clouds floating background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none -z-10"
          src="https://assets.mixkit.co/videos/preview/mixkit-clouds-passing-by-under-the-sun-41662-large.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="max-w-6xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 lg:order-2">
            <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-mono inline-block">THE BOUNDLESS QUIET</span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">
              Beyond the Boundless Quietude
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
              Observe clouds tracing slowly over silent canyons. We deploy autonomous optical receptors across standard mountains to align space configurations with luxury minimal design.
            </p>

            <div className="p-4 rounded-2xl liquid-glass border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                <span className="font-mono text-xs text-white/70">WAVE PATTERN FREQUENCY</span>
              </div>
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-white/10">340.2 MHz</span>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => alert("Sensor Arrays successfully activated onto remote mountain vertices.")}
                className="liquid-glass px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 cursor-pointer flex items-center gap-2.5 shadow-lg"
              >
                <span>Deploy Remote Receivers</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          <div className="lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="liquid-glass p-6 rounded-2xl text-center space-y-2 border border-white/5 cursor-pointer"
                onClick={() => alert("Telemetry latency recalibrated to zero.")}
              >
                <span className="text-3xl md:text-4xl font-light font-mono text-white">0.32s</span>
                <span className="text-[10px] text-white/40 block font-mono uppercase tracking-wider">LATENCY DELAY</span>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.03 }}
                className="liquid-glass p-6 rounded-2xl text-center space-y-2 border border-white/5 cursor-pointer"
                onClick={() => alert("Float ratio locked in space state.")}
              >
                <span className="text-3xl md:text-4xl font-light font-mono text-white">100%</span>
                <span className="text-[10px] text-white/40 block font-mono uppercase tracking-wider">FLOAT COEFFICIENT</span>
              </motion.div>

              <div className="liquid-glass p-6 rounded-2xl space-y-3 col-span-2 border border-white/5 text-center">
                <span className="text-lg font-light text-white block">Horizon Transition Cycle</span>
                <div className="flex justify-center items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block animate-ping" />
                  <span className="text-[10px] text-white/50 font-mono uppercase">GLOBAL MATRIX AUTO-TRANSITION ACTIVE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: RUGGED MOUNTAINS & SOLAR DIAL DYNAMICS */}
      <section id="mountains" className="w-full min-h-screen relative flex flex-col justify-center py-28 px-4 sm:px-6 md:px-12 bg-black border-t border-white/5">
        {/* Mountain background image (HHlk_J3E1p8) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <img
            className="w-full h-full object-cover opacity-25 filter contrast-[1.1] grayscale-[10%]"
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80"
            alt="Rugged mountains"
          />
        </div>

        <div className="max-w-6xl mx-auto w-full z-10 space-y-12">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs uppercase tracking-[0.25em] text-white/50 font-mono block">Granite & Shadows</span>
              <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-none text-white">
                Rugged mountains and deep valleys under crystal clear skies.
              </h2>
              <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
                Interact with the Solar Arc slider below to dynamically shift daylight settings, simulating the razor shadows crossing the heavy canyon ridges.
              </p>
            </div>

            {/* SOLAR DIAL CONTROL CORE (Interactive Dial!) */}
            <div className="liquid-glass p-5 rounded-2xl border border-white/10 w-full lg:max-w-sm space-y-4">
              <div className="flex justify-between items-center font-mono text-xs">
                <span>SOLAR DIAL CONTROLLERS</span>
                <span className="text-white bg-white/10 px-2 py-0.5 rounded font-bold">{solarTime}:00 HRS</span>
              </div>
              
              <div className="space-y-1">
                <input
                  type="range"
                  min="6"
                  max="20"
                  value={solarTime}
                  onChange={(e) => setSolarTime(Number(e.target.value))}
                  className="w-full accent-white bg-white/20 h-1 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>SUNRISE (06:00)</span>
                  <span>NOON</span>
                  <span>SUNSET (20:00)</span>
                </div>
              </div>

              {/* Dynamic feedback display representing live shadows */}
              <div className="bg-black/40 p-3 rounded-lg border border-white/5 font-mono text-[9px] text-gray-300 leading-normal">
                {solarTime <= 9 ? (
                  <span className="text-amber-300/90">● MORNING AMBER ARC: LONG, EXPANSIVE SHADOWS CROSS THE VERTICAL RIDGES</span>
                ) : solarTime <= 15 ? (
                  <span className="text-white">● SUN AT ZENITH: MAXIMUM GRAPHIC CONTRAST AND ABSOLUTE RUGGED EXPOSURE</span>
                ) : (
                  <span className="text-purple-300/90">● EVENING TWILIGHT SHIELD: DEEP ORANGE GRADIENT RETREATING INTO RECEPTOR CRADLES</span>
                )}
              </div>
            </div>
          </div>

          {/* Cards showcasing mountain properties */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div 
              whileHover={{ y: -4 }}
              onClick={() => { setSolarTime(7); alert("Solar dial set to Morn Razor."); }}
              className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 cursor-pointer group"
            >
              <div className="text-[10px] font-mono text-white/40 uppercase">ANGLE // 01</div>
              <div className="text-lg font-normal group-hover:text-amber-200 transition-colors">Morn Razor</div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">Early solar arrays rake basalt spikes at critical 42-degree horizons.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -4 }}
              onClick={() => { setSolarTime(12); alert("Solar dial set to Noon Extreme."); }}
              className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 cursor-pointer group"
            >
              <div className="text-[10px] font-mono text-white/40 uppercase">ANGLE // 02</div>
              <div className="text-lg font-normal group-hover:text-blue-100 transition-colors">Vertical Zenith</div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">Shadows retreat fully, maximizing deep relief contrast and structural definition.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              onClick={() => { setSolarTime(16); alert("Solar dial set to Slate Dusk."); }}
              className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 cursor-pointer group"
            >
              <div className="text-[10px] font-mono text-white/40 uppercase">ANGLE // 03</div>
              <div className="text-lg font-normal group-hover:text-rose-200 transition-colors">Slate Dusk</div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">A stark minimal color scheme representing deep twilight and structural durability.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4 }}
              onClick={() => { setSolarTime(19); alert("Solar dial set to Night Coordinates."); }}
              className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-3 cursor-pointer group"
            >
              <div className="text-[10px] font-mono text-white/40 uppercase">ANGLE // 04</div>
              <div className="text-lg font-normal group-hover:text-purple-300 transition-colors">Night Abyss</div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">Canyons retain minimal twilight glow as deep space coordinates override the screen.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6: THE PREMIUM SMOOTH MOVIE REEL SLIDER */}
      <section id="reel-section" className="w-full min-h-screen relative flex flex-col justify-center py-28 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-black via-zinc-950/40 to-black">
        {/* Floating laser particles backgrounds */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none -z-10"
          src="https://assets.mixkit.co/videos/preview/mixkit-glowing-neon-tunnel-in-a-futuristic-ambient-41857-large.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="max-w-6xl mx-auto w-full z-10 space-y-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-mono block">EXCLUSIVE MASTER Reels</span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">The Cinematic Reel</h2>
              <p className="text-gray-400 text-sm md:text-base font-light max-w-lg leading-relaxed">
                Filter by theme archetype. Drag horizontally or click on items to open the premium detail drawer.
              </p>
            </div>

            {/* Premium Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === cat 
                      ? 'bg-white text-black font-bold shadow-lg scale-[1.03]' 
                      : 'text-gray-400 hover:text-white liquid-glass hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Smooth Horizontal Drag-to-Scroll Slider Container */}
          <div className="relative">
            {/* Left and Right navigation buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[-16px] md:left-[-24px] z-20">
              <button
                onClick={() => scrollSlider('left')}
                disabled={sliderScrollLeft <= 0}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center liquid-glass text-white border border-white/10 transition-all ${
                  sliderScrollLeft <= 0 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 hover:bg-white/5 active:scale-95 cursor-pointer'
                }`}
                aria-label="Previous Slides"
              >
                <ChevronLeft size={20} />
              </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-[-16px] md:right-[-24px] z-20">
              <button
                onClick={() => scrollSlider('right')}
                disabled={sliderScrollLeft >= maxScroll - 5}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center liquid-glass text-white border border-white/10 transition-all ${
                  sliderScrollLeft >= maxScroll - 5 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 hover:bg-white/5 active:scale-95 cursor-pointer'
                }`}
                aria-label="Next Slides"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* The Horizontal Overflow Container */}
            <div
              ref={sliderRef}
              onScroll={handleSliderScroll}
              className="flex gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory pointer-events-auto"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredReels.map((reel) => (
                <motion.div
                  layout
                  key={reel.id}
                  whileHover={{ y: -6 }}
                  className="min-w-[280px] sm:min-w-[340px] md:min-w-[420px] snap-start flex-shrink-0"
                >
                  <div className="liquid-glass rounded-3xl p-3 h-full border border-white/5 flex flex-col relative overflow-hidden group shadow-xl">
                    
                    {/* Media Image Backdrop */}
                    <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden relative">
                      <img
                        src={reel.img}
                        alt={reel.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/10 to-transparent" />
                      
                      {/* Play Hover Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          onClick={() => setDetailDrawerItem(reel)}
                          className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform cursor-pointer"
                        >
                          <Play size={20} className="fill-black text-black ml-1" />
                        </button>
                      </div>

                      <span className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono border border-white/10 uppercase tracking-widest">
                        {reel.category}
                      </span>
                    </div>

                    {/* Metadata */}
                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs text-white/50 font-mono">
                          <span>{reel.release}</span>
                          <span className="flex items-center gap-1">
                            <Star size={12} className="fill-white text-white" />
                            {reel.rating}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-normal leading-snug group-hover:text-gray-300 transition-colors">
                          {reel.title}
                        </h3>
                      </div>

                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed font-light">
                        {reel.desc}
                      </p>

                      <div className="pt-4 flex justify-between items-center border-t border-white/5 mt-2">
                        <span className="text-[10px] font-mono text-[#a1a1aa] uppercase tracking-wider">{reel.vibe}</span>
                        <button
                          onClick={() => setDetailDrawerItem(reel)}
                          className="text-xs font-semibold hover:underline cursor-pointer text-white flex items-center gap-1"
                        >
                          <span>DETAILS</span>
                          <ArrowUpRight size={12} />
                        </button>
                      </div>
                    </div>

                  </div>
                </motion.div>
              ))}
            </div>

            {/* Slider bottom progress bar tracker */}
            <div className="w-40 mx-auto h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <div 
                className="absolute top-0 bottom-0 left-0 bg-white rounded-full transition-all duration-100" 
                style={{ 
                  width: `${maxScroll > 0 ? (sliderScrollLeft / maxScroll) * 100 : 0}%`,
                  minWidth: '20%'
                }}
              />
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 7: INTERACTIVE LEVITATION PHYSICS LAB & SANDBOX */}
      <section id="gravity-lab" className="w-full min-h-screen relative flex flex-col justify-center py-24 px-4 sm:px-6 md:px-12 bg-black">
        {/* Abstract smoke drifting backgrounds */}
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none -z-10"
          src="https://assets.mixkit.co/videos/preview/mixkit-thick-white-smoke-texture-background-41710-large.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="max-w-6xl mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-mono inline-block">GRAVITATIONAL CORE LAB</span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight leading-tight">Levitational Lab</h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">
              Calibrate artificial gravitational constants of our virtual vectors. Change the space setup and try hovering over the interactive basalt module below.
            </p>

            {/* Dynamic Preset Radio Selectors */}
            <div className="flex gap-2.5 bg-white/5 p-1 rounded-full border border-white/10 max-w-sm justify-between">
              {(['0G', '0.4G', '1G'] as const).map((preset) => (
                <button
                  key={preset}
                  onClick={() => setGravityPreset(preset)}
                  className={`flex-1 text-center py-2.5 text-xs font-mono font-medium rounded-full cursor-pointer transition-colors ${
                    gravityPreset === preset ? 'bg-white text-black font-semibold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {preset} {preset === '0G' ? '(Null)' : preset === '0.4G' ? '(Mars)' : '(Earth)'}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="liquid-glass p-6 sm:p-8 rounded-3xl relative space-y-6 border border-white/5">
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5 font-mono text-xs">
                <span>SIMULATION_APP_CORE // LEVITATORS</span>
                <span className="text-emerald-400 animate-pulse flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                  <span>ONLINE FEED</span>
                </span>
              </div>

              {/* Sandbox stage */}
              <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-white/10 flex items-center justify-center bg-gray-950/70 p-6">
                
                {/* Simulated Floating Obsidian Block */}
                <div className="relative z-10 text-center space-y-6">
                  <motion.div
                    animate={{
                      y: gravityPreset === '0G' ? [-20, 20] : gravityPreset === '0.4G' ? [-8, 8] : [0, 0],
                      rotate: gravityPreset === '0G' ? [12, -12] : gravityPreset === '0.4G' ? [3, -3] : [0, 0],
                      scale: gravityPreset === '0G' ? 1.06 : gravityPreset === '0.4G' ? 1.01 : 0.95
                    }}
                    transition={{
                      y: { duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
                      rotate: { duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" },
                      scale: { duration: 2 }
                    }}
                    whileHover={{ scale: 1.13 }}
                    className={`w-32 h-32 mx-auto bg-gradient-to-tr from-white/15 via-white/5 to-white/40 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 ${
                      gravityPreset === '0G'
                        ? 'shadow-[0_25px_60px_rgba(255,255,255,0.2)]'
                        : gravityPreset === '0.4G'
                        ? 'shadow-[0_12px_30px_rgba(255,255,255,0.1)]'
                        : 'shadow-none'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1 select-none pointer-events-none">
                      <Sparkles size={20} className="text-white/80 animate-pulse" />
                      <span className="text-[10px] font-mono font-medium text-white/90">STONE_CUBE</span>
                    </div>
                  </motion.div>

                  <div className="text-xs font-mono text-white/40 space-y-1">
                    <div>GRAVITY VALUE: {gravityPreset === '0G' ? '0.00 m/s² (Zero-G)' : gravityPreset === '0.4G' ? '3.71 m/s² (Partial G)' : '9.81 m/s² (Normal G)'}</div>
                    <div className="text-[10px] text-zinc-500 font-light">HINT: Toggle buttons or hover obsidian item to calibrate spring responses.</div>
                  </div>
                </div>

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: STUDIO REGISTRY (Inquiries & Footer) */}
      <section id="studio" className="w-full min-h-screen relative flex flex-col justify-center py-28 px-4 sm:px-6 md:px-12 bg-black border-t border-white/5">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none -z-10"
          src="https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-loop-41851-large.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="max-w-4xl mx-auto w-full z-10 text-center space-y-12">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-white/50 font-mono block">COGNITIVE SYNC SYSTEMS</span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight leading-none text-white">Join the Sanctuary</h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light max-w-2xl mx-auto">
              Reciprocate zero-gravity dynamics in your everyday workflow designs. Register below to receive notification arrays on coordinate drops.
            </p>
          </div>

          <div className="max-w-md mx-auto relative z-20 pointer-events-auto">
            {newsletterSubscribed ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="liquid-glass p-8 rounded-3xl flex flex-col items-center justify-center space-y-3 border border-white/20"
              >
                <CheckCircle2 size={36} className="text-white mb-2" />
                <h3 className="text-xl font-normal">Subscription Verified</h3>
                <p className="text-xs text-gray-400 font-mono tracking-widest">GUEST INJECTED INTO CLIENT COGNITIVE DIRECTORY</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Insert secure email address..."
                  className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all font-light liquid-glass"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-white text-black font-semibold rounded-full text-sm hover:bg-gray-100 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer text-center whitespace-nowrap"
                >
                  Verify Access
                </button>
              </form>
            )}
          </div>

          {/* Clean elegant links / Footer specs */}
          <div className="pt-28 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-white/40">
            <div>
              <span>© 2026 CINEMATIC LABS INC. GENERAL RESERVES ACTIVE.</span>
            </div>
            <div className="flex gap-6">
              <a href="#hero" className="hover:text-white transition-colors">TOP SCREEN</a>
              <span className="text-white/20">•</span>
              <a href="#vistas" className="hover:text-white transition-colors">THE SANCTUARY</a>
              <span className="text-white/20">•</span>
              <a href="#reel-section" className="hover:text-white transition-colors">REEL ARCHIVES</a>
            </div>
          </div>
        </div>
      </section>

      {/* PREMIUM DETAILS DRAWER / SIDEBAR SLIDER OVERLAY */}
      <AnimatePresence>
        {detailDrawerItem && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailDrawerItem(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md pointer-events-auto cursor-pointer"
            />

            {/* Sidebar Slider Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              className="relative w-full max-w-xl h-full bg-[#0a0a0a] border-l border-white/10 shadow-2xl p-6 sm:p-10 flex flex-col justify-between overflow-y-auto pointer-events-auto text-left"
            >
              <div className="space-y-8">
                {/* Header Close button */}
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">COGNITIVE CATALOG FEED</span>
                  <button
                    onClick={() => setDetailDrawerItem(null)}
                    className="w-10 h-10 rounded-full flex items-center justify-center liquid-glass text-white/80 hover:text-white transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Banner Photo */}
                <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden relative shadow-2xl border border-white/5">
                  <img
                    src={detailDrawerItem.img}
                    alt={detailDrawerItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                </div>

                {/* Info Metadata */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-white border border-white/10 uppercase tracking-widest">
                      {detailDrawerItem.category}
                    </span>
                    <span className="text-xs font-mono text-white/40">RELEASE: {detailDrawerItem.release}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-white leading-tight">
                    {detailDrawerItem.title}
                  </h3>

                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5 font-mono text-center">
                      <div className="text-[10px] text-white/40 block">IMDB RATING</div>
                      <div className="text-sm font-semibold flex items-center justify-center gap-1 mt-1">
                        <Star size={12} className="fill-white text-white" />
                        <span>{detailDrawerItem.rating.split('/')[0]}</span>
                      </div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5 font-mono text-center">
                      <div className="text-[10px] text-white/40 block">DURATION</div>
                      <div className="text-sm font-semibold mt-1">{detailDrawerItem.duration}</div>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/5 font-mono text-center">
                      <div className="text-[10px] text-white/40 block">ENVIRONMENT</div>
                      <div className="text-sm font-semibold mt-1 uppercase text-ellipsis overflow-hidden whitespace-nowrap">{detailDrawerItem.vibe.split(' ')[0]}</div>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light pt-2">
                    {detailDrawerItem.desc}
                  </p>
                </div>
              </div>

              {/* Action buttons at footer of Drawer */}
              <div className="space-y-4 pt-10 border-t border-white/5 mt-8">
                <button
                  onClick={() => alert(`Streaming '${detailDrawerItem.title}' in simulated 4D absolute space resolution...`)}
                  className="w-full bg-white text-black py-4 rounded-full font-semibold flex items-center justify-center gap-3 hover:bg-gray-100 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg text-sm"
                >
                  <Play size={16} className="fill-black text-black" />
                  <span>Begin Stream Feed</span>
                </button>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => alert("Simulated offline cache generated onto your local device storage.")}
                    className="flex-1 py-3 text-xs uppercase tracking-wider font-semibold rounded-full border border-white/10 hover:bg-white/5 transition-colors cursor-pointer text-center text-white/90"
                  >
                    SYNC CAST
                  </button>
                  <button
                    onClick={() => alert("Receptor parameters copied successfully!")}
                    className="flex-1 py-3 text-xs uppercase tracking-wider font-semibold rounded-full border border-white/10 hover:bg-white/5 transition-colors cursor-pointer text-center text-white/90"
                  >
                    DUPLICATE URI
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
