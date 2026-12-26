import React, { useEffect, useRef, useState } from 'react';
import { BarChart3, Mail, Menu, X, Download, FileText, MapPin, GraduationCap, BriefcaseBusiness, Award, Database, Code2, Layers3, TrendingUp, Terminal, ArrowUp, CheckCircle2, LayoutDashboard, BookOpen } from 'lucide-react';
import { profile, skills, experience } from './data';
import { ContactDialog, ContactSection, SocialLinks } from './components/Contact';
import Projects from './components/Projects';

const nav = [['Projects','projects'],['Skills','skills'],['About','about'],['Experience','experience'],['Resume','resume']];
const skillIcons = { database:Database, code:Code2, chart:BarChart3, layers:Layers3, trend:TrendingUp, terminal:Terminal };

function navigate(event,id,callback) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({behavior:'instant',block:'start'});
  try { history.replaceState(null,'','#'+id); } catch {}
  callback?.();
}
function SectionLink({id,children,className='',onNavigate,...props}) {
  return <a {...props} href={'#'+id} className={className} onClick={e=>navigate(e,id,onNavigate)}>{children}</a>;
}
function Brand() {
  return <SectionLink id="home" className="brand"><span className="brand-mark"><BarChart3 size={20}/></span><span><strong>Amit Kushwaha</strong><small>Data Analytics Portfolio</small></span></SectionLink>;
}
export function ResumeButton({download=false,primary=false}) {
  return <a className={'button '+(primary?'primary':'secondary')} href={profile.resume}
    {...(download?{download:'Amit_Kushwaha_Resume.pdf'}:{target:'_blank',rel:'noopener noreferrer'})}>
    {download?<Download size={17}/>:<FileText size={17}/>} {download?'Download Resume':'View Resume'}
  </a>;
}
function Header({onContact}) {
  const [menu,setMenu] = useState(false);
  const [active,setActive] = useState('home');
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-24% 0px -49% 0px'});
    document.querySelectorAll('main section[id]').forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return <header className="topbar"><div className="nav-inner">
    <Brand/>
    <nav aria-label="Portfolio navigation" className={menu?'nav-links open':'nav-links'}>
      {[...nav,['Contact','contact']].map(([label,id])=><SectionLink id={id} key={id} className={active===id?'active':''} onNavigate={()=>setMenu(false)}>{label}</SectionLink>)}
    </nav>
    <button type="button" className="button nav-contact" onClick={()=>{setMenu(false);onContact()}}><Mail size={17}/> Let's Connect</button>
    <button type="button" className="icon-button mobile-menu" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </div></header>;
}

function Hero({onContact}) {
  return <section id="home" className="hero">
    <div className="container hero-layout">
      <div className="hero-copy">
        <div className="availability"><i/> Open to Data Analyst opportunities</div>
        <h1>Amit Kushwaha</h1>
        <p className="hero-role">Data Analyst <span>·</span> Business Intelligence</p>
        <h2>Transforming data into<br className="desktop-break"/> better business decisions.</h2>
        <p className="intro">Computer Science undergraduate with hands-on experience analyzing business datasets, validating data, building SQL queries and developing interactive Power BI and Excel dashboards.</p>
        <div className="hero-skills" aria-label="Core tools"><span>SQL</span><span>Power BI</span><span>Python</span><span>Advanced Excel</span></div>
        <div className="hero-actions"><ResumeButton download primary/><SectionLink id="projects" className="button secondary"><LayoutDashboard size={17}/> Analytics projects</SectionLink><button type="button" className="button text-button" onClick={onContact}><Mail size={17}/> Email Me</button></div>
        <div className="hero-meta"><SocialLinks compact/><div><MapPin size={16}/>{profile.location}</div></div>
      </div>
      <div className="portrait-column">
        <div className="portrait-frame">
          <img src={profile.photo} fetchPriority="high" alt="Amit Kushwaha, Data Analyst"/>
          <div className="portrait-caption"><div><strong>Amit Kushwaha</strong><span>B.Tech CSE · Expected 2027</span></div><GraduationCap size={24}/></div>
        </div>
        <div className="portrait-specialty"><Database size={17}/><span>Data preparation</span><span className="vertical-divider"/><BarChart3 size={17}/><span>Business reporting</span></div>
      </div>
    </div>
  </section>;
}

