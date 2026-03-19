import { useEffect, useRef, useState } from 'react';
import HeroCanvas from './components/HeroCanvas';
import ContactCanvas from './components/ContactCanvas';
import { useVisible } from './hooks/useVisible';

/* ── CURSOR ── */
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.left = e.clientX + 'px';
        dot.current.style.top  = e.clientY + 'px';
      }
    };
    window.addEventListener('mousemove', onMove);

    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.12);
      if (ring.current) {
        ring.current.style.left = ringPos.current.x + 'px';
        ring.current.style.top  = ringPos.current.y + 'px';
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div id="cursor" ref={dot} />
      <div id="cursor-ring" ref={ring} />
    </>
  );
}

/* ── NAV ── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav style={scrolled ? { background: 'rgba(10,9,8,0.92)', backdropFilter: 'blur(16px)' } : {}}>
      <a className="nav-logo" href="#" aria-label="Sapeksh Vishwakarma home">
        <img src="/logoSV.png" alt="SV logo" />
      </a>
      <ul className="nav-links">
        {['experience','skills','projects','contact'].map(s => (
          <li key={s}><a href={`#${s}`}>{s}</a></li>
        ))}
      </ul>
      <a className="nav-hire" href='https://drive.google.com/file/d/1zPEVjinYxAgkjP3clvTW_2RxDApGE833/view?usp=sharing' target='_blank' rel='noreferrer'>Download Cv</a>
    </nav>
  );
}

/* ── TYPED ── */
function Typed({ words }) {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[idx];
    const id = setTimeout(() => {
      if (!del) {
        if (txt.length < word.length) setTxt(word.slice(0, txt.length + 1));
        else setTimeout(() => setDel(true), 2000);
      } else {
        if (txt.length > 0) setTxt(txt.slice(0, -1));
        else { setDel(false); setIdx((idx + 1) % words.length); }
      }
    }, del ? 45 : 85);
    return () => clearTimeout(id);
  });
  return (
    <span style={{ color: 'var(--amber)' }}>
      {txt}<span style={{ animation: 'blink 1s step-end infinite', color: 'var(--amber)' }}>_</span>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </span>
  );
}

/* ── HERO ── */
function Hero() {
  return (
    <section id="hero">
      <div className="hero-left">
        <div className="hero-eyebrow"><span />Open to Opportunities</div>
        <h1 className="hero-name">
          SAPEKSH<span className="line2">VISHWAKARMA</span>
        </h1>
        <p className="hero-role">
          <Typed words={['Senior Software Engineer','Full Stack Architect','Cloud Systems Designer','Mobile App Developer']} />
          <br /><br />
          5+ years building <strong>production-grade systems</strong> — scalable backends, real-time platforms, and cross-platform mobile apps that serve many of users <strong></strong>.
        </p>
        <div className="hero-ctas">
          <a className="btn-amber" href="#projects">View Projects ↗</a>
          <a className="btn-ghost" href="mailto:vishwakarmasapeksh@gmail.com">Get in Touch</a>
        </div>
      
      </div>
      <HeroCanvas />
      <div className="scroll-ind">
        <div className="scroll-line" />
        Scroll
      </div>
    </section>
  );
}

/* ── MARQUEE ── */
const MARQUEE_ITEMS = ['Python','Node.js','React','Flutter','PostgreSQL','Redis','AWS','Docker','Microservices','System Design','FastAPI','MongoDB','WebSockets','CI/CD','Go'];
function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className={`marquee-item${i % 4 === 1 ? ' accent' : ''}`}>{item} ·</span>
        ))}
      </div>
    </div>
  );
}

