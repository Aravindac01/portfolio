import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Github, ExternalLink, Linkedin, Mail, Sun, Moon, Menu, X } from "lucide-react";
import "./index.css";

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94],
      staggerChildren: 0.2
    } 
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -100 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 100 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const staggerContainer = {
  show: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const Card = ({ children, className = "", isDark = true }) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -5 }}
    transition={{ type: "spring", stiffness: 300, damping: 30 }}
    className={`rounded-2xl border transition-all duration-500 relative overflow-hidden group ${
      isDark 
        ? "border-cyan-500/20 bg-slate-900/40 backdrop-blur-xl shadow-2xl shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:border-cyan-400/30" 
        : "border-slate-200 bg-white/80 backdrop-blur-xl shadow-xl shadow-slate-200/50 hover:shadow-slate-300/30"
    } ${className}`}
  >
    <div className={`absolute inset-0 transition-opacity duration-500 ${
      isDark 
        ? "bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 group-hover:from-cyan-500/10 group-hover:to-purple-500/10" 
        : "bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5"
    }`} />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

const Tag = ({ label, isDark = true }) => (
  <motion.span 
    whileHover={{ scale: 1.1 }}
    transition={{ type: "spring", stiffness: 400, damping: 25 }}
    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
      isDark 
        ? "bg-white/10 border border-white/10 text-slate-100 hover:bg-cyan-500/20 hover:border-cyan-400/30" 
        : "bg-slate-100 border border-slate-200 text-slate-700 hover:bg-blue-500/20 hover:border-blue-400/30"
    }`}
  >
    {label}
  </motion.span>
);

const Navigation = ({ isDark, setIsDark }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#work" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  const smoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 transform-gpu z-50"
        style={{ scaleX }}
      />
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isDark 
            ? "bg-black/80 backdrop-blur-xl border-b border-cyan-500/20" 
            : "bg-white/80 backdrop-blur-xl border-b border-slate-200"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className={`font-bold text-xl ${
                isDark ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400" : "text-slate-800"
              }`}
            >
              AK
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => smoothScroll(e, item.href)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`font-medium transition-colors duration-300 ${
                    isDark 
                      ? "text-slate-300 hover:text-cyan-400" 
                      : "text-slate-600 hover:text-blue-600"
                  }`}
                >
                  {item.name}
                </motion.a>
              ))}
              
              <motion.button
                onClick={() => setIsDark(!isDark)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-all duration-300 ${
                  isDark 
                    ? "bg-slate-800 hover:bg-slate-700 text-cyan-400" 
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <motion.button
                onClick={() => setIsDark(!isDark)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full ${
                  isDark ? "bg-slate-800 text-cyan-400" : "bg-slate-100 text-slate-600"
                }`}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={isDark ? "text-cyan-400" : "text-slate-600"}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={false}
            animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="py-4 space-y-4">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    smoothScroll(e, item.href);
                    setIsOpen(false);
                  }}
                  whileHover={{ x: 10 }}
                  className={`block font-medium ${
                    isDark ? "text-slate-300 hover:text-cyan-400" : "text-slate-600 hover:text-blue-600"
                  }`}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
};

