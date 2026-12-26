import React, { useEffect, useRef, useState } from 'react';
import { Github, Image, X, FileText } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile, projects } from '../data';

function Metrics({items = []}) {
  if (!items.length) return null;
  return <div className="project-metrics" aria-label="Selected project metrics">
    {items.map(item => <div className="project-metric" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
  </div>;
}

function ProjectCard({ project, featured, onOpen }) {
  const reduceMotion = useReducedMotion();
  return <motion.article className={'project-card panel'+(featured?' featured':'')} whileHover={reduceMotion?{}:{y:-3}} transition={{duration:0.16}}>
    <button type="button" className="dashboard-button" onClick={() => onOpen(project)} aria-label={'View '+project.title+' case study'}>
      <img src={project.screenshot} alt={project.title+' — original dashboard screenshot'} loading={featured?'eager':'lazy'}/>
      <span className="preview-control"><Image size={15}/> Preview</span>
    </button>
    <div className="project-content">
      <div className="project-category">{project.category}</div>
      <h3>{project.title}</h3>
      <p>{project.overview}</p>
      <Metrics items={project.metrics}/>
      <div className="tag-list">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
      <div className="project-actions">
        <button className="button secondary" onClick={() => onOpen(project)}><FileText size={16}/> Case study</button>
        <a className="button github-button" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a>
      </div>
    </div>
  </motion.article>;
}

function ProjectDialog({ project, onClose, dialogRef }) {
  useEffect(() => {
    if (project && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [project, dialogRef]);
  const close = () => dialogRef.current?.close();
  return <dialog className="project-dialog" ref={dialogRef} aria-labelledby="project-dialog-title" onClose={onClose} onClick={e=>{if(e.target===dialogRef.current)close()}}>
    {project && <div className="dialog-content">
      <button className="icon-button close-dialog" onClick={close} aria-label="Close case study"><X size={22}/></button>
      <div className="eyebrow">{project.category}</div>
      <h2 id="project-dialog-title">{project.title}</h2>
      <p className="muted">{project.overview}</p>
      <div className="full-dashboard"><img src={project.screenshot} alt={project.title+' original dashboard screenshot'}/></div>
      <Metrics items={project.metrics}/>
      <div className="case-study-details">
        <section><h3>Business question</h3><p>{project.problem}</p><h3>Methodology</h3><ul>{project.work.map(item=><li key={item}>{item}</li>)}</ul></section>
        <section><h3>Key findings</h3><ul>{project.insights.map(item=><li key={item}>{item}</li>)}</ul><h3>Tools & technologies</h3><div className="tag-list">{project.technologies.map(t=><span key={t}>{t}</span>)}</div></section>
      </div>
      <div className="dialog-footer"><a href={project.github} className="button primary" target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub repository</a>{project.screenshotSource&&<a href={project.screenshotSource} className="button secondary" target="_blank" rel="noopener noreferrer"><Image size={17}/> Original screenshot</a>}{project.live&&<a href={project.live} className="button secondary" target="_blank" rel="noopener noreferrer">Live dashboard</a>}</div>
    </div>}
  </dialog>;
}

const filters = ['All projects','Power BI','SQL','Python','Excel'];
function matches(project, filter) {
  return filter === 'All projects' || project.technologies.includes(filter)
    || (filter === 'SQL' && project.technologies.includes('PostgreSQL'))
    || (filter === 'Excel' && project.technologies.includes('Microsoft Excel'));
}
export default function Projects() {
  const [filter,setFilter] = useState('All projects');
  const [current,setCurrent] = useState(null);
  const dialogRef = useRef(null);
  const visible = projects.filter(p=>matches(p,filter));
  return <section id="projects" className="section projects-section">
    <div className="container">
      <header className="section-header">
        <div><div className="eyebrow">Project portfolio</div><h2>Analytics case studies</h2><p>Business questions, analytical methods, real dashboards and project findings.</p></div>
        <a className="button secondary" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub profile</a>
      </header>
      <div className="filter-row" aria-label="Filter projects">
        {filters.map(f=><button type="button" key={f} className={filter===f?'selected':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
        <span className="project-count" aria-live="polite">{visible.length} {visible.length===1?'project':'projects'}</span>
      </div>
      <div className="project-grid">
        {visible.map((p,i)=><ProjectCard key={p.id} project={p} featured={filter==='All projects'&&i===0} onOpen={setCurrent}/>)}
      </div>
    </div>
    <ProjectDialog project={current} dialogRef={dialogRef} onClose={()=>setCurrent(null)}/>
  </section>;
}
