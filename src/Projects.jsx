import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronUp, Github, Monitor, Smartphone, X } from 'lucide-react';
import { archive, personal, projects } from './data/portfolio.js';

const screen = file => './project-screenshots/' + file;
const byHash = () => projects.find(p => p.slug === location.hash.slice(1));

function Scene({ project, lang }) {
  const src = './images/' + project.photo;
  return <img className="scene" loading="lazy" alt={project[lang].alt}
    width="1080" height="608" src={src + '.webp'}
    srcSet={src + '-sm.webp 520w, ' + src + '.webp 1080w'} sizes="(max-width: 720px) 90vw, 680px"/>;
}

function Mockup({ project, lang, t, detail = false }) {
  const { desktop, mobile } = project;
  if (!desktop && !mobile) return <Scene project={project} lang={lang}/>;
  const layout = desktop && mobile ? 'both' : desktop ? 'wide' : 'tall';
  return <div className={'mockup ' + layout} style={{'--color': project.color}}>
    <div className="devices">
      {['desktop', 'mobile'].filter(type => project[type]).map(type =>
        <div className={type} key={type}>
          <img src={screen(project[type])} loading={detail ? 'eager' : 'lazy'}
            alt={detail ? project.title + ' · ' + t.devices[type] : ''}/>
        </div>)}
    </div>
  </div>;
}

function ProjectDetails({ project, t, lang, close, next }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => { ref.current.scrollTop = 0; }, [project]);

  return <dialog ref={ref} aria-labelledby="project-heading"
    onCancel={e => { e.preventDefault(); close(); }}
    onClick={e => { if (e.target === ref.current) close(); }}>
    <div className="detail">
      <div className="detail-heading">
        <h2 id="project-heading">{project.title}</h2>
        <button onClick={close} aria-label={t.close} autoFocus><X size={22}/></button>
      </div>
      <Mockup project={project} t={t} lang={lang} detail/>
      <div className="detail-body">
        {(project.desktop || project.mobile) && <div className="screen-links">
          {['desktop', 'mobile'].filter(type => project[type]).map(type =>
            <a key={type} href={screen(project[type])} target="_blank" rel="noreferrer"
              aria-label={t.enlarge + ' · ' + t.devices[type]}>
              {type === 'mobile' ? <Smartphone size={16}/> : <Monitor size={16}/>}
              {t.devices[type]}<ArrowUpRight size={14}/>
            </a>)}
        </div>}
        <p>{project[lang].detail}</p>
        <div className="tags">{project.tech.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.photo && project.desktop && <details>
          <summary>{t.scene}</summary>
          <Scene project={project} lang={lang}/>
        </details>}
        <div className="detail-actions">
          {project.repo ? <a className="primary" href={personal.github + '/' + project.repo} target="_blank" rel="noreferrer">
            <Github size={17}/>{t.repo}
          </a> : <span>{t.private}</span>}
          <button className="text-button" onClick={next}>{t.next}<ArrowRight size={17}/></button>
        </div>
      </div>
    </div>
  </dialog>;
}

export default function Projects({ t, lang }) {
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(byHash);
  const trigger = useRef(null);
  const visible = expanded ? projects.filter(p => filter === 'all' || p.types.includes(filter)) : projects.slice(0, 3);

  useEffect(() => {
    if (!active) trigger.current?.focus({ preventScroll: true });
  }, [active]);

  useEffect(() => {
    function sync() { setActive(byHash()); }
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function open(project, replace = false) {
    if (replace) history.replaceState(history.state, '', '#' + project.slug);
    else {
      history.pushState({ openedProject: true }, '', '#' + project.slug);
    }
    setActive(project);
  }

  function close() {
    if (history.state?.openedProject) history.back();
    else {
      history.replaceState(null, '', '#projects');
      setActive(null);
      document.getElementById('projects').scrollIntoView({ behavior: 'instant' });
    }
  }

  function next() {
    const list = expanded && visible.includes(active) && visible.length > 1 ? visible : projects;
    open(list[(list.indexOf(active) + 1) % list.length], true);
  }

  return <section id="projects" className="block wrap">
    <div className="section-title">
      <h2>{expanded ? t.all : t.featured}<span>.</span></h2>
      <button className="text-button" aria-expanded={expanded} aria-controls="gallery"
        onClick={() => { setExpanded(!expanded); setFilter('all'); }}>
        {expanded ? t.less : t.more}{expanded ? <ChevronUp size={18}/> : <ArrowRight size={18}/>}
      </button>
    </div>
    <div id="gallery">
      {expanded && <div className="filters" role="group" aria-label={t.filter}>
        {Object.entries(t.filters).map(([id, label]) =>
          <button key={id} aria-pressed={id === filter} onClick={() => setFilter(id)}>{label}</button>)}
      </div>}
      <div className="project-grid">
        {visible.map(project =>
          <article key={project.slug}>
            <Mockup project={project} lang={lang} t={t}/>
            <h3><button aria-haspopup="dialog" onClick={event => {
              trigger.current = event.currentTarget;
              open(project);
            }}>
              {project.title}<ArrowUpRight size={21}/>
            </button></h3>
            <p>{project[lang].summary}</p>
          </article>)}
      </div>
      {expanded && filter === 'all' && <div className="archive">
        <h3>{t.other}</h3>
        {archive.map(([label, repo]) =>
          <a key={repo} href={personal.github + '/' + repo} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15}/></a>)}
      </div>}
    </div>
    {active && <ProjectDetails project={active} t={t} lang={lang} close={close} next={next}/>}
  </section>;
}
