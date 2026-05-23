import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Brain, Code, Puzzle, Rocket, BarChart3, Zap, Terminal, Send, Mail, MapPin, ArrowUpRight } from "lucide-react";

export default function AxowebLanding() {
  const [activePage, setActivePage] = useState("home");

  // Scroll spy tracking via IntersectionObserver
  useEffect(() => {
    const sections = ["home", "about", "services", "cases", "blog", "contact"];
    
    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActivePage(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px", // triggers when section hits middle of screen
      threshold: 0
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -96; // Offset to clear persistent capsule header
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActivePage(id);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#E0F2FE] via-[#F1F5F9] to-[#E2E8F0] text-slate-800 relative overflow-hidden tech-grid-bg transition-colors duration-700">
      
      {/* Light atmospheric space nebulas */}
      <div className="absolute -right-36 top-12 w-[600px] h-[600px] rounded-full nebula-glow-blue pointer-events-none z-0 opacity-80" />
      <div className="absolute left-1/4 top-1/3 w-[800px] h-[800px] rounded-full nebula-glow-indigo pointer-events-none z-0 opacity-70" />
      <div className="absolute left-10 -bottom-20 w-[500px] h-[500px] rounded-full nebula-glow-blue pointer-events-none z-0 opacity-55" />

      {/* Grid subtle noise overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.008] pointer-events-none z-0" />

      {/* Persistent Floating Capsule Navbar */}
      <Header activePage={activePage} scrollToSection={scrollToSection} />

      {/* Unified Single Page Layout */}
      <div className="pt-28 md:pt-36 flex flex-col gap-12 sm:gap-20 md:gap-28">
        <div id="home">
          <HeroSection scrollToSection={scrollToSection} />
          <BottomGridSection />
        </div>
        <div id="about">
          <AboutSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        <div id="cases">
          <CaseStudiesSection />
        </div>
        <div id="blog">
          <BlogSection />
        </div>
        <div id="contact">
          <ContactSection />
        </div>
      </div>

      <Footer activePage={activePage} scrollToSection={scrollToSection} />
    </main>
  );
}

/* Floating Capsule Navbar */
function Header({ activePage, scrollToSection }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6 pointer-events-none">
      <header className="pointer-events-auto bg-[#090D16]/90 border border-slate-800/80 rounded-full px-4 py-2 md:px-6 md:py-2.5 flex items-center justify-between shadow-2xl backdrop-blur-md max-w-3xl w-full gap-2 md:gap-4">
        
        {/* Left Branding Monogram */}
        <div className="flex items-center gap-2 cursor-pointer group shrink-0" onClick={() => scrollToSection("home")}>
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center border border-slate-800 group-hover:border-sky-500/40 transition-all duration-300">
            <svg viewBox="0 0 100 100" className="w-4.5 h-4.5 fill-white group-hover:fill-sky-400 transition-colors duration-300">
              <polygon points="10,80 38,20 48,20 20,80" />
              <polygon points="38,20 54,55 46,59 32,28" />
              <polygon points="18,54 36,50 34,55 16,59" />
              <polygon points="44,80 60,35 68,35 52,80" />
              <polygon points="60,35 72,68 64,71 54,43" />
              <polygon points="68,80 84,25 92,25 76,80" />
            </svg>
          </div>
          <span className="text-[11px] font-black tracking-[0.2em] text-white uppercase leading-none font-sans group-hover:text-sky-400 transition-colors hidden sm:block">AW</span>
        </div>

        {/* Center Pill Navigation */}
        <nav className="flex items-center gap-0.5 overflow-x-auto no-scrollbar shrink max-w-full">
          {[
            { id: "home", label: "Home" },
            { id: "about", label: "About" },
            { id: "services", label: "Services" },
            { id: "cases", label: "Cases" },
            { id: "blog", label: "Blog" },
            { id: "contact", label: "Contact" }
          ].map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`text-[8.5px] md:text-[10px] font-black tracking-[0.12em] md:tracking-[0.16em] uppercase transition-all duration-300 px-2.5 py-1.5 md:px-3.5 rounded-full shrink-0 ${
                  isActive
                    ? "bg-[#1E293B] border border-slate-700/60 text-white shadow-lg shadow-black/25"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right Button group with separator */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-[1px] h-4 bg-slate-800 hidden xs:block" />
          <button
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center justify-center bg-white hover:bg-sky-400 text-slate-950 px-3 py-1.5 md:px-4 rounded-full font-black text-[8px] md:text-[9px] tracking-[0.18em] uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-white/5"
          >
            say hi <span className="ml-1 text-[8px] font-sans">↗</span>
          </button>
        </div>
      </header>
    </div>
  );}

/* Home - Hero Section */
function HeroSection({ scrollToSection }) {
  const containerRef = useRef(null);

  return (
    <section ref={containerRef} className="px-6 md:px-12 pt-4 pb-28 relative z-10 max-w-7xl mx-auto w-full min-h-[calc(100vh-140px)] flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column - Headline & Subtext */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-white border border-slate-200/80 rounded-full shadow-[0_2px_8px_rgba(14,165,233,0.05)]">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse shadow-[0_0_6px_#38bdf8]" />
            <span className="text-[9.5px] font-black tracking-[0.2em] text-sky-700 uppercase flex items-center gap-1.5 font-sans">
              <Terminal className="w-3 h-3 stroke-[2.5]" /> SYSTEM ACTIVE
            </span>
          </div>
          
          <h1 className="text-[2.6rem] sm:text-5xl md:text-6xl lg:text-[4rem] font-black text-slate-900 leading-[1.05] tracking-[-0.035em] uppercase font-sans">
            AUTOMATE <br />
            INTELLIGENCE. <br />
            <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-650 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(14,165,233,0.08)]">
              BUILD <br />
              EXPERIENCES.
            </span>
          </h1>

          <div className="w-14 h-[2px] bg-gradient-to-r from-sky-500 to-transparent my-2" />
          
          <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
            We build AI automations and high-performance websites that help your business{" "}
            <span className="custom-underline font-black">grow</span> faster and{" "}
            <span className="custom-underline font-black">smarter</span>.
          </p>

          {/* Hero Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-4">
            <button 
              onClick={() => scrollToSection("contact")} 
              className="group flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full px-7 py-3.5 font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-slate-950/15"
            >
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button 
              onClick={() => scrollToSection("services")} 
              className="flex items-center gap-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-full px-7 py-3.5 font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:scale-105"
            >
              Explore Solutions
            </button>
          </div>
        </div>

        {/* Right Column - Globe */}
        <div className="lg:col-span-6 flex items-center justify-center relative min-h-[460px] sm:min-h-[520px] w-full mt-8 lg:mt-0">
          
          <div className="absolute w-[360px] h-[360px] bg-sky-400/5 rounded-full blur-[100px] pointer-events-none z-0" />
          
          <div className="relative w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] md:w-[480px] md:h-[480px] flex items-center justify-center animate-float z-10">
            
            <svg viewBox="0 0 500 500" className="w-full h-full absolute overflow-visible select-none" style={{ overflow: 'visible' }}>
              <defs>
                <radialGradient id="planetBodyGrad" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#f0f9ff" />
                  <stop offset="60%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#bae6fd" />
                </radialGradient>
                
                <radialGradient id="planetHaloGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.22" />
                  <stop offset="90%" stopColor="#38bdf8" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="ringGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                  <stop offset="15%" stopColor="#0ea5e9" stopOpacity="0.38" />
                  <stop offset="50%" stopColor="#0284c7" stopOpacity="0.85" />
                  <stop offset="85%" stopColor="#0ea5e9" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>

              <g transform="rotate(-22, 250, 250)">
                <path d="M 50,250 A 200,58 0 0,1 450,250" fill="none" stroke="url(#ringGrad)" strokeWidth="3" opacity="0.5" />

                <line x1="250" y1="192" x2="250" y2="70" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <circle cx="250" cy="70" r="2.5" fill="#94a3b8" />
                
                <line x1="390" y1="208" x2="480" y2="120" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <circle cx="480" cy="120" r="2.5" fill="#94a3b8" />

                <line x1="375" y1="292" x2="470" y2="380" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <circle cx="470" cy="380" r="2.5" fill="#94a3b8" />

                <line x1="125" y1="292" x2="30" y2="380" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <circle cx="30" cy="380" r="2.5" fill="#94a3b8" />

                <line x1="85" y1="210" x2="-20" y2="140" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
                <circle cx="-20" cy="140" r="2.5" fill="#94a3b8" />

                <circle cx="250" cy="192" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" className="glow-icon animate-pulse" />
                <circle cx="390" cy="208" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" className="glow-icon animate-pulse" />
                <circle cx="375" cy="292" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" className="glow-icon animate-pulse" />
                <circle cx="125" cy="292" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" className="glow-icon animate-pulse" />
                <circle cx="85" cy="210" r="5.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" className="glow-icon animate-pulse" />
              </g>

              <circle cx="250" cy="250" r="145" fill="url(#planetHaloGrad)" />
              <circle cx="250" cy="250" r="125" fill="url(#planetBodyGrad)" stroke="#bae6fd" strokeWidth="1.5" className="glass-sphere" />

              <g transform="translate(192, 192) scale(1.15)" className="glow-glow">
                <polygon points="10,80 38,20 48,20 20,80" fill="#1E293B" opacity="0.95" />
                <polygon points="38,20 54,55 46,59 32,28" fill="#334155" opacity="0.9" />
                <polygon points="18,54 36,50 34,55 16,59" fill="#475569" opacity="0.85" />
                <polygon points="44,80 60,35 68,35 52,80" fill="#334155" opacity="0.9" />
                <polygon points="60,35 72,68 64,71 54,43" fill="#64748B" opacity="0.8" />
                <polygon points="68,80 84,25 92,25 76,80" fill="#1E293B" opacity="0.95" />
              </g>

              <g transform="rotate(-22, 250, 250)">
                <path d="M 450,250 A 200,58 0 0,1 50,250" fill="none" stroke="url(#ringGrad)" strokeWidth="4" strokeLinecap="round" className="orbital-ring" />
              </g>
            </svg>

            <div className="absolute top-[20px] left-[50%] -translate-x-[50%] flex flex-col items-center group cursor-pointer z-30">
              <div className="bg-white/95 border border-sky-100 rounded-xl px-4 py-2 flex items-center gap-2 shadow-md hover:border-sky-400 hover:shadow-lg transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
                <span className="text-[10px] font-black tracking-[0.18em] text-slate-800 uppercase">AI AUTOMATIONS</span>
              </div>
            </div>

            <div className="absolute top-[80px] right-[-30px] flex flex-col items-start group cursor-pointer z-30">
              <div className="bg-white/95 border border-sky-100 rounded-xl px-4 py-2 flex items-center gap-2 shadow-md hover:border-sky-400 hover:shadow-lg transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
                <span className="text-[10px] font-black tracking-[0.18em] text-slate-800 uppercase">SMART WORKFLOWS</span>
              </div>
            </div>

            <div className="absolute bottom-[80px] right-[-35px] flex flex-col items-start group cursor-pointer z-30">
              <div className="bg-white/95 border border-sky-100 rounded-xl px-4 py-2 flex items-center gap-2 shadow-md hover:border-sky-400 hover:shadow-lg transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
                <span className="text-[10px] font-black tracking-[0.18em] text-slate-800 uppercase">SCALABLE SOLUTIONS</span>
              </div>
            </div>

            <div className="absolute bottom-[80px] left-[-35px] flex flex-col items-end group cursor-pointer z-30">
              <div className="bg-white/95 border border-sky-100 rounded-xl px-4 py-2 flex items-center gap-2 shadow-md hover:border-sky-400 hover:shadow-lg transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
                <span className="text-[10px] font-black tracking-[0.18em] text-slate-800 uppercase">INTEGRATIONS</span>
              </div>
            </div>

            <div className="absolute top-[170px] left-[-45px] flex flex-col items-end group cursor-pointer z-30">
              <div className="bg-white/95 border border-sky-100 rounded-xl px-4 py-2 flex items-center gap-2 shadow-md hover:border-sky-400 hover:shadow-lg transition-all duration-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-ping" />
                <span className="text-[10px] font-black tracking-[0.18em] text-slate-800 uppercase">WEB DEVELOPMENT</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 6. MOUNTAIN TERRAIN BASE */}
      <div className="absolute bottom-0 left-0 right-0 h-[140px] z-20 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="sunriseGlow" x1="0.5" y1="1" x2="0.5" y2="0">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="45%" stopColor="#e0f2fe" stopOpacity="0.5" />
              <stop offset="80%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1440" height="200" fill="url(#sunriseGlow)" />
          <path d="M 0,200 L 0,135 L 80,105 L 170,140 L 290,90 L 430,145 L 560,75 L 680,130 L 810,65 L 950,135 L 1100,85 L 1240,130 L 1400,80 L 1440,95 L 1440,200 Z" fill="#334155" opacity="0.8" />
          <path d="M 0,200 L 0,155 L 110,125 L 230,170 L 370,105 L 490,160 L 650,90 L 780,150 L 910,110 L 1050,165 L 1200,105 L 1320,145 L 1440,115 L 1440,200 Z" fill="#1E293B" stroke="#bae6fd" strokeWidth="0.5" opacity="0.95" />
          <path d="M 0,200 L 0,175 L 150,145 L 300,180 L 450,130 L 590,170 L 760,115 L 880,160 L 1010,125 L 1150,175 L 1280,140 L 1400,170 L 1440,145 L 1440,200 Z" fill="#0F172A" />
        </svg>
      </div>

    </section>
  );
}

/* Home - Capabilities Grid */
function BottomGridSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const cards = [
    {
      id: "01",
      title: "AI AUTOMATIONS",
      description: "Smart automations that save time, reduce manual work and scale effortlessly.",
      icon: Brain,
    },
    {
      id: "02",
      title: "WEB DEVELOPMENT",
      description: "Fast. Responsive. Modern websites built to perform and convert.",
      icon: Code,
    },
    {
      id: "03",
      title: "INTEGRATIONS",
      description: "Connect your tools. Automate your stack. Simplify everything.",
      icon: Puzzle,
    },
    {
      id: "04",
      title: "PERFORMANCE",
      description: "Optimized for speed, SEO and scalability. Built for results.",
      icon: Rocket,
    },
    {
      id: "05",
      title: "GROWTH",
      description: "Solutions that drive growth, leads and long-term impact.",
      icon: BarChart3,
    },
  ];

  return (
    <section id="capabilities" ref={sectionRef} className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full relative z-30">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200/20 via-indigo-100/10 to-transparent rounded-[40px] pointer-events-none -z-10" />

      <div className="flex flex-col items-start mb-12 gap-3">
        <span className="text-[10px] font-black tracking-[0.25em] text-sky-600 uppercase flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 glow-icon" /> Core Capabilities
        </span>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight uppercase">
          High-Performance Ecosystem
        </h3>
      </div>

      <div className="bg-white/80 border border-slate-200/80 rounded-[30px] overflow-hidden backdrop-blur-md shadow-sm shadow-slate-200/40">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/60">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 flex flex-col items-start gap-6 hover:bg-sky-50/20 cursor-pointer group transition-colors duration-300"
              >
                <div className="flex justify-between items-center w-full">
                  <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100/80 flex items-center justify-center text-sky-600 group-hover:text-white group-hover:bg-sky-600 group-hover:border-sky-500 transition-all duration-300 glow-icon shadow-sm">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <span className="text-[10.5px] font-black text-slate-400 font-sans tracking-wide">({card.id})</span>
                </div>

                <div className="flex flex-col gap-3.5 mt-2">
                  <h4 className="text-[11.5px] sm:text-xs font-black tracking-[0.15em] text-slate-800 uppercase leading-none font-sans group-hover:text-sky-600 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-[12.5px] sm:text-[13px] text-slate-500 leading-relaxed font-medium mt-1">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* About Us Section */
function AboutSection() {
  return (
    <section className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto w-full relative z-10 min-h-[calc(100vh-140px)] flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.03),transparent_70%)] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 w-full items-start">
        
        {/* Left Side Title block */}
        <div className="lg:col-span-6 flex flex-col items-start gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-slate-400" />
            <span className="text-[11px] font-black tracking-[0.25em] text-slate-505 text-slate-500 uppercase font-sans">
              ABOUT US
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-slate-900 tracking-tight leading-[1.1] font-serif uppercase">
            Transforming <br />
            <span className="italic font-normal lowercase tracking-wide text-sky-600">Vision into Impact</span>
          </h1>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-6 flex flex-col gap-6 md:mt-11">
          <div className="bg-gradient-to-br from-[#E0F2FE]/70 to-[#BAE6FD]/50 border border-sky-300/40 text-slate-850 rounded-[28px] p-8 shadow-lg backdrop-blur-md leading-relaxed font-sans border-l-4 border-l-sky-500">
            <p className="text-lg sm:text-xl font-bold leading-relaxed text-slate-900">
              Axoweb is an AI-native systems company focused on building scalable digital infrastructure for modern founders and businesses.
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-655 text-slate-700 leading-relaxed font-bold font-sans pl-6 mt-2">
            We combine clean architecture, intelligent automations, and cutting-edge AI. From workflow automation to complex application systems, we replace manual operations with connected digital ecosystems to give you maximum leverage.
          </p>
        </div>

      </div>
    </section>
  );
}

/* Services Section */
function ServicesSection() {
  const services = [
    {
      id: "01",
      subtitle: "OUR SERVICES",
      title: "Web Applications",
      description: "We architect and engineer high-performance, scalable digital systems. From lightning-fast frontend interfaces to complex backend architectures, our custom development process ensures your startup or business operates with flawless functionality.",
      tags: ["STARTUP PLATFORMS", "ADMIN PANELS", "FRONTEND SYSTEMS", "BACKEND SYSTEMS"],
      graphic: (
        <svg viewBox="0 0 500 400" className="w-full h-full max-w-[380px] sm:max-w-[420px] select-none glow-neon-blue">
          <polygon points="100,280 250,210 400,280 250,350" fill="url(#pedestalTop)" stroke="#1e293b" strokeWidth="1" className="pedestal-grad" />
          <polygon points="100,280 250,350 250,370 100,300" fill="url(#pedestalLeft)" />
          <polygon points="250,350 400,280 400,300 250,370" fill="url(#pedestalRight)" />

          <g transform="translate(150, 110) scale(1.05)">
            <polygon points="40,90 160,90 160,110 40,110" fill="#090d16" opacity="0.6" />
            <polygon points="10,115 100,80 190,115 100,150" fill="#050814" stroke="#38bdf8" strokeWidth="2.5" />
            <polygon points="10,115 100,150 100,156 1,121" fill="#0284c7" />
            <polygon points="100,150 190,115 190,121 100,156" fill="#0369a1" />

            <polygon points="40,25 160,25 160,90 40,90" fill="#0c4a6e" fillOpacity="0.15" stroke="#38bdf8" strokeWidth="2.5" />
            <path d="M 50,45 L 80,45" stroke="#38bdf8" strokeWidth="2" />
            <path d="M 50,55 L 150,55" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="3,3" />
            <path d="M 50,65 L 120,65" stroke="#0ea5e9" strokeWidth="1.5" />
            <path d="M 50,75 L 140,75" stroke="#38bdf8" strokeWidth="2" />

            <circle cx="140" cy="40" r="8" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="140" cy="40" r="3" fill="#38bdf8" />

            <polygon points="35,115 100,92 165,115 100,138" fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeOpacity="0.8" />
            <line x1="55" y1="113" x2="120" y2="136" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.5" />
            <line x1="80" y1="104" x2="145" y2="127" stroke="#0ea5e9" strokeWidth="1" strokeOpacity="0.5" />

            <polygon points="85,138 100,133 115,138 100,143" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
          </g>
        </svg>
      )
    },
    {
      id: "02",
      subtitle: "OUR SERVICES",
      title: "Automation Solutions",
      description: "Reclaim your time and drastically scale your operations by eliminating redundant tasks. We integrate intelligent automation workflows and seamless data pipelines that connect your tools, turning manual bottlenecks into frictionless systems.",
      tags: ["WORKFLOW AUTOMATION", "CRM INTEGRATIONS", "DATA PIPELINES", "NO-CODE/LOW-CODE SOLUTIONS"],
      graphic: (
        <svg viewBox="0 0 500 400" className="w-full h-full max-w-[380px] sm:max-w-[420px] select-none glow-neon-blue">
          <polygon points="100,280 250,210 400,280 250,350" fill="url(#pedestalTop)" stroke="#1e293b" strokeWidth="1" className="pedestal-grad" />
          <polygon points="100,280 250,350 250,370 100,300" fill="url(#pedestalLeft)" />
          <polygon points="250,350 400,280 400,300 250,370" fill="url(#pedestalRight)" />

          <g transform="translate(140, 60) scale(1.15)">
            <g transform="translate(60, 100)" className="animate-spin-slow">
              <circle cx="0" cy="0" r="45" fill="none" stroke="#38bdf8" strokeWidth="3" />
              <circle cx="0" cy="0" r="20" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
              {[...Array(8)].map((_, i) => (
                <rect key={i} x="-8" y="-58" width="16" height="16" rx="3" fill="#38bdf8" transform={`rotate(${i * 45})`} />
              ))}
              {[...Array(4)].map((_, i) => (
                <line key={i} x1="0" y1="-45" x2="0" y2="-20" stroke="#38bdf8" strokeWidth="2.5" transform={`rotate(${i * 90})`} />
              ))}
            </g>

            <g transform="translate(132, 50)" className="animate-spin-reverse-slow">
              <circle cx="0" cy="0" r="32" fill="none" stroke="#0ea5e9" strokeWidth="3" />
              <circle cx="0" cy="0" r="14" fill="none" stroke="#0ea5e9" strokeWidth="2" />
              {[...Array(8)].map((_, i) => (
                <rect key={i} x="-6" y="-42" width="12" height="12" rx="2" fill="#0ea5e9" transform={`rotate(${i * 45 + 22.5})`} />
              ))}
              {[...Array(4)].map((_, i) => (
                <line key={i} x1="0" y1="-32" x2="0" y2="-14" stroke="#0ea5e9" strokeWidth="2" transform={`rotate(${i * 90})`} />
              ))}
            </g>

            <g transform="translate(136, 138)" className="animate-spin-reverse-slow">
              <circle cx="0" cy="0" r="22" fill="none" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="0" cy="0" r="8" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
              {[...Array(6)].map((_, i) => (
                <rect key={i} x="-4" y="-29" width="8" height="8" rx="1.5" fill="#38bdf8" transform={`rotate(${i * 60 + 15})`} />
              ))}
            </g>

            <path d="M 60,100 L 132,50 L 136,138 Z" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,6" strokeOpacity="0.4" />
          </g>
        </svg>
      )
    },
    {
      id: "03",
      subtitle: "OUR SERVICES",
      title: "AI Agents & Tools",
      description: "Step into the future of business with custom artificial intelligence integrations. We deploy advanced AI chatbots, predictive analytics tools, and autonomous agents designed to hyper-personalize customer interactions and accelerate your core decision-making.",
      tags: ["AI CHATBOTS", "CUSTOM AI AGENTS", "BUSINESS INTELLIGENCE TOOLS", "AI INTEGRATIONS"],
      graphic: (
        <svg viewBox="0 0 500 400" className="w-full h-full max-w-[380px] sm:max-w-[420px] select-none glow-neon-blue">
          <polygon points="100,280 250,210 400,280 250,350" fill="url(#pedestalTop)" stroke="#1e293b" strokeWidth="1" className="pedestal-grad" />
          <polygon points="100,280 250,350 250,370 100,300" fill="url(#pedestalLeft)" />
          <polygon points="250,350 400,280 400,300 250,370" fill="url(#pedestalRight)" />

          <g transform="translate(250, 150)" className="animate-float">
            <circle cx="0" cy="0" r="50" fill="url(#sphereCoreGrad)" stroke="#1e293b" strokeWidth="1" />
            <ellipse cx="0" cy="0" rx="80" ry="24" fill="none" stroke="#38bdf8" strokeWidth="2.5" className="animate-pulse-lattice" transform="rotate(30)" />
            <ellipse cx="0" cy="0" rx="80" ry="24" fill="none" stroke="#0ea5e9" strokeWidth="2" className="animate-pulse-lattice" transform="rotate(-30)" />
            <ellipse cx="0" cy="0" rx="80" ry="80" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" className="animate-rotate-slow" />
            
            <circle cx="-69" cy="-40" r="4.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="69" cy="40" r="4.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="-69" cy="40" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2" />
            <circle cx="69" cy="-40" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2" />
            
            <circle cx="0" cy="-80" r="5.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2.5" className="animate-pulse" />
            <circle cx="0" cy="80" r="5.5" fill="#ffffff" stroke="#38bdf8" strokeWidth="2.5" className="animate-pulse" />
          </g>
        </svg>
      )
    },
    {
      id: "04",
      subtitle: "OUR SERVICES",
      title: "Custom Digital Solutions",
      description: "Your most ambitious ideas require engineering that goes beyond off-the-shelf software. We collaborate with you to design, prototype, and build scalable, proprietary digital ecosystems—whether it's a disruptive SaaS platform or an intricate internal dashboard.",
      tags: ["SAAS PROTOTYPES", "INTERNAL TOOLS", "DASHBOARD SYSTEMS", "SCALABLE ARCHITECTURES"],
      graphic: (
        <svg viewBox="0 0 500 400" className="w-full h-full max-w-[380px] sm:max-w-[420px] select-none glow-neon-blue">
          <polygon points="100,280 250,210 400,280 250,350" fill="url(#pedestalTop)" stroke="#1e293b" strokeWidth="1" className="pedestal-grad" />
          <polygon points="100,280 250,350 250,370 100,300" fill="url(#pedestalLeft)" />
          <polygon points="250,350 400,280 400,300 250,370" fill="url(#pedestalRight)" />

          <g transform="translate(150, 70) scale(1.05)" className="animate-float">
            <g transform="translate(0, 50)">
              <polygon points="20,70 60,50 100,70 60,90" fill="#090d16" fillOpacity="0.4" stroke="#0ea5e9" strokeWidth="2.5" />
              <polygon points="20,70 60,90 60,110 20,90" fill="#0284c7" fillOpacity="0.6" stroke="#0ea5e9" strokeWidth="1.5" />
              <polygon points="60,90 100,70 100,90 60,110" fill="#0369a1" fillOpacity="0.6" stroke="#0ea5e9" strokeWidth="1.5" />
            </g>

            <g transform="translate(60, 10)">
              <polygon points="20,70 60,50 100,70 60,90" fill="#090d16" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="2.5" />
              <polygon points="20,70 60,90 60,110 20,90" fill="#0284c7" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.5" />
              <polygon points="60,90 100,70 100,90 60,110" fill="#0369a1" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.5" />
            </g>

            <g transform="translate(25, -25)">
              <polygon points="20,70 60,50 100,70 60,90" fill="#0c4a6e" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="3" />
              <polygon points="20,70 60,90 60,110 20,90" fill="#0284c7" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="2" />
              <polygon points="60,90 100,70 100,90 60,110" fill="#0369a1" fillOpacity="0.7" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="60" cy="70" r="4.5" fill="#ffffff" className="animate-pulse" />
            </g>

            <line x1="80" y1="120" x2="140" y2="80" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />
            <line x1="85" y1="45" x2="120" y2="80" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />
          </g>
        </svg>
      )
    }
  ];

  return (
    <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-28 md:gap-36">
      <svg className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <linearGradient id="pedestalTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id="pedestalLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#05070f" />
          </linearGradient>
          <linearGradient id="pedestalRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <radialGradient id="sphereCoreGrad" cx="30%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="60%" stopColor="#090d16" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>
      </svg>

      {services.map((svc, index) => {
        const isOdd = index % 2 !== 0;
        return (
          <div key={svc.id} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center w-full">
            
            {/* Left Content column - Housed inside translucent sky-blue gradient pod */}
            <div className={`lg:col-span-6 flex flex-col items-start gap-6 bg-gradient-to-br from-[#E0F2FE]/70 to-[#BAE6FD]/50 border border-sky-300/40 text-slate-800 rounded-[28px] p-8 shadow-lg backdrop-blur-md ${isOdd ? "lg:order-2" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black tracking-[0.25em] text-slate-500 uppercase font-sans">
                  {svc.subtitle}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-4xl sm:text-5xl font-light text-sky-600 font-serif italic">{svc.id}</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-sans uppercase">
                  {svc.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-655 text-slate-700 leading-relaxed font-light font-sans max-w-xl">
                {svc.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-4">
                {svc.tags.map((tag) => (
                  <span key={tag} className="text-[9px] sm:text-[9.5px] font-black tracking-wider text-white border border-slate-800 bg-slate-900/90 px-3 py-1.5 rounded-lg shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Graphic column */}
            <div className={`lg:col-span-6 flex items-center justify-center ${isOdd ? "lg:order-1" : ""}`}>
              <div className="w-full flex justify-center items-center relative bg-slate-400/60 border border-slate-500/35 rounded-[28px] p-6 backdrop-blur-md shadow-lg shadow-slate-300/20 min-h-[320px] sm:min-h-[380px]">
                {svc.graphic}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* Cases Page */
function CaseStudiesSection() {
  const cases = [
    {
      id: "01",
      title: "AeroFlow Systems",
      metric: "85% reduction",
      metricSub: "in manual operations",
      description: "We engineered an autonomous AI-driven process controller that automates CRM entry, order validation, and team sync workflows globally.",
      client: "Logistics & Supply Chain",
      year: "2026",
    },
    {
      id: "02",
      title: "Apex Analytics Dashboard",
      metric: "3.4x faster",
      metricSub: "data render loading speed",
      description: "Architected a custom digital platform utilizing high-performance Rust backends and interactive, real-time React displays for global founders.",
      client: "Fintech Venture",
      year: "2025",
    },
    {
      id: "03",
      title: "NeuralCore Intelligent Agent",
      metric: "99.8% precision",
      metricSub: "response rating scale",
      description: "Deployed custom AI chatbots capable of deep document synthesis and rapid, hyper-personalized customer decision support loops.",
      client: "Enterprise SaaS Dev",
      year: "2026",
    }
  ];

  return (
    <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto w-full relative z-10 min-h-[calc(100vh-140px)]">
      
      {/* Title */}
      <div className="flex flex-col items-start gap-4 mb-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-[1px] bg-slate-400" />
          <span className="text-[10px] font-black tracking-[0.25em] text-slate-500 uppercase font-sans">
            CASE STUDIES
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-light text-slate-900 tracking-tight font-serif uppercase">
          Engineered for <span className="italic font-normal text-sky-600">scale and impact.</span>
        </h1>
      </div>

      {/* Grid containing Translucent Sky-Blue Gradient pods */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
        {cases.map((cs) => (
          <div key={cs.id} className="bg-gradient-to-br from-[#E0F2FE]/70 to-[#BAE6FD]/50 border border-sky-300/40 text-slate-800 rounded-[28px] p-8 backdrop-blur-md hover:border-sky-500/50 hover:bg-[#E0F2FE]/70 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center border-b border-sky-200/40 pb-4">
                <span className="text-[10px] font-bold text-white border border-slate-800 bg-slate-900/90 px-2.5 py-0.5 rounded-md font-mono tracking-widest">{cs.client}</span>
                <span className="text-[10px] font-bold text-slate-500">{cs.year}</span>
              </div>
              <h3 className="text-xl font-bold uppercase text-slate-900 font-sans tracking-wide group-hover:text-sky-600 transition-colors">
                {cs.title}
              </h3>
              <div className="flex flex-col border-l-2 border-sky-500 pl-4 py-1">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 font-sans tracking-tight">{cs.metric}</span>
                <span className="text-xs text-slate-500 font-bold font-sans mt-0.5">{cs.metricSub}</span>
              </div>
              <p className="text-sm text-slate-655 text-slate-700 leading-relaxed font-light font-sans">
                {cs.description}
              </p>
            </div>
            <div className="mt-8 pt-4 flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-wider group-hover:text-slate-900 transition-colors cursor-pointer">
              Read case file <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Blog Page */
function BlogSection() {
  const posts = [
    {
      id: 1,
      category: "SYSTEM ARCHITECTURE",
      title: "The Core Principles of Clean Tech Architectures in 2026",
      summary: "Exploring how structured, decoupling dependency layouts and serverless systems allow modern startups to scale without incurring massive technological debt.",
      date: "May 20, 2026",
      readTime: "6 min read",
    },
    {
      id: 2,
      category: "AI AUTOMATIONS",
      title: "How Autonomous Workflows are Transforming Enterprise Logistics",
      summary: "An inside look at how we replaced hundreds of manual data migration steps with connected, self-healing digital pipelines running secure LLM validation.",
      date: "May 12, 2026",
      readTime: "8 min read",
    },
    {
      id: 3,
      category: "FRONTEND TECHNOLOGY",
      title: "The Art of Micro-Animations in High-Performance Landing Pages",
      summary: "Why subtle transitions and responsive, custom physics calculations keep modern users engaged longer, resulting in optimized marketing conversions.",
      date: "April 28, 2026",
      readTime: "5 min read",
    }
  ];

  return (
    <section className="px-6 md:px-12 py-16 max-w-7xl mx-auto w-full relative z-10 min-h-[calc(100vh-140px)]">
      
      {/* Title */}
      <div className="flex flex-col items-start gap-4 mb-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-[1px] bg-slate-400" />
          <span className="text-[10px] font-black tracking-[0.25em] text-slate-500 uppercase font-sans">
            KNOWLEDGE HUB
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-light text-slate-900 tracking-tight font-serif uppercase">
          Insights from the <span className="italic font-normal text-sky-600">edge of systems tech.</span>
        </h1>
      </div>

      {/* Grid containing Translucent Sky-Blue Gradient pods */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
        {posts.map((post) => (
          <div key={post.id} className="bg-gradient-to-br from-[#E0F2FE]/70 to-[#BAE6FD]/50 border border-sky-300/40 text-slate-800 rounded-[28px] p-8 backdrop-blur-md hover:border-sky-500/50 hover:bg-[#E0F2FE]/70 transition-all duration-300 flex flex-col justify-between group shadow-lg">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center border-b border-sky-200/40 pb-4">
                <span className="text-[9px] font-bold text-white border border-slate-800 bg-slate-900/90 px-2.5 py-0.5 rounded-md font-sans tracking-widest">{post.category}</span>
                <span className="text-[10px] font-bold text-slate-500">{post.readTime}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold uppercase text-slate-900 font-sans tracking-wide leading-snug group-hover:text-sky-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-slate-655 text-slate-700 leading-relaxed font-light font-sans">
                {post.summary}
              </p>
            </div>
            <div className="mt-8 pt-4 flex justify-between items-center text-xs">
              <span className="text-slate-500 font-bold">{post.date}</span>
              <span className="text-sky-655 font-bold uppercase tracking-wider group-hover:text-slate-900 cursor-pointer transition-colors flex items-center gap-1">
                Read post <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* Contact Us Section */
function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <section className="px-6 md:px-12 py-16 md:py-24 max-w-7xl mx-auto w-full relative z-10 min-h-[calc(100vh-140px)] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center w-full">
        
        {/* Left Side copy */}
        <div className="lg:col-span-5 flex flex-col items-start gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-[1px] bg-slate-400" />
            <span className="text-[11px] font-black tracking-[0.25em] text-slate-505 text-slate-500 uppercase font-sans">
              CONTACT
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-light text-slate-900 tracking-tight leading-[1.1] font-serif uppercase">
            Let's build <br />
            <span className="italic font-normal lowercase tracking-wide text-sky-600">the future together.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-655 text-slate-705 leading-relaxed font-bold font-sans max-w-md mt-2">
            Have an ambitious project in mind? We'd love to chat about how we can build high-performance software and custom automations for your business.
          </p>

          <div className="flex flex-col gap-4 mt-6 text-sm text-slate-705">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sky-600 shadow-sm">
                <Mail className="w-4 h-4" />
              </div>
              <span className="font-sans font-bold text-slate-750">hello@axoweb.tech</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-sky-600 shadow-sm">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="font-sans font-bold text-slate-750">San Francisco, CA</span>
            </div>
          </div>
        </div>

        {/* Right side form block housed in a beautiful Translucent Sky-Blue Gradient container */}
        <div className="lg:col-span-7 flex justify-center w-full">
          <div className="bg-gradient-to-br from-[#E0F2FE]/70 to-[#BAE6FD]/50 border border-sky-200/50 rounded-[28px] p-6 sm:p-10 backdrop-blur-lg shadow-xl w-full max-w-xl relative text-slate-800">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-5">
                <div className="w-14 h-14 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-650">
                  <Terminal className="w-6 h-6 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold uppercase text-slate-900 font-sans tracking-wide">MESSAGE SENT</h3>
                <p className="text-sm text-slate-600 max-w-xs leading-relaxed font-light">
                  Thank you! Your transmission was successfully delivered. Our engineers will get back to you shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full border border-slate-800 font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider font-sans">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-white/60 focus:bg-white border border-sky-200/60 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-all font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider font-sans">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="w-full bg-white/60 focus:bg-white border border-sky-200/60 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider font-sans">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="AI Automation, Web App, etc."
                    className="w-full bg-white/60 focus:bg-white border border-sky-200/60 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-all font-sans"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase text-slate-500 tracking-wider font-sans">Message</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your vision..."
                    className="w-full bg-white/60 focus:bg-white border border-sky-200/60 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-all font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-full font-bold text-xs tracking-wider uppercase transition-all duration-300 hover:scale-103 active:scale-97 shadow-md w-full disabled:opacity-50 mt-2"
                >
                  {status === "sending" ? "Transmitting..." : "Send Message"}
                  <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

/* Footer Section - Matches Dark Header styling exactly */
function Footer({ activePage, scrollToSection }) {
  return (
    <footer className="border-t border-slate-800 bg-[#090D16]/95 text-white py-16 px-6 md:px-12 relative z-30 transition-colors duration-700">
      
      {/* Subtle blue sunrise glow inside dark footer */}
      <div className="absolute right-10 bottom-0 w-[400px] h-[200px] rounded-full bg-sky-500/5 blur-[80px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10 pb-16">
        
        {/* Let's build the future CTA */}
        <div 
          onClick={() => scrollToSection("contact")} 
          className="group flex flex-col items-start gap-1 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <span className="font-black text-sm tracking-[0.22em] text-slate-200 group-hover:text-sky-400 uppercase transition-colors duration-300">
              LET'S BUILD THE FUTURE TOGETHER.
            </span>
            <div className="w-8 h-8 rounded-full border border-slate-700 text-slate-400 group-hover:bg-white group-hover:text-slate-950 group-hover:border-white transition-all duration-300">
              <ArrowRight className="w-4 h-4 stroke-[2]" />
            </div>
          </div>
          <span className="text-[11px] font-medium tracking-wide text-slate-400 hover:text-sky-450 transition-colors mt-1">
            axoweb-technologies-site.vercel.app
          </span>
        </div>

        <div className="font-black tracking-[0.3em] text-[11px] sm:text-xs text-slate-500 uppercase select-none leading-none">
          AUTOMATE. INNOVATE. ELEVATE.
        </div>
      </div>

      {/* Footer Bottom links */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center border-t border-slate-850 pt-8 gap-4">
        <span className="text-[11px] text-slate-450 font-medium">© 2026 AXOWEB TECHNOLOGIES. All rights reserved.</span>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          <a href="#" className="hover:text-white transition-colors">Meta</a>
          <button onClick={() => scrollToSection("about")} className="hover:text-white transition-colors uppercase font-bold text-[11px]">About</button>
          <a href="#" className="hover:text-white transition-colors">Blog</a>
          <button onClick={() => scrollToSection("services")} className="hover:text-white transition-colors uppercase font-bold text-[11px]">Solutions</button>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