function Skills() {
  return <section id="skills" className="section section-tonal"><div className="container">
    <header className="section-header"><div><div className="eyebrow">Capabilities</div><h2>Technical skills</h2><p>End-to-end data analysis, from data preparation to business reporting.</p></div></header>
    <div className="skills-grid">{skills.map(group=>{const Icon=skillIcons[group.icon];return <article className="skill-card panel" key={group.title}>
      <div className="skill-title"><div className="section-icon"><Icon size={21}/></div><h3>{group.title}</h3></div>
      <div className="tag-list">{group.items.map(item=><span key={item}>{item}</span>)}</div>
    </article>})}</div>
  </div></section>;
}
function About() {
  const competencies=['Data cleaning and transformation','Exploratory and statistical analysis','SQL querying and relational analysis','KPI development and reporting','Interactive dashboard development','Business and financial data analysis'];
  return <section id="about" className="section"><div className="container">
    <header className="section-header"><div><div className="eyebrow">About me</div><h2>Analytical mindset, business focus.</h2></div></header>
    <div className="about-grid">
      <article className="panel about-profile"><h3>Professional summary</h3>
        <p>I am pursuing a B.Tech in Computer Science and Engineering and building practical expertise in data analytics. My portfolio demonstrates experience with data cleaning, exploratory analysis, relational databases, financial analytics and business intelligence.</p>
        <p>I am interested in turning business questions into measurable insights through reliable data preparation, SQL, Python and visual reporting.</p>
        <div className="competencies">{competencies.map(c=><div key={c}><CheckCircle2 size={17}/><span>{c}</span></div>)}</div>
      </article>
      <article className="panel education"><div className="section-icon"><GraduationCap size={24}/></div><h3>Education</h3><strong>B.Tech — Computer Science & Engineering</strong><p>Samrat Ashok Rajkiya Engineering College, Mirzapur</p><div className="education-stats"><div><span>CGPA</span><strong>7.32<small>/10</small></strong></div><div><span>Expected graduation</span><strong>2027</strong></div></div><div className="education-foot"><BookOpen size={16}/> Dr. A.P.J. Abdul Kalam Technical University</div></article>
    </div>
  </div></section>;
}
function Experience() {
  return <section id="experience" className="section section-tonal"><div className="container">
    <header className="section-header"><div><div className="eyebrow">Background</div><h2>Experience & achievements</h2></div></header>
    <div className="experience-grid">
      <div className="timeline">{experience.map(item=><article className="timeline-item" key={item.title}>
        <div className="timeline-icon"><BriefcaseBusiness size={19}/></div><div className="panel experience-card"><span className="project-category">{item.kind}</span><h3>{item.title}</h3><strong className="company">{item.company}</strong><ul>{item.items.map(detail=><li key={detail}>{detail}</li>)}</ul>{item.certificate&&<a className="button secondary" href={item.certificate} target="_blank" rel="noopener noreferrer"><FileText size={16}/> Certificate</a>}</div>
      </article>)}</div>
      <aside className="panel achievements"><div className="section-icon"><Award size={24}/></div><h3>Achievements</h3><div className="achievement"><strong>100+</strong><span>Data Structures & Algorithms problems solved on LeetCode</span></div><div className="achievement second"><Award size={22}/><span>Participated in a college-level internal hackathon</span></div></aside>
    </div>
  </div></section>;
}
function Resume() {
  return <section id="resume" className="section"><div className="container">
    <div className="resume-card panel">
      <div><div className="eyebrow">Resume</div><h2>My professional profile</h2><p>Download my latest resume for my education, analytics experience, technical skills and project details.</p>
        <div className="resume-meta"><div className="section-icon"><FileText size={23}/></div><div><strong>Amit Kushwaha</strong><span>PDF · {profile.resumeDate}</span></div></div>
        <div className="resume-actions"><ResumeButton download primary/><ResumeButton/></div>
      </div>
      <a className="resume-preview" href={profile.resume} target="_blank" rel="noopener noreferrer" aria-label="Open original resume PDF"><div><FileText size={15}/> Resume preview</div><img src={profile.resumePreview} alt="Preview of the original uploaded resume" loading="lazy"/></a>
    </div>
  </div></section>;
}
function Footer() {
  return <footer><div className="container footer-layout"><Brand/><p>© {new Date().getFullYear()} Amit Kushwaha</p><div className="footer-actions"><SocialLinks compact/><SectionLink id="home" className="icon-button" aria-label="Back to top"><ArrowUp size={19}/></SectionLink></div></div></footer>;
}
export default function App() {
  const contactRef=useRef(null);
  const openContact=()=>{if(contactRef.current&&!contactRef.current.open)contactRef.current.showModal()};
  return <>
    <SectionLink id="projects" className="skip-link">Skip to projects</SectionLink>
    <Header onContact={openContact}/>
    <main><Hero onContact={openContact}/><Projects/><Skills/><About/><Experience/><Resume/><ContactSection/></main>
    <Footer/><ContactDialog dialogRef={contactRef}/>
  </>;
}