/* ── EXPERIENCE ── */
const EXP = [
  {
    co: 'ADRS TECHNO PVt LTD', period: 'MAY 2024 – PRESENT', role: 'Senior Software Engineer', loc: 'Jabalpur, India',
    tags: ['Python','Django','Node.js','React','PostgreSQL','Redis','AWS','Docker'],
    items: [
      <>Engineered end-to-end full stack solutions with Python (Django), Node.js, React</>,
      <>Reduced system response time by <b className="gold">35%</b> through caching and query optimization</>,
      <>Managed <b className="gold">500K+ records</b> with efficient indexing and pagination strategies</>,
      <>Deployed on AWS with CI/CD pipelines and Dockerized containers</>,
      <>Led agile teams — sprint planning, client communication, delivery lifecycle</>,
    ],
  },
  {
    co: 'AHEX TECHNOLOGIES', period: 'OCT 2022 – MARCH 2024', role: 'Senior Full Stack Engineer', loc: 'Bangalore, India',
    tags: ['MERN','Flutter','Go','FastAPI','PostgreSQL','Microservices','JWT','OAuth'],
    items: [
      <>Designed microservices architecture for high-traffic enterprise e-commerce platform</>,
      <>Reduced API response time by <b className="coral">40%</b> using Go and FastAPI</>,
      <>Scaled to <b className="coral">50K+ concurrent active users</b> with horizontal scaling</>,
      <>Implemented JWT, OAuth, RBAC security architecture</>,
      <>Led full delivery cycle — team leadership, client management, sprint ownership</>,
    ],
  },
  {
    co: 'JAMTECH TECHNOLOGY', period: 'JAN 2021 – SEP 2022', role: 'Senior Mobile Developer', loc: 'Lucknow, India',
    tags: ['Flutter','Node.js','MongoDB','Firebase','AWS','Bloc','Provider'],
    items: [
      <>Built cross-platform on-demand service booking app (Flutter + Node.js backend)</>,
      <>Implemented real-time booking system with push notifications and GPS tracking</>,
      <>Used Bloc + Provider for state management with Clean Architecture patterns</>,
    ],
  },
];

