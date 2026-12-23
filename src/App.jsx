import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { Mockup, Scene, screen } from './Projects.jsx';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Braces,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  SiCss,
  SiExpo,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiOpenjdk,
  SiPython,
  SiPrisma,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';
import { getPortfolioData, techOrbit } from './data/portfolio.js';

const ease = [0.22, 1, 0.36, 1];
const defaultPortfolio = getPortfolioData('pt');

const languageOptions = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
];

const copy = {
  pt: {
    metaTitle: 'Jonatha Figueiredo | Desenvolvedor Full-Stack',
    metaDescription: 'Portfólio profissional de Jonatha Figueiredo, Desenvolvedor Full-Stack.',
    nav: [
      { label: 'Início', id: 'home' },
      { label: 'Projetos', id: 'projects' },
      { label: 'Tecnologias', id: 'stack' },
      { label: 'Perfil', id: 'about' },
      { label: 'Contato', id: 'contact' },
    ],
    mobileNav: {
      home: 'Início',
      projects: 'Projetos',
      stack: 'Stack',
      contact: 'Contato',
    },
    header: {
      backHome: 'Voltar ao início',
      contact: 'Contato',
      languageLabel: 'Alterar idioma',
    },
    hero: {
      hire: 'Contato',
      projects: 'Ver projetos',
      explore: 'Explorar',
      stats: {
        technologies: 'Tecnologias',
        projects: 'Projetos',
        responsive: 'Responsivo',
        core: 'Apps nativos',
      },
      planetLabel: 'Planeta 3D com tecnologias orbitando pelo anel',
    },
    projects: {
      eyebrow: 'Portfólio',
      title: 'Projetos',
      text:
        'Aplicativos, ferramentas de automação e serviços que desenvolvi para resolver problemas do dia a dia.',
      open: 'Abrir estudo de caso de',
    },
    mockTerminal: ['POST /hooks/lead 201', 'fila notificar-contato', 'tarefa concluída em 84ms', 'deploy: pronto'],
    stack: {
      eyebrow: 'Tecnologias',
      title: 'Minha stack',
      proficiency: 'Autoavaliação por tecnologia',
    },
    about: { eyebrow: 'Perfil profissional', title: 'Sobre mim e minha formação' },
    contact: {
      eyebrow: 'Canal de contato',
      title: 'Vamos construir algo juntos.',
      text:
        'Tem uma ideia de produto, app, automação ou interface? Envie o contexto e eu responderei por e-mail.',
      subject: 'Nova mensagem pelo portfólio de Jonatha Figueiredo',
      name: 'Seu nome',
      namePlaceholder: 'Ex.: João Silva',
      email: 'Seu e-mail',
      emailPlaceholder: 'Ex.: nome@exemplo.com',
      message: 'Sua mensagem',
      messagePlaceholder: 'Conte-me sobre seu projeto...',
      submit: 'Enviar mensagem',
    },
    success: {
      title: 'Mensagem recebida!',
      text:
        'Obrigado pelo contato. Sua mensagem foi enviada para o e-mail do Jonatha, e ele responderá pelo endereço informado.',
      home: 'Voltar ao início',
      projects: 'Ver projetos',
    },
    caseStudy: {
      back: 'Voltar aos projetos',
      eyebrow: 'Estudo de caso',
      openRepo: 'Abrir repositório no GitHub',
      problem: 'Problema',
      goal: 'Objetivo',
      stack: 'Stack utilizada',
      overview: 'Sobre o projeto',
      features: 'Funcionalidades & Soluções',
      code: 'Destaque de lógica',
      next: 'Próximo projeto ·',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      contact: 'Contato',
    },
  },
  en: {
    metaTitle: 'Jonatha Figueiredo | Full-Stack Developer',
    metaDescription: 'Professional portfolio of Jonatha Figueiredo, Full-Stack Developer.',
    nav: [
      { label: 'Home', id: 'home' },
      { label: 'Projects', id: 'projects' },
      { label: 'Skills', id: 'stack' },
      { label: 'Profile', id: 'about' },
      { label: 'Contact', id: 'contact' },
    ],
    mobileNav: {
      home: 'Home',
      projects: 'Projects',
      stack: 'Stack',
      contact: 'Contact',
    },
    header: {
      backHome: 'Back to home',
      contact: 'Contact',
      languageLabel: 'Change language',
    },
    hero: {
      hire: 'Contact',
      projects: 'View projects',
      explore: 'Explore',
      stats: {
        technologies: 'Technologies',
        projects: 'Projects',
        responsive: 'Responsive',
        core: 'Native apps',
      },
      planetLabel: '3D planet with technologies orbiting through the ring',
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Projects',
      text:
        'Apps, automation tools and services I built to solve everyday problems.',
      open: 'Open case study for',
    },
    mockTerminal: ['POST /hooks/lead 201', 'queue notify-sales', 'job completed in 84ms', 'deploy status: ready'],
    stack: {
      eyebrow: 'Technologies',
      title: 'My stack',
      proficiency: 'My self-assessment by technology',
    },
    about: { eyebrow: 'Profile', title: 'About me and my education' },
    contact: {
      eyebrow: 'Contact channel',
      title: "Let's Build Something Together.",
      text:
        'Have a product, app, automation, or interface idea? Send the context and I will reply by email.',
      subject: 'New portfolio message for Jonatha Figueiredo',
      name: 'Your name',
      namePlaceholder: 'e.g. John Doe',
      email: 'Your email',
      emailPlaceholder: 'e.g. name@example.com',
      message: 'Your message',
      messagePlaceholder: 'Tell me about your project...',
      submit: 'Send message',
    },
    success: {
      title: 'Message Received!',
      text:
        "Thanks for reaching out. Your message was sent to Jonatha's email, and he will reply through the address you provided.",
      home: 'Back to Home',
      projects: 'View Projects',
    },
    caseStudy: {
      back: 'Back to projects',
      eyebrow: 'Project case study',
      openRepo: 'Open GitHub Repository',
      problem: 'Problem',
      goal: 'Goal',
      stack: 'Tech Stack Used',
      overview: 'About the project',
      features: 'Features & Solutions',
      code: 'Key Logic Highlight',
      next: 'Next project ·',
    },
    footer: {
      rights: 'All rights reserved.',
      contact: 'Contact',
    },
  },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const techIconMap = {
  CSS: SiCss,
  CSS3: SiCss,
  Expo: SiExpo,
  Figma: SiFigma,
  Git: SiGit,
  GitHub: SiGithub,
  HTML: SiHtml5,
  HTML5: SiHtml5,
  Java: SiOpenjdk,
  JavaScript: SiJavascript,
  MySQL: SiMysql,
  NativeWind: SiTailwindcss,
  'Next.js': SiNextdotjs,
  'Node.js': SiNodedotjs,
  'Node.js APIs': SiNodedotjs,
  Prisma: SiPrisma,
  'react-native-svg': SiReact,
  Express: Server,
  npm: SiNpm,
  Python: SiPython,
  React: SiReact,
  'React Native': SiReact,
  'REST APIs': ArrowUpRight,
  SQLite: SiSqlite,
  'Tailwind CSS': SiTailwindcss,
  TypeScript: SiTypescript,
  Vercel: SiVercel,
  'VS Code': Code2,
  Vite: SiVite,
};

function getInitialLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested) return requested.toLowerCase() === 'en' ? 'en' : 'pt';
  try {
    return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function scrollToSection(id, instant) {
  const section = document.getElementById(id || 'home');
  section?.focus({ preventScroll: true });
  section?.scrollIntoView({ behavior: instant ? 'instant' : 'auto', block: 'start' });
}

export default function App() {
  const [category, setCategory] = useState('all');
  const [language, setLanguage] = useState(getInitialLanguage);
  const [route, setRoute] = useState(() => location.hash.slice(1));
  const data = useMemo(() => getPortfolioData(language), [language]);
  const t = { ...copy[language], lang: language, profile: data.personal, devices: data.personal.devices };
  const activeProject = data.projects.find(p => p.slug === route);
  const view = activeProject ? 'case' : route === 'success' ? 'success' : 'home';
  useMouseSpotlight();

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title = t.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.metaDescription);
    try {
      localStorage.setItem('portfolio-language', language);
    } catch { /* Private browsing can disable storage. */ }
  }, [language, t.metaDescription, t.metaTitle]);

  function changeLanguage(value) {
    const url = new URL(location.href);
    url.searchParams.set('lang', value);
    history.replaceState(history.state, '', url);
    setLanguage(value);
  }

  function navigateTo(id) {
    if (location.hash === '#' + id) return scrollToSection(id, false);
    history.pushState(null, '', '#' + id);
    setRoute(id);
  }

  useEffect(() => {
    history.scrollRestoration = 'manual';
    function followHistory() {
      setRoute(location.hash.slice(1));
      setLanguage(getInitialLanguage());
    }
    function onKey(event) {
      if (event.key === 'Escape' && defaultPortfolio.projects.some(p => p.slug === location.hash.slice(1))) {
        navigateTo('projects');
      }
    }
    window.addEventListener('popstate', followHistory);
    window.addEventListener('hashchange', followHistory);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('popstate', followHistory);
      window.removeEventListener('hashchange', followHistory);
      window.removeEventListener('keydown', onKey);
      history.scrollRestoration = 'auto';
    };
  }, []);

  const goHome = () => navigateTo('home');
  const openCaseStudy = project => navigateTo(project.slug);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.58, ease }}>
      <div className="relative min-h-screen overflow-hidden bg-[#09080b] text-slate-50">
        <a className="skip-link" href="#content" onClick={event => {
          event.preventDefault();
          scrollToSection('content', true);
        }}>{data.personal.skip}</a>
        <AnimatedBackdrop />
        <Header
          language={language}
          onLanguageChange={changeLanguage}
          onNavigate={navigateTo}
          onHome={goHome}
          t={t}
        />

        <main id="content" tabIndex={-1} className="relative z-10">
          <AnimatePresence mode="wait">
            {view === 'success' ? (
              <SuccessPage key="success" onHome={goHome} onNavigate={navigateTo} t={t} />
            ) : view === 'case' ? (
              <CaseStudy
                key={activeProject.slug}
                project={activeProject}
                projects={data.projects}
                onHome={() => navigateTo('projects')}
                onOpenProject={openCaseStudy}
                t={t}
              />
            ) : (
              <HomePage
                key="home"
                route={route}
                category={category}
                setCategory={setCategory}
                data={data}
                onNavigate={navigateTo}
                onOpenProject={openCaseStudy}
                t={t}
              />
            )}
          </AnimatePresence>
        </main>

        {view === 'home' && <Footer onNavigate={navigateTo} personal={data.personal} t={t} />}
        <MobileDock onNavigate={navigateTo} t={t} />
      </div>
    </MotionConfig>
  );
}

