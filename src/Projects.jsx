export const screen = file => './project-screenshots/' + file;

export function Scene({ project }) {
  const src = './images/' + project.photo;
  return <img className="scene" loading="lazy" alt={project.photoAlt}
    width="1080" height="608" src={src + '.webp'}
    srcSet={src + '-sm.webp 520w, ' + src + '.webp 1080w'} sizes="(max-width: 720px) 90vw, 680px"/>;
}

export function Mockup({ project, t, detail = false }) {
  const { desktop, mobile } = project;
  if (!desktop && !mobile) return <Scene project={project}/>;
  const layout = desktop && mobile ? 'both' : desktop ? 'wide' : 'tall';
  return <div className={'mockup ' + layout} style={{'--color': project.color}}>
    <div className="devices">
      {['desktop', 'mobile'].filter(type => project[type]).map(type =>
        <div className={type} key={type}>
          <img src={screen(project[type])} loading={detail ? 'eager' : 'lazy'}
            alt={project.title + ' · ' + t.devices[type]}/>
        </div>)}
    </div>
  </div>;
}