function ExpCard({ e, delay }) {
  const [ref, vis] = useVisible(0.1);
  return (
    <div ref={ref} className={`exp-card${vis ? ' visible' : ''}`} style={{ transitionDelay: `${delay}s` }}>
      <div className="exp-left">
        <div>
          <div className="exp-co">{e.co}</div>
          <div className="exp-period">{e.period}</div>
        </div>
        <div className="exp-chips">
          {e.tags.map(t => <span key={t} className="chip">{t}</span>)}
        </div>
      </div>
      <div className="exp-right">
        <div className="exp-role">{e.role}</div>
        <div className="exp-loc">{e.loc}</div>
        <ul className="exp-list">
          {e.items.map((it, i) => <li key={i}>{it}</li>)}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  const [hRef, hVis] = useVisible(0.2);
  return (
    <section id="experience" className="section">
      <div ref={hRef} style={{ opacity: hVis ? 1 : 0, transform: hVis ? 'none' : 'translateY(24px)', transition: 'all 0.6s ease' }}>
        <div className="s-label">Career</div>
        <div className="s-title">Work<br/>Experience</div>
      </div>
      <div className="exp-grid">
        {EXP.map((e, i) => <ExpCard key={e.co} e={e} delay={i * 0.15} />)}
      </div>
    </section>
  );
}

/* ── SKILLS ── */
const SKILLS = [
  { n:'01', cat:'Languages', pills:['Python','JavaScript ES6+','Java','Dart','Go'], wide: false },
  { n:'02', cat:'Frontend & Mobile', pills:['React.js','Flutter','HTML5/CSS3','Tailwind','Bloc','Provider','Clean Arch'], wide: false },
  { n:'03', cat:'Backend Frameworks', pills:['Node.js','Express.js','Django','FastAPI','Spring Boot'], wide: false },
  { n:'04', cat:'Databases & Cache', pills:['PostgreSQL','MongoDB','Redis','Query Optimization','Aggregation'], wide: false },
  { n:'05', cat:'System Architecture', pills:['Microservices','Event-Driven Arch','Distributed Systems','Load Balancing','Horizontal Scaling','Message Queues','CQRS'], wide: true },
  { n:'06', cat:'Cloud & DevOps', pills:['AWS EC2','AWS S3','AWS RDS','Docker','CI/CD Pipelines','Nginx','Containerization'], wide: true },
];

function SkCard({ s, delay }) {
  const [ref, vis] = useVisible(0.1);
  return (
    <div ref={ref} className={`sk-card${s.wide ? ' wide' : ''}${vis ? ' visible' : ''}`} style={{ transitionDelay: `${delay}s` }}>
      <div className="sk-num">{s.n}</div>
      <div className="sk-cat">{s.cat}</div>
      <div className="sk-pills">
        {s.pills.map(p => <span key={p} className="pill">{p}</span>)}
      </div>
    </div>
  );
}

function Skills() {
  const [hRef, hVis] = useVisible(0.2);
  return (
    <section id="skills" className="section">
      <div ref={hRef} style={{ opacity: hVis ? 1 : 0, transform: hVis ? 'none' : 'translateY(24px)', transition: 'all 0.6s ease' }}>
        <div className="s-label">Expertise</div>
        <div className="s-title">Technical<br/>Skills</div>
      </div>
      <div className="skills-bento">
        {SKILLS.map((s, i) => <SkCard key={s.n} s={s} delay={i * 0.07} />)}
      </div>
    </section>
  );
}

/* ── PROJECTS ── */
const PROJECTS = [
  {
    tag:'CRM / SaaS', idx:'01',
    title:'Multi-Tenant CRM & Sales Automation',
    desc:'Production-grade CRM with pincode-based intelligent account assignment, scheduling engine, and role-based dashboards for Admin, Salesman, and Manager personas with real-time insights.',
    stack:['React.js','Node.js','PostgreSQL','Redis','AWS'],
  },
  {
    tag:'Real-Time', idx:'02',
    title:'Distributed Chat & Collaboration System',
    desc:'Scalable real-time chat supporting messages, reactions, and read receipts. WebSocket-based with horizontal scaling, event-driven message queues for reliability, and media handling.',
    stack:['Node.js','Socket.io','Redis','MongoDB','AWS'],
  },
  {
    tag:'Data Engineering', idx:'03',
    title:'High-Performance Data Processing Pipeline',
    desc:'Large-scale pipeline for structured and unstructured data. Automated PDF-to-JSON conversion with image extraction, async processing via Celery workers, and bulk upload APIs.',
    stack:['Python','FastAPI','PostgreSQL','Celery','Docker'],
  },
  {
    tag:'Mobile', idx:'04',
    title:'On-Demand Service Booking App',
    desc:'Cross-platform Flutter app with real-time booking, GPS tracking, push notifications, and seamless UX. Built with Node.js backend and Firebase integration. Published on Play Store.',
    stack:['Flutter','Node.js','MongoDB','Firebase','AWS'],
  },
];

function ProjCard({ p, delay }) {
  const [ref, vis] = useVisible(0.1);
  return (
    <div ref={ref} className={`proj-card${vis ? ' visible' : ''}`} style={{ transitionDelay: `${delay}s` }}>
      <div className="proj-idx">{p.idx}</div>
      <div className="proj-tag">{p.tag}</div>
      <div className="proj-title">{p.title}</div>
      <p className="proj-desc">{p.desc}</p>
      <div className="proj-stack">
        {p.stack.map(t => <span key={t} className="chip">{t}</span>)}
      </div>
    </div>
  );
}

function Projects() {
  const [hRef, hVis] = useVisible(0.2);
  return (
    <section id="projects" className="section">
      <div ref={hRef} style={{ opacity: hVis ? 1 : 0, transform: hVis ? 'none' : 'translateY(24px)', transition: 'all 0.6s ease' }}>
        <div className="s-label">Work</div>
        <div className="s-title">Featured<br/>Projects</div>
      </div>
      <div className="proj-grid">
        {PROJECTS.map((p, i) => <ProjCard key={p.idx} p={p} delay={i * 0.12} />)}
      </div>
    </section>
  );
}

/* ── CONTACT ── */
function Contact() {
  const [r1, v1] = useVisible(0.2);
  const [r2, v2] = useVisible(0.2);
  const [r3, v3] = useVisible(0.2);
  return (
    <section id="contact">
      <ContactCanvas />
      <div className="contact-inner">
        <div ref={r1} className={`contact-big${v1 ? ' visible' : ''}`}>
          LET'S BUILD<br/><span className="grad">SOMETHING</span><br/>REAL
        </div>
        <p ref={r2} className={`contact-sub${v2 ? ' visible' : ''}`}>
          Open to senior engineering roles, consulting, and ambitious greenfield projects. Based in Jabalpur, India — available worldwide.
        </p>
        <div ref={r3} className={`contact-links${v3 ? ' visible' : ''}`}>
          <a className="cl" href="mailto:vishwakarmasapeksh@gmail.com">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            vishwakarmasapeksh@gmail.com
          </a>
          <a className="cl" href="tel:+919285543488">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
            +91 92855 43488
          </a>
         
        </div>
      </div>
    </section>
  );
}

/* ── ROOT ── */
export default function App() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer>
        <span className="ft">© {new Date().getFullYear()} Sapeksh Vishwakarma</span>
        <span className="ft">Jabalpur, India · Available Worldwide</span>
        <span className="ft">Built with Vite + React</span>
      </footer>
    </>
  );
}
