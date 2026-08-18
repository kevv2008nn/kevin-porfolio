import {useEffect,useState} from "react";
import {Github,Linkedin,Mail,Phone,ArrowUpRight,ChevronDown,Terminal,BrainCircuit,Eye,Wifi,Server,Download,X,ExternalLink} from "lucide-react";

const GITHUB="https://github.com/kevv2008nn";
const LINKEDIN="https://www.linkedin.com/in/s-francis-kevin-8ab6ba420/";
const EMAIL="kevvnn10@gmail.com";
const PHONE="+91 93618 68160";

const projects=[
 {title:"SmartLab OS",tag:"AI + BACKEND + IOT",icon:"brain",desc:"An intelligent laboratory management platform combining face recognition, component management, IoT integration and a FastAPI/PostgreSQL backend.",stack:["Python","FastAPI","PostgreSQL","InsightFace","ESP32"],repo:GITHUB+"/SmartLab_OS"},
 {title:"Face Recognition AI",tag:"COMPUTER VISION",icon:"eye",desc:"Computer-vision pipeline using face detection and embeddings for automated student identification and future attendance workflows.",stack:["Python","OpenCV","InsightFace","PostgreSQL"],repo:GITHUB},
 {title:"AI Assistant",tag:"GENAI + RAG",icon:"terminal",desc:"An intelligent assistant concept combining conversational AI, retrieval and automation for practical laboratory workflows.",stack:["Python","LLM","RAG","FastAPI"],repo:GITHUB}
];

const ongoing=[
 {title:"SmartLab OS 2.0",status:"IN DEVELOPMENT",progress:"80%",desc:"Expanding the intelligent laboratory platform with stronger AI, computer vision, IoT and backend workflows.",stack:["FastAPI","PostgreSQL","InsightFace","ESP32"]},
 {title:"AI Lab Assistant",status:"BUILDING",progress:"55%",desc:"A practical AI assistant concept for answering lab questions, finding resources and helping automate laboratory workflows.",stack:["Python","LLM","RAG","FastAPI"]},
 {title:"Computer Vision Attendance",status:"PROTOTYPING",progress:"45%",desc:"Extending face-recognition work toward reliable student identification and attendance automation.",stack:["OpenCV","InsightFace","Python","PostgreSQL"]},
 {title:"SmartLab AI Knowledge Base",status:"RESEARCH",progress:"35%",desc:"Exploring a retrieval-based knowledge system for laboratory components, documentation and project information.",stack:["RAG","Embeddings","Python","Vector Search"]}
];

function Icon({type}){if(type==="eye")return <Eye/>;if(type==="water")return <Wifi/>;if(type==="terminal")return <Terminal/>;return <BrainCircuit/>}