function useMouseSpotlight() {
  useEffect(() => {
    const handlePointer = (event) => {
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);
}

function AnimatedBackdrop() {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,39,29,0.2),transparent_28%),linear-gradient(180deg,#0c0d14_0%,#09080b_48%,#05060a_100%)]" />
      <div className="cyber-grid absolute inset-0 opacity-50" />
      <div className="noise-layer absolute inset-0 opacity-[0.16]" />
      <div className="cursor-spotlight absolute inset-0" />
      <motion.div
        className="aurora aurora-one"
        animate={reduce ? undefined : { x: [0, 90, -30, 0], y: [0, 40, -20, 0], scale: [1, 1.16, 0.94, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="aurora aurora-two"
        animate={reduce ? undefined : { x: [0, -70, 50, 0], y: [0, -30, 35, 0], scale: [1, 0.9, 1.12, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      {!reduce && <FloatingParticles />}
    </div>
  );
}

function FloatingParticles() {
  return (
    <div className="absolute inset-0">
      {Array.from({ length: 34 }).map((_, index) => (
        <motion.span
          className="particle"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
            width: 2 + (index % 3),
            height: 2 + (index % 3),
          }}
          animate={{
            y: [0, -18 - (index % 5) * 5, 0],
            opacity: [0.1, 0.8, 0.1],
            scale: [0.8, 1.35, 0.8],
          }}
          transition={{
            duration: 4 + (index % 6),
            repeat: Infinity,
            delay: index * 0.15,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function Header({ language, onLanguageChange, onNavigate, onHome, t }) {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-3 shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-4">
        <button
          type="button"
          onClick={onHome}
          className="group flex items-center gap-2 whitespace-nowrap text-left"
          aria-label={t.header.backHome}
        >
          <img src="./odevfigueiredo.svg" width="162" height="26" className="brand" alt="odevfigueiredo" />
        </button>

        <nav className="hidden items-center gap-1 rounded-xl border border-white/10 bg-black/25 p-1 md:flex">
          {t.nav.map((link) => (
            <button
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle language={language} onChange={onLanguageChange} t={t} />
        </div>
      </div>
    </motion.header>
  );
}

function LanguageToggle({ language, onChange, t }) {
  return (
    <div
      className="flex items-center gap-1 rounded-xl border border-white/10 bg-black/25 p-1"
      aria-label={t.header.languageLabel}
      role="group"
    >
      {languageOptions.map((option) => (
        <button
          key={option.code}
          lang={option.code === 'pt' ? 'pt-BR' : 'en'}
          title={option.code === 'pt' ? 'Português do Brasil' : 'English'}
          type="button"
          onClick={() => onChange(option.code)}
          className={`rounded-lg px-2 py-1.5 text-[11px] font-black transition sm:px-2.5 ${
            language === option.code
              ? 'bg-[#c52526] text-white shadow-[0_0_18px_rgba(255,39,29,0.45)]'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
          aria-pressed={language === option.code}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function MobileDock({ onNavigate, t }) {
  const items = [
    { id: 'home', icon: Rocket, label: t.mobileNav.home },
    { id: 'projects', icon: BriefcaseBusiness, label: t.mobileNav.projects },
    { id: 'stack', icon: Cpu, label: t.mobileNav.stack },
    { id: 'about', icon: UserRound, label: t.nav[3].label },
    { id: 'contact', icon: Send, label: t.mobileNav.contact },
  ];

  return (
    <nav className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-2xl border border-white/10 bg-black/55 p-1.5 shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl md:hidden">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="flex size-11 items-center justify-center rounded-xl text-slate-300 transition hover:bg-white/10 hover:text-white"
            aria-label={item.label}
          >
            <Icon className="size-4" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}

function HomePage({ data, route, category, setCategory, onNavigate, onOpenProject, t }) {
  const firstVisit = useRef(true);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (route || !firstVisit.current) scrollToSection(route, firstVisit.current);
      firstVisit.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.42 }}
    >
      <Hero onNavigate={onNavigate} personal={data.personal} projects={data.projects} t={t} />
      <ProjectGallery
        onOpenProject={onOpenProject}
        category={category}
        setCategory={setCategory}
        projectCategories={data.projectCategories}
        projects={data.projects}
        t={t}
      />
      <TechStack
        personal={data.personal}
        techCategories={data.techCategories}
        techGroups={data.techGroups}
        t={t}
      />
      <AboutTimeline personal={data.personal} timeline={data.timeline} t={t} />
      <ContactSection personal={data.personal} t={t} />
    </motion.div>
  );
}

function Hero({ onNavigate, personal, projects, t }) {
  const reduce = useReducedMotion();
  return (
    <section
      id="home" tabIndex={-1}
      className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 pb-16 pt-28 sm:px-6 lg:pb-24"
    >
      <div className="hero-layout">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="intro relative z-10">
          <motion.div
            variants={sectionReveal}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-300/20 bg-red-400/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-red-100"
          >
            <span className="size-1.5 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.9)]" />
            {personal.place}
          </motion.div>

          <motion.h1
            variants={sectionReveal}
            className="hero-title font-black uppercase leading-[0.82] tracking-normal"
          >
            <span className="neon-title block">Jonatha </span>
            <span className="neon-title neon-title-deep block">Figueiredo</span>
          </motion.h1>

          <motion.p variants={sectionReveal} className="mt-5 max-w-2xl text-xl font-black text-red-200 sm:text-2xl">
            {personal.role}
          </motion.p>

          <motion.p variants={sectionReveal} className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            {personal.intro}
          </motion.p>

          <motion.div variants={sectionReveal} className="hero-actions flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="magnetic-button inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#d62325] via-[#c41a20] to-[#ab111a] px-5 py-3 text-sm font-black text-white shadow-[0_0_36px_rgba(255,39,29,0.48)]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {t.hero.hire}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.055] px-5 py-3 text-sm font-bold text-slate-100 backdrop-blur transition hover:border-red-300/45 hover:bg-red-300/10"
            >
              <BriefcaseBusiness className="size-4" aria-hidden="true" />
              {t.hero.projects}
            </button>
          </motion.div>

          <motion.div variants={sectionReveal} className="hero-stats grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['15+', t.hero.stats.technologies],
              [`${projects.length}`, t.hero.stats.projects],
              ['Web', t.hero.stats.responsive],
              ['Mobile', t.hero.stats.core],
            ].map(([value, label]) => (
              <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 backdrop-blur" key={label}>
                <p className="text-lg font-black text-white">{value}</p>
                <p className="mt-1 text-xs text-slate-300">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="planet-shell"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease }}
        >
          <PlanetHeroScene ariaLabel={t.hero.planetLabel} />
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => onNavigate('projects')}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-xs font-bold text-slate-300 backdrop-blur transition hover:text-white md:inline-flex"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowRight className="size-3 rotate-90" aria-hidden="true" />
        {t.hero.explore}
      </motion.button>
    </section>
  );
}

function PlanetHeroScene({ ariaLabel }) {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    let disposed = false;
    let unmount;
    import('./planet.js').then(({ mountPlanet }) => {
      if (disposed) return;
      unmount = mountPlanet(
        mount,
        [...mount.parentElement.querySelectorAll('.planet-orbit-node')],
        window.matchMedia('(prefers-reduced-motion: reduce)'),
      );
    }).catch(error => console.warn('WebGL', error));
    return () => {
      disposed = true;
      unmount?.();
    };
  }, []);

  return (
    <div className="planet-stage" role="img" data-renderer="fallback"
      aria-label={ariaLabel + ' · ' + techOrbit.map(item => item.label).join(', ')}>
      <div className="planet-canvas" ref={mountRef} />
      <div className="planet-fallback" aria-hidden="true"><span /></div>
      <div className="planet-icon-orbit" aria-hidden="true">
        {techOrbit.map((tech, index) => {
          const orbitAngle = (index / techOrbit.length) * 360;

          return (
            <span
              className="planet-orbit-node"
              key={tech.label}
              title={tech.label}
              style={{
                '--orbit-angle': `${orbitAngle}deg`,
                '--orbit-angle-end': `${orbitAngle + 360}deg`,
                '--orbit-counter-angle': `${-orbitAngle}deg`,
                '--orbit-counter-angle-end': `${-(orbitAngle + 360)}deg`,
              }}
            >
              <span className={`planet-orbit-icon ${getTechTone(tech.label)}`}>
                <TechGlyph label={tech.label} className="size-7" />
                {tech.label === 'React Native' && <Smartphone aria-hidden="true" className="native-mark" />}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function ProjectGallery({ onOpenProject, category, setCategory, projectCategories, projects, t }) {
  const visibleProjects = projects.filter(p => category === 'all' || p.types.includes(category));

  return (
    <section id="projects" tabIndex={-1} className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionTitle eyebrow={t.projects.eyebrow} title={t.projects.title} text={t.projects.text} />

        <div className="project-filter-bar">
          {Object.keys(projectCategories).map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`project-filter-button ${
                category === item
                  ? 'project-filter-button-active'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {projectCategories[item]}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} onOpenProject={onOpenProject} t={t} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project, onOpenProject, t }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.96 }}
      whileHover={{ y: -9 }}
      className="project-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-3 shadow-[0_20px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl"
    >
      <button
        type="button"
        className="absolute inset-0 z-20 cursor-pointer"
        onClick={() => onOpenProject(project)}
        aria-label={`${t.projects.open} ${project.title}`}
      />
      <ProjectPreview project={project} t={t} />
      <div className="relative z-10 p-2 pt-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-red-200">
              {project.category}
            </p>
            {project.badge && (
              <p className="rounded-full border border-red-300/25 bg-red-300/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-red-100">
                {project.badge}
              </p>
            )}
          </div>
          <ArrowUpRight className="size-4 text-slate-300 transition group-hover:text-white" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-black tracking-tight text-white">{project.title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-300">{project.short}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.slice(0, 3).map((tech) => (
            <span
              className="rounded-lg border border-white/10 bg-white/[0.055] px-2.5 py-1 text-[11px] font-semibold text-slate-200"
              key={tech}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectPreview({ project, t }) {
  const { preview: type, title } = project;
  if (project.desktop || project.mobile || project.photo) {
    return <Mockup project={project} t={t} />;
  }

  return (
    <div className={`project-preview project-preview-${type}`}>
      <div className="preview-glow" />
      {type === 'dashboard' && <DashboardMockup />}
      {type === 'mobile' && <MobileMockup />}
      {type === 'code' && <CodeMockup />}
      {type === 'finance' && <FinanceMockup />}
      {type === 'game' && <GameMockup />}
      {type === 'portfolio' && <PortfolioMockup />}
      {type === 'terminal' && <TerminalMockup lines={t.mockTerminal} />}
      <span className="sr-only">{title}</span>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="mock-window">
      <div className="mock-sidebar">
        {Array.from({ length: 5 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="mock-dashboard">
        <div className="mock-topline" />
        <div className="mock-chart">
          {Array.from({ length: 9 }).map((_, index) => (
            <span key={index} style={{ height: `${22 + ((index * 13) % 48)}%` }} />
          ))}
        </div>
        <div className="mock-donut">
          <BarChart3 className="size-7 text-red-100" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="phone-frame">
      <div className="phone-notch" />
      <div className="phone-pill" />
      <div className="phone-card hot" />
      <div className="phone-list">
        {Array.from({ length: 4 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  );
}

function CodeMockup() {
  return (
    <div className="code-window">
      <div className="window-dots">
        <span />
        <span />
        <span />
      </div>
      {[
        'const pipeline = createFlow({',
        '  source: "github/raw-data",',
        '  transform: normalizeRows,',
        '  output: warehouse.table',
        '});',
        'await pipeline.run();',
      ].map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}

function FinanceMockup() {
  return (
    <div className="finance-scene">
      <div className="network-lines" />
      <div className="phone-frame finance-phone">
        <div className="phone-notch" />
        <div className="finance-balance" />
        <div className="finance-chart">
          {Array.from({ length: 7 }).map((_, index) => (
            <span key={index} style={{ height: `${24 + index * 8}%` }} />
          ))}
        </div>
        <div className="finance-actions">
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function GameMockup() {
  return (
    <div className="game-scene">
      <div className="game-aura" />
      <div className="game-phone">
        <div className="phone-notch" />
        <div className="game-hero-orb">
          <Sparkles className="size-7 text-red-100" aria-hidden="true" />
        </div>
        <div className="game-stat-row">
          <span />
          <span />
          <span />
        </div>
        <div className="game-battle-row">
          <ShieldCheck className="size-5 text-red-100" aria-hidden="true" />
          <BadgeCheck className="size-5 text-red-100" aria-hidden="true" />
        </div>
      </div>
      <div className="game-runes">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function PortfolioMockup() {
  return (
    <div className="portfolio-browser">
      <div className="window-dots">
        <span />
        <span />
        <span />
      </div>
      <div className="portfolio-title" />
      <div className="portfolio-hero-line" />
      <div className="portfolio-grid">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function TerminalMockup({ lines }) {
  return (
    <div className="terminal-window">
      <div className="window-dots">
        <span />
        <span />
        <span />
      </div>
      {lines.map((line, index) => (
        <p key={line}>
          <span>$</span> {line}
          {index === 3 && <i />}
        </p>
      ))}
    </div>
  );
}

function TechStack({ personal, techCategories, techGroups, t }) {
  return (
    <section id="stack" tabIndex={-1} className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <motion.div
        className="stack-panel relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/35 p-5 shadow-[0_30px_110px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-120px' }}
        variants={stagger}
      >
        <motion.div variants={sectionReveal} className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-3xl border border-red-300/25 bg-red-500/10 shadow-[0_0_60px_rgba(255,39,29,0.35)]">
            <Braces className="size-9 text-red-100" aria-hidden="true" />
          </div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-red-300">{t.stack.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">{t.stack.title}</h2>
          <p className="mt-3 text-sm text-slate-300">
            {personal.name} | {personal.role}
          </p>
        </motion.div>

        <motion.div variants={sectionReveal} className="tech-matrix-grid mt-10">
          {techCategories.map((category) => (
            <article className="tech-matrix-card" key={category.title}>
              <h3>{category.title}</h3>
              <div>
                {category.items.map((item) => (
                  <span className={`tech-matrix-chip ${getTechTone(item)}`} key={item}>
                    <TechGlyph label={item} />
                    <strong>{item}</strong>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </motion.div>

        <motion.div variants={sectionReveal} className="mt-10 text-center">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-red-200">{t.stack.proficiency}</p>
        </motion.div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {techGroups.map((group, index) => (
            <motion.article
              variants={sectionReveal}
              className="skill-card relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055] p-5"
              key={group.title}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-black/30">
                    {index === 0 ? (
                      <Code2 className="size-5 text-red-100" aria-hidden="true" />
                    ) : index === 1 ? (
                      <Server className="size-5 text-red-100" aria-hidden="true" />
                    ) : (
                      <Smartphone className="size-5 text-red-100" aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3 className="font-black text-white">{group.title}</h3>
                    <p className="text-xs text-slate-300">{group.level}</p>
                  </div>
                </div>
                <BadgeCheck className="size-5 text-emerald-300" aria-hidden="true" />
              </div>

              <p className="mb-5 min-h-12 text-sm leading-6 text-slate-300">{group.summary}</p>

              <div className="space-y-4">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 font-bold text-slate-200">
                        <TechGlyph label={item.name} />
                        {item.name}
                      </span>
                      <span className="text-slate-300">{item.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-red-500 via-red-500 to-red-300"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function AboutTimeline({ personal, timeline, t }) {
  return (
    <section id="about" tabIndex={-1} className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionTitle eyebrow={t.about.eyebrow} title={t.about.title} text={personal.focus} centered />

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          className="about-card rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-120px' }}
        >
          <div className="avatar-frame mx-auto">
            <img className="avatar-face" loading="lazy" width="300" height="300" src="./images/retrato-sm.webp" alt={personal.portrait} />
          </div>
          <h3 className="mt-6 text-2xl font-black text-white">{personal.name}</h3>
          <p className="mt-1 font-bold text-red-200">{personal.role}</p>
          <p className="mt-4 text-sm leading-7 text-slate-300">{personal.bio}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a className="social-tile" href={personal.github} target="_blank" rel="noreferrer">
              <Github className="size-4" aria-hidden="true" />
              GitHub
            </a>
            <a className="social-tile" href={personal.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="size-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <div className="timeline-track relative">
          {timeline.map((item, index) => (
            <motion.article
              className={`timeline-item ${index % 2 === 1 ? 'timeline-item-alt' : ''}`}
              key={item.range}
              initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="timeline-dot" />
              <p className="text-sm font-black text-red-200">{item.range}</p>
              <h3 className="mt-1 text-xl font-black text-white">{item.title}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-red-200">{item.company}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection({ personal, t }) {
  const [copyStatus, setCopyStatus] = useState('');
  const messages = t.lang === 'pt'
    ? { copy: 'Copiar e-mail', copied: 'E-mail copiado', failed: 'Selecione o endereço para copiar.' }
    : { copy: 'Copy email', copied: 'Email copied', failed: 'Select the address to copy it.' };
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }
  const successUrl =
    typeof window === 'undefined'
      ? '#success'
      : `${window.location.origin}${window.location.pathname}?lang=${t.lang}#success`;

  return (
    <section id="contact" tabIndex={-1} className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <div className="contact-stage relative grid min-h-[560px] items-center gap-8 rounded-[2rem] border border-white/10 bg-black/25 p-5 backdrop-blur-xl md:grid-cols-[0.82fr_1.18fr] md:p-10">
        <div className="relative z-10">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-red-200">{t.contact.eyebrow}</p>
          <h2 className="mt-4 max-w-md text-4xl font-black tracking-tight text-white sm:text-5xl">{t.contact.title}</h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">{t.contact.text}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            <a className="contact-link" href={personal.github} target="_blank" rel="noreferrer">
              <Github className="size-4" aria-hidden="true" />
              GitHub
            </a>
            <a className="contact-link" href={personal.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="size-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a className="contact-link" href={`mailto:${personal.email}`}>
              <Mail className="size-4" aria-hidden="true" />
              <span>{personal.email}</span>
            </a>
            <button type="button" className="contact-link" onClick={copyEmail}>{messages.copy}</button>
          </div>
          <p role="status" className="mt-2 text-sm">{messages[copyStatus]}</p>
        </div>

        <motion.form
          action={`https://formsubmit.co/${personal.email}`}
          method="POST"
          className="contact-form relative z-10 rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-[0_28px_110px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-6"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-120px' }}
        >
          <input type="hidden" name="_subject" value={t.contact.subject} />
          <input type="hidden" name="_template" value="box" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value={successUrl} />
          <input className="hidden" type="text" name="_honey" tabIndex="-1" autoComplete="off" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span>{t.contact.name}</span>
              <input required name="name" placeholder={t.contact.namePlaceholder} autoComplete="name" />
            </label>
            <label>
              <span>{t.contact.email}</span>
              <input required name="email" type="email" placeholder={t.contact.emailPlaceholder} autoComplete="email" />
            </label>
          </div>
          <label className="mt-4 block">
            <span>{t.contact.message}</span>
            <textarea required name="message" placeholder={t.contact.messagePlaceholder} rows={7} />
          </label>
          <motion.button
            type="submit"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d62325] via-[#c41a20] to-[#ab111a] px-5 py-3 text-sm font-black text-white shadow-[0_0_38px_rgba(255,39,29,0.52)]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {t.contact.submit}
            <Send className="size-4" aria-hidden="true" />
          </motion.button>
          <p className="mt-3 text-center text-xs text-slate-300">
            {t.lang === 'en' ? 'Messages are sent via FormSubmit.' : 'Mensagens enviadas via FormSubmit.'}
          </p>
        </motion.form>
      </div>
    </section>
  );
}

function usePageStart() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('main h1')?.focus({ preventScroll: true });
  }, []);
}

function SuccessPage({ onHome, onNavigate, t }) {
  usePageStart();
  return (
    <motion.section
      className="relative flex min-h-screen items-center justify-center px-4 pb-20 pt-28"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="success-card relative w-full max-w-xl rounded-[2rem] border border-white/15 bg-white/[0.065] p-6 text-center shadow-[0_30px_130px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-10">
        <motion.div
          className="success-orb mx-auto flex size-32 items-center justify-center rounded-full"
          initial={{ scale: 0.5, rotate: -35 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 12 }}
        >
          <CheckCircle2 className="size-20 text-red-50" aria-hidden="true" />
        </motion.div>
        <motion.h1
          tabIndex={-1}
          className="mt-8 text-4xl font-black tracking-tight text-white sm:text-5xl"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14 }}
        >
          {t.success.title}
        </motion.h1>
        <motion.p
          className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-300"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {t.success.text}
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onHome} className="soft-button">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.success.home}
          </button>
          <button type="button" onClick={() => onNavigate('projects')} className="hot-button">
            <BriefcaseBusiness className="size-4" aria-hidden="true" />
            {t.success.projects}
          </button>
        </div>
      </div>
    </motion.section>
  );
}

function CaseStudy({ project, projects, onHome, onOpenProject, t }) {
  usePageStart();
  const nextProject = projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length];

  return (
    <motion.section
      className="relative mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6"
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <button type="button" onClick={onHome} className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-300 transition hover:text-white">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t.caseStudy.back}
      </button>

      <div className="case-layout grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          <div className="case-panel overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
            {project.desktop || project.mobile
              ? <Mockup project={project} t={t} detail />
              : <ProjectPreview project={project} t={t} />}
            <p className="mt-6 text-xs font-black uppercase tracking-[0.22em] text-red-300">{t.caseStudy.eyebrow}</p>
            <h1 tabIndex={-1} className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">{project.short}</p>
            {project.repo && (
              <a
                className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm font-black text-white transition hover:border-red-300/45 hover:bg-red-300/10"
                href={project.repo}
                target="_blank"
                rel="noreferrer"
              >
                {t.caseStudy.openRepo}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>

          {project.problem && <div className="grid gap-4 sm:grid-cols-2">
            <div className="case-mini">
              <p>{t.caseStudy.problem}</p>
              <span>{project.problem}</span>
            </div>
            <div className="case-mini">
              <p>{t.caseStudy.goal}</p>
              <span>{project.goal}</span>
            </div>
          </div>}

          {project.tech.length > 0 && <div className="case-panel rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
            <h2 className="text-xl font-black text-white">{t.caseStudy.stack}</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.tech.map((tech) => (
                <div className="tech-card" key={tech}>
                  <TechGlyph label={tech} />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>}
        </div>

        <div className="case-panel rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl sm:p-6">
          <h2 className="text-2xl font-black text-white">{project.features ? t.caseStudy.features : t.caseStudy.overview}</h2>
          {project.detail && <p className="mt-4 text-base leading-7 text-slate-200">{project.detail}</p>}
          {(project.desktop || project.mobile) && (
            <div className="screen-links">
              {['desktop', 'mobile'].filter(key => project[key]).map(key => (
                <a key={key} href={screen(project[key])} target="_blank" rel="noreferrer"
                  aria-label={t.profile.enlarge + ' · ' + t.devices[key]}>
                  {t.devices[key]} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
          {project.photo && project.desktop && (
            <figure className="mt-6">
              <Scene project={project} />
              <figcaption className="mt-2 text-xs text-slate-300">{t.profile.scene}</figcaption>
            </figure>
          )}
          <div className="mt-6 space-y-4">
            {project.features?.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="feature-row"
                initial={{ opacity: 0, x: 26 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                <span className="flex size-12 items-center justify-center rounded-xl border border-white/10 bg-red-500/10">
                  {index === 0 ? (
                    <ShieldCheck className="size-5 text-red-100" aria-hidden="true" />
                  ) : index === 1 ? (
                    <BarChart3 className="size-5 text-red-100" aria-hidden="true" />
                  ) : (
                    <Database className="size-5 text-red-100" aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h3 className="font-black text-white">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-300">{feature.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {project.code && <div className="mt-8">
            <h2 className="text-xl font-black text-white">{t.caseStudy.code}</h2>
            <pre tabIndex={0} role="region" aria-label={t.caseStudy.code}
              className="code-sample mt-4 overflow-x-auto rounded-2xl border border-white/10 bg-black/55 p-4 text-xs leading-6 text-slate-200">
              <code>{project.code}</code>
            </pre>
          </div>}

          <button
            type="button"
            onClick={() => onOpenProject(nextProject)}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-sm font-black text-white transition hover:border-red-300/45 hover:bg-red-500/10"
          >
            {t.caseStudy.next} {nextProject.title}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}

function SectionTitle({ eyebrow, title, text, centered = false }) {
  return (
    <motion.div
      className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
    >
      <p className="text-xs font-black uppercase tracking-[0.24em] text-red-300">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-300">{text}</p>
    </motion.div>
  );
}

function getTechTone(label) {
  const normalized = label.toLowerCase();

  if (normalized.includes('javascript') || normalized.includes('npm')) return 'tech-tone-yellow';
  if (normalized.includes('typescript') || normalized.includes('css') || normalized.includes('mysql') || normalized.includes('qml') || normalized.includes('next')) return 'tech-tone-blue';
  if (normalized.includes('python') || normalized.includes('react') || normalized.includes('tailwind') || normalized.includes('native') || normalized.includes('svg')) return 'tech-tone-cyan';
  if (normalized.includes('node') || normalized.includes('git') || normalized.includes('express') || normalized.includes('prisma')) return 'tech-tone-green';
  if (normalized.includes('java') || normalized.includes('html') || normalized.includes('figma') || normalized.includes('batch')) return 'tech-tone-red';
  if (normalized.includes('expo') || normalized.includes('vite') || normalized.includes('vercel') || normalized.includes('iap') || normalized.includes('ocr')) return 'tech-tone-violet';

  return 'tech-tone-white';
}

function TechGlyph({ label, className = 'size-4' }) {
  const normalized = label.toLowerCase();
  const Icon = techIconMap[label]
    ?? (normalized.includes('node')
      ? SiNodedotjs
      : normalized.includes('python')
        ? SiPython
        : normalized.includes('java') && !normalized.includes('javascript')
          ? SiOpenjdk
          : normalized.includes('react')
            ? SiReact
            : normalized.includes('mysql')
              ? Database
              : normalized.includes('rest')
                ? ArrowUpRight
                : Code2);

  return <Icon className={className} aria-hidden="true" />;
}

function Footer({ onNavigate, personal, t }) {
  return (
    <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-28 pt-8 text-sm text-slate-300 sm:px-6 md:pb-10">
      <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
        <p>
          © 2026 {personal.name}. {t.footer.rights}
        </p>
        <div className="flex items-center gap-3">
          <a className="footer-icon" href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin className="size-4" aria-hidden="true" />
          </a>
          <a className="footer-icon" href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github className="size-4" aria-hidden="true" />
          </a>
          <button type="button" className="footer-icon" onClick={() => onNavigate('contact')} aria-label={t.footer.contact}>
            <Mail className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