const SkillBrick = ({ skill, isDark = true }) => (
  <motion.div 
    className={`group flex items-center gap-3 p-3 rounded-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 relative overflow-hidden ${
      isDark 
        ? "bg-slate-800/50 border border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/25" 
        : "bg-white/60 border border-slate-200 hover:bg-blue-500/10 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/25"
    }`}
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 400, damping: 25 }}
  >
    <div className={`absolute inset-0 transition-opacity duration-500 ${
      isDark 
        ? "bg-gradient-to-r from-cyan-500/0 via-cyan-500/5 to-cyan-500/0 group-hover:via-cyan-500/10" 
        : "bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 group-hover:via-blue-500/10"
    }`} />
    <motion.span 
      className="text-xl relative z-10 transition-transform duration-300 group-hover:scale-110"
      whileHover={{ rotate: [0, -10, 10, 0] }}
      transition={{ duration: 0.3 }}
    >
      {skill.icon}
    </motion.span>
    <span className={`font-medium text-sm relative z-10 transition-colors duration-300 ${
      isDark 
        ? "text-cyan-100 group-hover:text-white" 
        : "text-slate-700 group-hover:text-blue-700"
    }`}>
      {skill.name}
    </span>
  </motion.div>
);

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);
  const skills = [
    {
      title: "Cloud & DevOps",
      items: [
        { name: "AWS (EC2, S3)", icon: "☁️" },
        { name: "Docker", icon: "🐳" },
        { name: "Git", icon: "📦" },
        { name: "Jenkins", icon: "🔧" },
        { name: "CI/CD", icon: "🚀" }
      ],
      accent: "from-cyan-500/20 to-blue-500/20",
      glow: "shadow-cyan-500/20",
    },
    {
      title: "Full Stack",
      items: [
        { name: "Java", icon: "☕" },
        { name: "Spring Boot", icon: "🍃" },
        { name: "REST APIs", icon: "🌐" },
        { name: "Microservices", icon: "🔗" },
        { name: "Node.js", icon: "🟢" },
        { name: "React", icon: "⚛️" },
        { name: "Angular", icon: "🅰️" },
        { name: "HTML5/CSS3", icon: "🎨" }
      ],
      accent: "from-purple-500/20 to-pink-500/20",
      glow: "shadow-purple-500/20",
    },
    {
      title: "Data & Tools",
      items: [
        { name: "MySQL", icon: "🗄️" },
        { name: "SQL", icon: "📊" },
        { name: "Python", icon: "🐍" },
        { name: "Postman", icon: "📮" },
        { name: "Jira", icon: "📋" },
        { name: "VS Code", icon: "💻" }
      ],
      accent: "from-green-500/20 to-cyan-500/20",
      glow: "shadow-green-500/20",
    },
  ];

  const roles = [
    {
      role: "Custom Software Engineering Associate",
      company: "Accenture Pvt Ltd (Allied Irish Banks)",
      period: "Oct 2022 — Jul 2023",
      bullets: [
        "Developed end-to-end banking features and integrated secure REST APIs for payments and authentication.",
        "Optimized SQL queries and stored procedures to improve backend performance for high-volume financial data.",
        "Automated CI/CD workflows using Git and Jenkins within an Agile environment.",
      ],
    },
    {
      role: "Graduate Student",
      company: "University of North Texas",
      period: "Aug 2023 — May 2025",
      bullets: [
        "Pursuing MS in Computer Science with focus on software engineering and data analytics.",
        "Developed full-stack applications using modern web technologies and cloud platforms.",
        "Conducted research in agricultural price prediction and big data analytics.",
      ],
    },
  ];

  const projects = [
    {
      title: "Agricultural Price Prediction",
      stack: ["Python", "Time-Series", "ML", "Analytics"],
      desc: "Built a price-forecasting system using time-series modeling for 25+ commodities. Enables farmers to make data-driven decisions.",
      links: { github: "https://github.com/Aravindac01", live: "#" },
    },
    {
      title: "Species Extinction Analysis",
      stack: ["Big Data", "Python", "Visualization", "Analytics"],
      desc: "Created a Big Data analytical study with visual dashboards to interpret complex ecological trends and conservation insights.",
      links: { github: "https://github.com/Aravindac01", live: "#" },
    },
    {
      title: "Online Car Rental Platform",
      stack: ["Java", "Spring Boot", "React", "MySQL"],
      desc: "Designed a full-stack application supporting search, real-time booking, and user management with secure payment integration.",
      links: { github: "https://github.com/Aravindac01", live: "#" },
    },
  ];

  return (
    <div className={`min-h-screen font-['Inter',sans-serif] relative overflow-hidden transition-all duration-700 ${
      isDark 
        ? "bg-black text-slate-100" 
        : "bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-800"
    }`}>
      <Navigation isDark={isDark} setIsDark={setIsDark} />
      
      {/* Enhanced Background */}
      {isDark ? (
        <>
          <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,255,0.15),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(255,0,255,0.15),transparent_50%),radial-gradient(circle_at_40%_60%,rgba(0,255,127,0.1),transparent_40%)]" />
          <div className="fixed inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(0,255,255,0.03)_49%,rgba(0,255,255,0.03)_51%,transparent_52%),linear-gradient(-45deg,transparent_48%,rgba(255,0,255,0.03)_49%,rgba(255,0,255,0.03)_51%,transparent_52%)] bg-[length:100px_100px] animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="fixed inset-0 bg-gradient-to-br from-black via-slate-900/50 to-black" />
        </>
      ) : (
        <>
          <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.08),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.08),transparent_50%)]" />
          <div className="fixed inset-0 bg-[linear-gradient(45deg,transparent_49%,rgba(59,130,246,0.02)_50%,transparent_51%)] bg-[length:60px_60px]" />
        </>
      )}
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-24 space-y-32">
        {/* Hero */}
        <motion.section
          id="home"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="text-center space-y-8 relative min-h-screen flex flex-col justify-center"
        >
          <motion.div 
            variants={scaleIn}
            className={`absolute -top-10 left-1/2 transform -translate-x-1/2 w-40 h-40 rounded-full blur-3xl ${
              isDark ? "bg-cyan-500/10" : "bg-blue-500/20"
            }`} 
          />
          
          <motion.p 
            variants={slideInLeft}
            className={`text-sm uppercase tracking-[0.4em] font-semibold relative z-10 ${
              isDark ? "text-cyan-400" : "text-blue-600"
            }`}
          >
            ◯ Aravind Kumar Anumagalla Chinna ◯
          </motion.p>
          
          <motion.h1 
            variants={sectionFade}
            className={`text-5xl sm:text-7xl font-bold leading-tight relative z-10 ${
              isDark 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400" 
                : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-800 to-purple-600"
            }`}
          >
            Engineering Scalable Systems
          </motion.h1>
          
          <motion.h2 
            variants={slideInRight}
            className={`text-2xl sm:text-3xl font-light relative z-10 ${
              isDark ? "text-cyan-100" : "text-slate-700"
            }`}
          >
            Crafting Fast, Elegant Experiences
          </motion.h2>
          
          <motion.p 
            variants={sectionFade}
            className={`text-lg max-w-3xl mx-auto relative z-10 leading-relaxed ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Software Engineer specialized in building resilient backend platforms and full-stack applications with a focus on performance and real-world impact.
          </motion.p>

          <motion.div 
            variants={staggerContainer}
            className="flex flex-col sm:flex-row gap-4 justify-center relative z-10"
          >
            <motion.a
              variants={scaleIn}
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`group inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold shadow-2xl transition-all duration-300 relative overflow-hidden ${
                isDark 
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-black shadow-cyan-500/50 hover:shadow-cyan-500/70" 
                  : "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-blue-500/30 hover:shadow-blue-500/50"
              }`}
            >
              <span className="relative z-10">◉ VIEW WORK</span>
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isDark 
                  ? "bg-gradient-to-r from-cyan-400 to-blue-400" 
                  : "bg-gradient-to-r from-blue-700 to-purple-700"
              }`} />
            </motion.a>
            <motion.a
              variants={scaleIn}
              href="https://example.com/resume.pdf"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`group inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 font-bold transition-all duration-300 backdrop-blur-sm ${
                isDark 
                  ? "border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-300 hover:text-cyan-300" 
                  : "border-blue-500/50 text-blue-600 hover:bg-blue-500/10 hover:border-blue-600 hover:text-blue-700"
              }`}
            >
              ◎ RESUME
            </motion.a>
          </motion.div>
        </motion.section>

        {/* Skills */}
        <motion.section
          id="skills"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="space-y-12"
        >
          <motion.div 
            variants={slideInLeft}
            className="flex items-center justify-center gap-4"
          >
            <div className={`h-px w-20 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-cyan-400" : "via-blue-500"
            }`} />
            <h2 className={`text-3xl font-bold tracking-wider ${
              isDark 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400" 
                : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
            }`}>
              ◯ TECH STACK ◯
            </h2>
            <div className={`h-px w-20 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-cyan-400" : "via-blue-500"
            }`} />
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                variants={scaleIn}
                custom={index}
              >
                <Card
                  isDark={isDark}
                  className={`p-6 bg-gradient-to-br ${skill.accent} ${skill.glow} transition-all duration-500`}
                >
                  <div className="flex items-center justify-between mb-5">
                    <h3 className={`text-xl font-bold ${
                      isDark 
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-white" 
                        : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-slate-800"
                    }`}>
                      {skill.title}
                    </h3>
                    <motion.div 
                      className="relative"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <div className={`h-3 w-3 rounded-full animate-pulse ${
                        isDark ? "bg-cyan-400" : "bg-blue-500"
                      }`} />
                      <motion.div 
                        className={`absolute inset-0 h-3 w-3 rounded-full ${
                          isDark ? "bg-cyan-400" : "bg-blue-500"
                        }`}
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                  </div>
                  <motion.div 
                    variants={staggerContainer}
                    className="grid grid-cols-2 gap-3"
                  >
                    {skill.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.name}
                        variants={scaleIn}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      >
                        <SkillBrick skill={item} isDark={isDark} />
                      </motion.div>
                    ))}
                  </motion.div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Work History */}
        <motion.section
          id="work"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="space-y-12"
        >
          <motion.div 
            variants={slideInLeft}
            className="flex items-center justify-center gap-4"
          >
            <div className={`h-px w-20 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-purple-400" : "via-purple-500"
            }`} />
            <h2 className={`text-3xl font-bold tracking-wider ${
              isDark 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400" 
                : "text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600"
            }`}>
              ◯ EXPERIENCE ◯
            </h2>
            <div className={`h-px w-20 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-purple-400" : "via-purple-500"
            }`} />
          </motion.div>
          
          <div className={`relative border-l-2 pl-8 space-y-12 ${
            isDark ? "border-cyan-500/30" : "border-blue-500/30"
          }`}>
            <motion.div 
              className={`absolute -left-1 top-0 h-full w-0.5 animate-pulse ${
                isDark ? "bg-gradient-to-b from-cyan-400 via-purple-400 to-cyan-400" : "bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500"
              }`}
              style={{ animationDuration: '3s' }}
            />
            {roles.map((job, idx) => (
              <motion.div 
                key={job.role} 
                className="relative"
                variants={slideInRight}
                custom={idx}
              >
                <motion.div 
                  className={`absolute -left-[13px] top-1 h-5 w-5 rounded-full ring-4 ${
                    isDark 
                      ? "bg-cyan-400 ring-cyan-400/20" 
                      : "bg-blue-500 ring-blue-500/20"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
                <Card isDark={isDark} className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <p className={`text-sm font-medium ${
                        isDark ? "text-cyan-400" : "text-blue-600"
                      }`}>{job.period}</p>
                      <h3 className={`text-xl font-bold ${
                        isDark ? "text-white" : "text-slate-800"
                      }`}>
                        {job.role}
                      </h3>
                      <p className={isDark ? "text-slate-300" : "text-slate-600"}>{job.company}</p>
                    </div>
                  </div>
                  <motion.ul 
                    variants={staggerContainer}
                    className="space-y-3"
                  >
                    {job.bullets.map((bullet, bulletIndex) => (
                      <motion.li 
                        key={bulletIndex}
                        variants={slideInLeft}
                        className="flex gap-3"
                      >
                        <span className={`mt-2 h-2 w-2 rounded-full flex-shrink-0 ${
                          isDark ? "bg-cyan-400" : "bg-blue-500"
                        }`} />
                        <span className={`text-sm leading-relaxed ${
                          isDark ? "text-slate-200" : "text-slate-700"
                        }`}>{bullet}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="space-y-12"
        >
          <motion.div 
            variants={slideInLeft}
            className="flex items-center justify-center gap-4"
          >
            <div className={`h-px w-20 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-green-400" : "via-green-500"
            }`} />
            <h2 className={`text-3xl font-bold tracking-wider ${
              isDark 
                ? "text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400" 
                : "text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600"
            }`}>
              ◯ PROJECTS ◯
            </h2>
            <div className={`h-px w-20 bg-gradient-to-r from-transparent to-transparent ${
              isDark ? "via-green-400" : "via-green-500"
            }`} />
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={scaleIn}
                custom={index}
              >
                <Card isDark={isDark} className="p-6 h-full">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold mb-3 ${
                        isDark ? "text-white" : "text-slate-800"
                      }`}>
                        {project.title}
                      </h3>
                      <motion.div 
                        variants={staggerContainer}
                        className="flex flex-wrap gap-2"
                      >
                        {project.stack.map((tech) => (
                          <motion.div key={tech} variants={scaleIn}>
                            <Tag label={tech} isDark={isDark} />
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                    <div className="flex gap-2">
                      <motion.a
                        href={project.links.github}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 rounded-lg transition-colors duration-300 ${
                          isDark 
                            ? "text-slate-200 hover:bg-cyan-500/20 hover:text-cyan-300" 
                            : "text-slate-600 hover:bg-blue-500/20 hover:text-blue-600"
                        }`}
                        aria-label="GitHub"
                      >
                        <Github size={18} />
                      </motion.a>
                      <motion.a
                        href={project.links.live}
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 rounded-lg transition-colors duration-300 ${
                          isDark 
                            ? "text-slate-200 hover:bg-cyan-500/20 hover:text-cyan-300" 
                            : "text-slate-600 hover:bg-blue-500/20 hover:text-blue-600"
                        }`}
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </motion.a>
                    </div>
                  </div>
                  <motion.p 
                    variants={slideInLeft}
                    className={`text-sm leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {project.desc}
                  </motion.p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Connect */}
        {/* Connect */}
        <motion.section
          id="contact"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className={`space-y-8 border-t pt-12 ${
            isDark ? "border-white/10" : "border-slate-200"
          }`}
        >
          <motion.div 
            variants={sectionFade}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
          >
            <motion.div variants={slideInLeft}>
              <p className={`text-sm mb-2 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}>Let&apos;s connect</p>
              <h3 className={`text-2xl font-bold ${
                isDark ? "text-white" : "text-slate-800"
              }`}>
                Open to full-time opportunities and collaborations.
              </h3>
            </motion.div>
            <motion.div 
              variants={slideInRight}
              className="flex gap-4"
            >
              {[
                { href: "https://linkedin.com/in/ac-aravind", icon: Linkedin, label: "LinkedIn" },
                { href: "https://github.com/Aravindac01", icon: Github, label: "GitHub" },
                { href: "mailto:acaravind9876@gmail.com", icon: Mail, label: "Email" }
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      isDark 
                        ? "border-white/10 hover:bg-cyan-500/20 hover:border-cyan-400/50 text-slate-200 hover:text-cyan-300" 
                        : "border-slate-200 hover:bg-blue-500/20 hover:border-blue-400/50 text-slate-600 hover:text-blue-600"
                    }`}
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </motion.div>
          </motion.div>
          
          <motion.div variants={scaleIn}>
            <Card isDark={isDark} className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-8">
                <motion.div 
                  variants={slideInLeft}
                  className="flex-1"
                >
                  <h4 className={`font-bold text-lg mb-2 ${
                    isDark ? "text-white" : "text-slate-800"
                  }`}>Education</h4>
                  <p className={`mb-1 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}>MS in Computer Science</p>
                  <p className={isDark ? "text-slate-400" : "text-slate-600"}>University of North Texas • Expected May 2025</p>
                </motion.div>
                <motion.div 
                  variants={slideInRight}
                  className="flex-1"
                >
                  <h4 className={`font-bold text-lg mb-2 ${
                    isDark ? "text-white" : "text-slate-800"
                  }`}>Contact</h4>
                  <p className={`mb-1 ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}>acaravind9876@gmail.com</p>
                  <p className={isDark ? "text-slate-400" : "text-slate-600"}>Available for full-time positions</p>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}