function App(){
 const [menu,setMenu]=useState(false); const [selected,setSelected]=useState(null); const [boot,setBoot]=useState(true);
 useEffect(()=>{const t=setTimeout(()=>setBoot(false),1700); return()=>clearTimeout(t)},[]);
 useEffect(()=>{const els=document.querySelectorAll(".reveal"); const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("show")}),{threshold:.12}); els.forEach(e=>o.observe(e)); return()=>o.disconnect()},[boot]);

 if(boot)return <div className="boot"><div className="boot-box"><div className="boot-title">KEVIN.AI SYSTEM</div><div className="boot-line">INITIALIZING CORE MODULES...</div><div className="progress"><i/></div><div className="boot-grid"><span>AI CORE <b>ONLINE</b></span><span>VISION <b>ONLINE</b></span><span>IOT BUS <b>ONLINE</b></span><span>BACKEND <b>READY</b></span></div><small>Welcome, visitor.</small></div></div>;

 return <>
 <nav className="nav"><div className="nav-inner">
   <a href="#home" className="brand">KEVIN<span>.AI</span></a>
   <div className={"links "+(menu?"open":"")}>{[["HOME","#home"],["ABOUT","#about"],["SKILLS","#skills"],["PROJECTS","#projects"],["EXPERIENCE","#experience"],["CONTACT","#contact"]].map(([n,h])=><a key={n} href={h} onClick={()=>setMenu(false)}>{n}</a>)}</div>
   <div className="nav-social"><a href={GITHUB} target="_blank" rel="noreferrer"><Github/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin/></a></div>
   <button className="hamb" onClick={()=>setMenu(!menu)}>{menu?<X/>:<ChevronDown/>}</button>
 </div></nav>

 <main id="home">
  <section className="hero">
   <div className="hero-copy reveal">
    <div className="status"><span/> SYSTEM ONLINE</div>
    <div className="eyebrow">AI / ML ENGINEER • COIMBATORE</div>
    <h1>Francis<br/><span>Kevin.</span></h1>
    <p className="lead">Building intelligent systems where <strong>AI × Computer Vision × IoT × Backend</strong> meet.</p>
    <div className="actions"><a className="btn main" href="#projects">EXPLORE PROJECTS <ArrowUpRight/></a></div>
    <div className="social-row"><a href={GITHUB} target="_blank" rel="noreferrer"><Github/> GitHub</a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div>
   </div>
   <div className="hero-console reveal">
    <div className="console"><div className="dots"><i/><i/><i/><span>kevin@ai-system:~</span></div><div className="console-body">
      <p><em>$</em> systemctl status kevin-ai</p><p className="ok">● Active: running</p>
      <p><em>$</em> cat profile.json</p>
      <pre>{`{
  "role": "AI/ML Engineer",
  "focus": ["ML","CV","GenAI","IoT"],
  "backend": ["FastAPI","PostgreSQL"],
  "hardware": ["ESP32","Raspberry Pi"]
}`}</pre><p className="cursor"><em>$</em> _</p>
    </div></div>
    <div className="orbit one">AI</div><div className="orbit two">IOT</div>
   </div>
  </section>

  <section id="about" className="section reveal">
   <div className="section-head"><span>01</span><h2>System Profile</h2></div>
   <div className="profile-grid"><div className="profile-card"><div className="mini-label">PROFILE.JSON</div><h3>Engineer mindset.<br/><span>Builder mentality.</span></h3><p>I enjoy turning real-world problems into working intelligent systems — from sensor hardware and APIs to computer vision and machine learning.</p><p>My work sits at the intersection of software, AI and connected devices.</p></div>
   <div className="terminal-card"><div className="mini-label">CURRENT FOCUS</div>{["Machine Learning","Computer Vision","Generative AI","IoT Systems","FastAPI / Backend","Linux / Automation"].map((x,i)=><div className="focus" key={x}><span>0{i+1}</span>{x}<b>ACTIVE</b></div>)}</div></div>
  </section>

  <section id="skills" className="section reveal">
   <div className="section-head"><span>02</span><h2>Core Systems</h2></div>
   <div className="systems">{[
    [BrainCircuit,"AI / ML","Machine Learning • Deep Learning • NLP • GenAI • RAG"],
    [Eye,"Computer Vision","OpenCV • InsightFace • Face Embeddings"],
    [Wifi,"IoT","ESP32 • Raspberry Pi • Arduino • Sensors"],
    [Server,"Backend","FastAPI • Flask • PostgreSQL • REST APIs"]
   ].map(([I,t,d])=><div className="system-card" key={t}><I/><div><h3>{t}</h3><p>{d}</p></div><span className="live">●</span></div>)}</div>
   <div className="tech-cloud">{["Python","C","Java","JavaScript","SQL","Git","GitHub","Linux","Docker","FastAPI","PostgreSQL","ESP32","Raspberry Pi"].map(x=><span key={x}>{x}</span>)}</div>
  </section>

  <section id="projects" className="section reveal">
   <div className="section-head"><span>03</span><h2>Featured Projects</h2><p>Real systems. Real engineering.</p></div>
   <div className="projects">{projects.map((p,i)=><article className="project" key={p.title} onClick={()=>setSelected(p)}>
    <div className="project-top"><span>0{i+1}</span><Icon type={p.icon}/><b>{p.tag}</b></div><div className="project-art"><Icon type={p.icon}/><div className="scan"/></div>
    <div className="project-info"><h3>{p.title}</h3><p>{p.desc}</p><div className="stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-bottom"><span>VIEW SYSTEM <ArrowUpRight/></span><a href={p.repo} onClick={e=>e.stopPropagation()} target="_blank" rel="noreferrer"><Github/> GitHub</a></div></div>
   </article>)}</div>
  </section>

  <section id="ongoing" className="section reveal">
   <div className="section-head"><span>04</span><h2>Ongoing Projects</h2><p>Building in public.</p></div>
   <div className="ongoing-grid">{ongoing.map((p,i)=><article className="ongoing-card" key={p.title}>
    <div className="ongoing-top"><span>0{i+1}</span><b>● {p.status}</b></div>
    <h3>{p.title}</h3><p>{p.desc}</p>
    <div className="progress-label"><span>PROJECT PROGRESS</span><strong>{p.progress}</strong></div>
    <div className="project-progress"><i style={{width:p.progress}}/></div>
    <div className="stack">{p.stack.map(x=><span key={x}>{x}</span>)}</div>
   </article>)}</div>

   <div className="resume-card">
    <div className="resume-icon"><Download/></div>
    <div><div className="mini-label">DOCUMENT.PDF</div><h3>Francis Kevin — Resume</h3><p>Skills • Projects • Experience • Education</p></div>
    <div className="resume-actions"><a className="btn ghost" href="/kevin-ai-portfolio/resume.pdf" target="_blank" rel="noreferrer">VIEW <ArrowUpRight/></a><a className="btn main" href="/kevin-ai-portfolio/resume.pdf" download="Francis-Kevin-Resume.pdf"><Download/> DOWNLOAD</a></div>
   </div>
  </section>

  <section id="experience" className="section reveal">
   <div className="section-head"><span>05</span><h2>Experience Log</h2></div>
   <div className="log"><div className="log-item"><span>2026</span><div><h3>AI / ML Engineering</h3><p>Building practical ML, computer-vision, backend and IoT systems.</p></div><b>ACTIVE</b></div><div className="log-item"><span>2025 →</span><div><h3>AI, ML & IoT Development</h3><p>Hands-on work with Python, ESP32, FastAPI, PostgreSQL, Linux and intelligent systems.</p></div><b>ACTIVE</b></div></div>
  </section>

  <section className="section reveal"><div className="section-head"><span>06</span><h2>Education</h2></div><div className="education"><div><small>B.TECH</small><h3>Artificial Intelligence & Machine Learning</h3><p>Sri Shakthi Institute of Engineering and Technology • Coimbatore</p></div><div className="edu-badge">AI<br/>& ML</div></div></section>

  <section id="contact" className="contact reveal"><div className="status"><span/> CONNECTION READY</div><h2>Let's build something <span>intelligent.</span></h2><p>Have an idea, project or opportunity? Open a connection.</p><div className="contact-grid"><a href={"mailto:"+EMAIL}><Mail/><div><small>EMAIL</small><strong>{EMAIL}</strong></div></a><a href={"tel:"+PHONE.replaceAll(" ","")}><Phone/><div><small>PHONE</small><strong>{PHONE}</strong></div></a><a href={GITHUB} target="_blank" rel="noreferrer"><Github/><div><small>GITHUB</small><strong>kevv2008nn</strong></div></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin/><div><small>LINKEDIN</small><strong>Francis Kevin</strong></div></a></div><a className="btn main" href={"mailto:"+EMAIL}>SEND CONNECTION <ArrowUpRight/></a></section>
 </main>
 <footer><span>KEVIN.AI</span><p>Designed & built by Francis Kevin.</p><div><a href={GITHUB}>GitHub</a><a href={LINKEDIN}>LinkedIn</a></div></footer>

 {selected&&<div className="modal-bg" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><div className="mini-label">{selected.tag}</div><h2>{selected.title}</h2><p>{selected.desc}</p><h4>TECH STACK</h4><div className="stack">{selected.stack.map(s=><span key={s}>{s}</span>)}</div><div className="modal-arch"><span>INPUT</span><b>→</b><span>PROCESSING</span><b>→</b><span>OUTPUT</span></div><a className="btn main" href={selected.repo} target="_blank" rel="noreferrer"><Github/> OPEN GITHUB <ExternalLink/></a></div></div>}
 </>;
}
export default App;
