import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, ArrowUpRight, Check, Code2, Copy, Database, Github,
  Globe2, Linkedin, Mail, MapPin, Menu, Server, Smartphone, X,
} from 'lucide-react';
import { personal, technologies } from './data/portfolio.js';
import { copy } from './data/copy.js';
import Projects from './Projects.jsx';

function initialLanguage() {
  const query = new URLSearchParams(location.search).get('lang')?.toLowerCase();
  if (query === 'en') return 'en';
  if (query === 'pt' || query === 'pt-br') return 'pt';
  try {
    return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function Header({ lang, change, t }) {
  const [menu, setMenu] = useState(false);
  const [current, setCurrent] = useState('home');
  const toggle = useRef(null);
  const navigation = useRef(null);

  useEffect(() => {
    if (!menu) return;
    navigation.current.querySelector('a').focus({preventScroll: true});
    function dismiss(event) {
      if (!event.target.closest('header')) setMenu(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [menu]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section'));
    function sync() {
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const active = sections.findLast(section => section.getBoundingClientRect().top <= 110);
      setCurrent(bottom ? 'contact' : active?.id || 'home');
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  function close() { setMenu(false); }
  return <header onKeyDown={event => {
    if (menu && event.key === 'Escape') { close(); toggle.current.focus(); }
  }} onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close(); }}>
    <div className="wrap bar">
      <a className="brand" href="#home" aria-label={personal.name} onClick={close}>
        <img src="./odevfigueiredo.svg" alt="" width="359" height="57" />
      </a>
      <button className="menu-button" ref={toggle} onClick={() => setMenu(!menu)}
        aria-label={menu ? t.close : t.menu} aria-expanded={menu} aria-controls="nav">
        {menu ? <X /> : <Menu />}
      </button>
      <nav ref={navigation} id="nav" className={menu ? 'open' : ''}>
        {Object.entries(t.sections).map(([id, label]) =>
          <a key={id} href={'#' + id} onClick={close}
            aria-current={current === id ? 'location' : undefined}>{label}</a>)}
      </nav>
      <div className="tools">
        <div className="languages" role="group" aria-label={t.language}>
          <Globe2 size={16} aria-hidden />
          <button lang="pt-BR" aria-label="PT · Português do Brasil" aria-pressed={lang === 'pt'} onClick={() => change('pt')}>PT</button>
          <span aria-hidden>/</span>
          <button lang="en" aria-label="EN · English" aria-pressed={lang === 'en'} onClick={() => change('en')}>EN</button>
        </div>
        <a className="contact-link" href="#contact">{t.sections.contact}<ArrowUpRight size={16}/></a>
      </div>
    </div>
  </header>;
}

function Networks({ email = false }) {
  return <div className="networks">
    <a href={personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
    <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
    {email && <a href={'mailto:' + personal.email} aria-label="E-mail"><Mail/></a>}
  </div>;
}

function Hero({ t }) {
  return <section id="home" className="hero">
    <div className="wrap hero-layout">
      <div className="intro">
        <p className="eyebrow">{t.role}</p>
        <h1>Jonatha<br/>Figueiredo<span>.</span></h1>
        <p className="description">{t.intro}</p>
        <div className="actions">
          <a className="primary" href="#projects">{t.view}<ArrowDown size={18}/></a>
          <Networks email />
        </div>
      </div>
      <div className="portrait">
        <img src="./images/retrato.webp" srcSet="./images/retrato-sm.webp 520w, ./images/retrato.webp 1100w"
          sizes="(max-width: 720px) 72vw, (max-width: 1400px) 43vw, 568px"
          alt={t.portrait} width="1100" height="1100" fetchPriority="high"/>
        <p className="location"><MapPin size={15}/>{t.place}</p>
      </div>
    </div>
  </section>;
}

const skillIcons = [Code2, Smartphone, Database, Server];
function Profile({ t }) {
  return <>
    <section className="wrap block" id="stack">
      <h2>{t.sections.stack}<span>.</span></h2>
      <div className="skills">
        {technologies.map((items, i) => {
          const Icon = skillIcons[i];
          return <div key={items[0]}>
            <Icon aria-hidden size={25}/>
            <h3>{t.skills[i]}</h3>
            <p>{items.join(' · ')}</p>
          </div>;
        })}
      </div>
    </section>
    <section className="wrap block split" id="about">
      <div>
        <h2>{t.about}<span>.</span></h2>
        <p>{t.bio}</p><p>{t.focus}</p>
      </div>
      <div className="education">
        {t.education.map(([dates, title, school]) =>
          <div key={school}><span>{dates}</span><h3>{title}</h3><p>{school}</p></div>)}
      </div>
    </section>
  </>;
}

function Contact({ t }) {
  const [feedback, setFeedback] = useState('');
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 3000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setFeedback('copied');
    } catch { setFeedback('failed'); }
  }

  function compose(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = data.get('message').trim() + '\n\n' + data.get('name').trim() + '\n' + data.get('email');
    location.href = 'mailto:' + personal.email + '?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(body);
  }
  return <section id="contact" className="wrap block split">
    <div>
      <h2>{t.contact.slice(0,-1)}<span>{t.contact.slice(-1)}</span></h2>
      <p>{t.invite}</p>
      <div className="email">
        <a href={'mailto:' + personal.email}>{personal.email}</a>
        <button onClick={copyEmail} aria-label={t.copy}>{feedback === 'copied' ? <Check size={17}/> : <Copy size={17}/>}</button>
      </div>
      <div className="feedback" role="status">{t[feedback]}</div>
      <Networks/>
    </div>
    <form onSubmit={compose}>
      <label>{t.name}<input name="name" required maxLength="80" pattern=".*\S.*" autoComplete="name"/></label>
      <label>{t.email}<input type="email" name="email" autoComplete="email" maxLength="160" required/></label>
      <label>{t.message}<textarea rows="4" name="message" maxLength="800" required/></label>
      <small>{t.hint}</small>
      <button className="primary">{t.send}<ArrowUpRight size={18}/></button>
    </form>
  </section>;
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage);
  const t = copy[lang];
  function change(language) {
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(history.state, '', url);
    setLang(language);
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = personal.name + ' | ' + t.role;
    document.querySelector('meta[name="description"]').content = personal.name + ' · ' + t.intro;
    try { localStorage.setItem('portfolio-language', lang); } catch { /* URL still works. */ }
  }, [lang, t]);

  useEffect(() => {
    const hash = location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({behavior: 'instant'});
    const restore = () => setLang(initialLanguage());
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, []);

  return <>
    <a className="skip" href="#main">{t.skip}</a>
    <Header lang={lang} t={t} change={change}/>
    <main id="main">
      <Hero t={t}/>
      <Projects lang={lang} t={t}/>
      <Profile t={t}/>
      <Contact t={t}/>
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} {personal.name}</span>
      <a href="#home">{t.top} <ArrowUp size={15}/></a>
    </footer>
  </>;
}
