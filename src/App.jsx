import { useState, useEffect, useRef } from "react";

const NAV = ["About","Skills","Experience","Projects","Certifications","Contact"];

const person = {
  name: "Boppe Palli Shahabaj",
  title: "Computer Science Engineer",
  email: "shahabazshaba8@gmail.com",
  phone: "+91 8106329448",
  linkedin: "https://www.linkedin.com/in/boppe-palli-shahabaj-5b8817298/",
  github: "https://github.com/",
  summary: "Computer Science undergraduate skilled in Java, Python, React, REST APIs, and scalable application development. Strong problem-solving and analytical abilities with experience in web development, cybersecurity, and competitive programming.",
  stats: [
    { num:"9.77", label:"CGPA",            icon:"🎓", bg:"#EEF2FF", accent:"#4F46E5" },
    { num:"300+", label:"Problems Solved",  icon:"💡", bg:"#FFF7ED", accent:"#EA580C" },
    { num:"15+",  label:"Web Apps Built",   icon:"🚀", bg:"#F0FDF4", accent:"#16A34A" },
    { num:"1539", label:"CodeChef Rating",  icon:"⭐", bg:"#FDF4FF", accent:"#9333EA" },
  ],
  education: [
    { degree:"B.Tech in Computer Science Engineering", inst:"KL University",               dur:"2024 – Present", cgpa:"9.77", bg:"#EEF2FF", accent:"#4F46E5", light:"#C7D2FE" },
    { degree:"Diploma in Computer Engineering",        inst:"SV Govt Polytechnic, Tirupati", dur:"2021 – 2024",   cgpa:"9.26", bg:"#F0FDF4", accent:"#16A34A", light:"#BBF7D0" },
  ],
  skills: [
    { cat:"Programming Languages", tags:["Java","Python","C","C++"],                                       bg:"#EEF2FF", accent:"#4338CA", pill:"#C7D2FE", pillText:"#3730A3" },
    { cat:"Web Technologies",      tags:["HTML","CSS","JavaScript","React"],                               bg:"#FFF7ED", accent:"#C2410C", pill:"#FED7AA", pillText:"#9A3412" },
    { cat:"Databases",             tags:["MySQL","MongoDB"],                                               bg:"#F0FDF4", accent:"#15803D", pill:"#BBF7D0", pillText:"#14532D" },
    { cat:"Cybersecurity",         tags:["Packet Analysis","Network Security","Ethical Hacking"],          bg:"#FDF4FF", accent:"#7E22CE", pill:"#E9D5FF", pillText:"#6B21A8" },
    { cat:"Core Subjects",         tags:["DSA","OOP","DBMS","Computer Networks"],                         bg:"#FFF1F2", accent:"#BE123C", pill:"#FECDD3", pillText:"#9F1239" },
    { cat:"Tools",                 tags:["Git","GitHub","VS Code","Postman","Nmap","Wireshark"],           bg:"#F0FDFA", accent:"#0F766E", pill:"#99F6E4", pillText:"#134E4A" },
  ],
  experience: [
    {
      role:"Web Development Intern", company:"Code On Technologies", dur:"Jun 2023 – Nov 2023",
      bg:"#EEF2FF", accent:"#4338CA", border:"#C7D2FE",
      points:[
        "Developed 15+ responsive web applications using HTML, CSS, JavaScript, and React.",
        "Improved website performance by 25% through frontend optimization techniques.",
        "Collaborated using Git and GitHub for version control.",
      ],
    },
  ],
  projects: [
    { num:"01", icon:"🛡️", name:"AI Honeypot Security System",
      desc:"Built an AI-driven honeypot to detect and analyze malicious network traffic using packet analysis and behavioral heuristics to identify intrusion attempts in real time.",
      tools:["Python","Wireshark"], bg:"#FFFBEB", accent:"#D97706", border:"#FDE68A", pill:"#FDE68A", pillText:"#92400E" },
    { num:"02", icon:"📝", name:"Java Quiz Application",
      desc:"Built a Java-based quiz app using Swing and OOP with dynamic question handling and real-time score evaluation features.",
      tools:["Java","Swing","OOP"], bg:"#F5F3FF", accent:"#7C3AED", border:"#DDD6FE", pill:"#DDD6FE", pillText:"#4C1D95" },
  ],
  certs: [
    { icon:"🌐", name:"JNCIA-Junos Certification",        year:"2026", bg:"#EFF6FF", accent:"#2563EB", light:"#BFDBFE" },
    { icon:"🗄️", name:"MongoDB Database Administration",  year:"2026", bg:"#F0FDF4", accent:"#16A34A", light:"#BBF7D0" },
    { icon:"💻", name:"Web Development Internship",       year:"2023", bg:"#FDF4FF", accent:"#9333EA", light:"#E9D5FF" },
  ],
  achievements: [
    { text:"Solved 300+ coding problems across competitive programming platforms", bg:"#FFF7ED", accent:"#EA580C", dot:"#FB923C" },
    { text:"Achieved CodeChef rating of 1539 (2-Star)",                           bg:"#FDF4FF", accent:"#9333EA", dot:"#C084FC" },
    { text:"Active on LeetCode with consistent problem solving",                  bg:"#F0FDF4", accent:"#16A34A", dot:"#4ADE80" },
  ],
};

/* ─────────── CSS ─────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Lora:wght@400;600&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}

:root{
  --bg:#F8F7FF;
  --white:#FFFFFF;
  --text:#1E1B4B;
  --muted:#6B7280;
  --border:#E5E7EB;
  --font:'Outfit',sans-serif;
  --serif:'Lora',serif;
}

body{background:var(--bg);color:var(--text);font-family:var(--font);line-height:1.6}

/* NAV */
nav{
  position:fixed;top:0;left:0;right:0;z-index:300;
  display:flex;align-items:center;justify-content:space-between;
  padding:0.85rem 3rem;
  background:rgba(248,247,255,0.88);
  backdrop-filter:blur(18px);
  border-bottom:1px solid #E5E7EB;
}
.logo{
  font-weight:900;font-size:1.15rem;letter-spacing:-0.04em;
  background:linear-gradient(135deg,#4F46E5,#EC4899,#F59E0B);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.nav-list{display:flex;gap:2rem;list-style:none}
.nav-list a{
  font-size:0.8rem;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;
  color:var(--muted);text-decoration:none;transition:color .2s;
}
.nav-list a.on,.nav-list a:hover{color:#4F46E5}

/* HERO */
.hero{
  min-height:100vh;display:flex;flex-direction:column;
  align-items:center;justify-content:center;
  text-align:center;padding:8rem 2rem 5rem;
  position:relative;overflow:hidden;
  background:linear-gradient(160deg,#F8F7FF 0%,#EEF2FF 40%,#FDF4FF 70%,#FFF7ED 100%);
}
.hero-blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:0.35;pointer-events:none}
.b1{width:420px;height:420px;background:#C7D2FE;top:-80px;left:-100px}
.b2{width:350px;height:350px;background:#FDE68A;bottom:-60px;right:-80px}
.b3{width:280px;height:280px;background:#F9A8D4;bottom:20%;left:10%}
.b4{width:220px;height:220px;background:#99F6E4;top:30%;right:8%}

.hero-inner{position:relative;z-index:2;max-width:800px}

.badge{
  display:inline-flex;align-items:center;gap:8px;
  font-size:0.75rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;
  color:#16A34A;background:#F0FDF4;
  border:1.5px solid #BBF7D0;
  padding:6px 18px;border-radius:999px;margin-bottom:2rem;
}
.badge-dot{width:8px;height:8px;border-radius:50%;background:#4ADE80;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}

.hero h1{
  font-size:clamp(2.8rem,7vw,5.8rem);font-weight:900;
  line-height:1.0;letter-spacing:-0.05em;margin-bottom:0.6rem;color:#1E1B4B;
}
.h1-color{
  background:linear-gradient(135deg,#4F46E5 0%,#EC4899 55%,#F59E0B 100%);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.hero-role{
  font-size:clamp(1rem,2vw,1.2rem);font-weight:500;color:var(--muted);
  margin-bottom:0.6rem;
}
.hero-tag{font-size:0.85rem;color:#9CA3AF;margin-bottom:2.5rem;letter-spacing:0.01em}

.btns{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-bottom:4rem}
.btn-main{
  background:linear-gradient(135deg,#4F46E5,#7C3AED);
  color:#fff;padding:0.8rem 2.2rem;border-radius:999px;
  font-size:0.88rem;font-weight:700;text-decoration:none;letter-spacing:.02em;
  border:none;cursor:pointer;transition:transform .2s,box-shadow .2s;
  box-shadow:0 4px 20px rgba(79,70,229,.3);
}
.btn-main:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(79,70,229,.4)}
.btn-sec{
  background:#fff;color:#4F46E5;padding:0.8rem 2.2rem;border-radius:999px;
  font-size:0.88rem;font-weight:700;text-decoration:none;letter-spacing:.02em;
  border:2px solid #C7D2FE;cursor:pointer;transition:all .2s;
}
.btn-sec:hover{background:#EEF2FF;border-color:#A5B4FC}

/* STAT CARDS */
.stats{display:flex;gap:1.1rem;justify-content:center;flex-wrap:wrap}
.stat{
  border-radius:18px;padding:1.25rem 1.6rem;text-align:center;
  min-width:130px;border:1.5px solid transparent;
  transition:transform .2s,box-shadow .2s;
  position:relative;overflow:hidden;
}
.stat:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(0,0,0,.08)}
.stat-icon{font-size:1.4rem;margin-bottom:6px}
.stat-num{font-size:1.9rem;font-weight:900;line-height:1;margin-bottom:3px;letter-spacing:-0.04em}
.stat-label{font-size:0.67rem;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}

/* SECTION */
.section{padding:5.5rem 2rem;max-width:1040px;margin:0 auto}
.eyebrow{font-size:0.72rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin-bottom:.5rem}
.sec-title{
  font-size:clamp(1.8rem,4vw,2.7rem);font-weight:900;
  letter-spacing:-0.04em;line-height:1.1;margin-bottom:2.75rem;color:#1E1B4B;
}
.wave-div{border:none;height:4px;max-width:1040px;margin:0 auto;
  background:linear-gradient(90deg,#4F46E5,#EC4899,#F59E0B,#10B981,#4F46E5);
  background-size:400% 100%;animation:wave 6s linear infinite;opacity:.25}
@keyframes wave{0%{background-position:0% 50%}100%{background-position:400% 50%}}

/* ABOUT */
.about-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:4rem;align-items:start}
.about-p{font-size:1rem;color:#374151;line-height:2;margin-bottom:2rem}
.chip{
  display:inline-flex;align-items:center;gap:6px;
  font-size:0.78rem;font-weight:600;text-decoration:none;
  padding:6px 14px;border-radius:999px;margin:0 6px 8px 0;
  border:1.5px solid;transition:opacity .2s;
}
.chip:hover{opacity:.8}

.edu-card{
  border-radius:16px;padding:1.5rem 1.75rem;margin-bottom:1.1rem;
  border:1.5px solid;transition:transform .2s,box-shadow .2s;
  position:relative;overflow:hidden;
}
.edu-card:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(0,0,0,.07)}
.edu-accent-bar{position:absolute;top:0;left:0;right:0;height:4px;border-radius:4px 4px 0 0}
.edu-deg{font-size:.9rem;font-weight:700;margin-bottom:3px;color:#1E1B4B;padding-top:4px}
.edu-inst{font-size:.8rem;font-weight:500;color:var(--muted)}
.edu-row{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
.edu-year{font-size:.72rem;font-weight:600;color:var(--muted)}
.edu-cgpa{font-size:.78rem;font-weight:800;padding:3px 12px;border-radius:999px}

/* SKILLS */
.skill-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(288px,1fr));gap:1.1rem}
.skill-box{
  border-radius:16px;padding:1.5rem;border:1.5px solid;
  transition:transform .2s,box-shadow .2s;
}
.skill-box:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(0,0,0,.07)}
.skill-hd{display:flex;align-items:center;gap:10px;margin-bottom:1rem}
.skill-dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}
.skill-cat{font-size:.72rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.pill-wrap{display:flex;flex-wrap:wrap;gap:7px}
.pill{font-size:.8rem;font-weight:600;padding:5px 14px;border-radius:999px}

/* EXP */
.exp-card{
  border-radius:20px;padding:2.5rem;border:1.5px solid;
  position:relative;overflow:hidden;
  transition:box-shadow .2s;
}
.exp-card:hover{box-shadow:0 12px 36px rgba(0,0,0,.08)}
.exp-top{position:absolute;top:0;left:0;right:0;height:5px;border-radius:20px 20px 0 0}
.exp-hdr{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:4px}
.exp-role{font-size:1.3rem;font-weight:900;letter-spacing:-.03em;color:#1E1B4B}
.exp-dur{font-size:.75rem;font-weight:700;padding:4px 14px;border-radius:999px}
.exp-co{font-size:.88rem;font-weight:700;margin-bottom:1.5rem}
.exp-list{list-style:none;display:flex;flex-direction:column;gap:12px}
.exp-list li{font-size:.92rem;color:#374151;line-height:1.7;display:flex;gap:12px;align-items:flex-start}
.exp-bullet{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:8px}

/* PROJECTS */
.proj-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(410px,1fr));gap:1.25rem}
.proj-card{
  border-radius:20px;padding:2.25rem;border:1.5px solid;
  position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s;
}
.proj-card:hover{transform:translateY(-5px);box-shadow:0 16px 44px rgba(0,0,0,.1)}
.proj-watermark{
  position:absolute;top:1rem;right:1.5rem;
  font-size:4rem;font-weight:900;letter-spacing:-0.08em;
  opacity:.07;line-height:1;
}
.proj-icon-wrap{
  width:56px;height:56px;border-radius:16px;
  display:flex;align-items:center;justify-content:center;
  font-size:1.6rem;margin-bottom:1.25rem;border:2px solid;
}
.proj-name{font-size:1.15rem;font-weight:900;letter-spacing:-.03em;margin-bottom:.75rem;color:#1E1B4B}
.proj-desc{font-size:.87rem;color:#6B7280;line-height:1.9;margin-bottom:1.25rem}
.proj-tools{display:flex;flex-wrap:wrap;gap:7px}
.ptag{font-size:.72rem;font-weight:800;padding:4px 12px;border-radius:999px;letter-spacing:.05em;text-transform:uppercase}

/* CERTS */
.cert-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(272px,1fr));gap:1rem;margin-bottom:1.5rem}
.cert-card{
  border-radius:16px;padding:1.4rem;border:1.5px solid;
  display:flex;align-items:center;gap:14px;
  transition:transform .2s,box-shadow .2s;
}
.cert-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.07)}
.cert-icon{
  width:48px;height:48px;border-radius:12px;
  display:flex;align-items:center;justify-content:center;
  font-size:1.4rem;border:2px solid;flex-shrink:0;
}
.cert-name{font-size:.9rem;font-weight:700;color:#1E1B4B;margin-bottom:2px}
.cert-yr{font-size:.73rem;font-weight:600;color:var(--muted)}

.ach-wrap{display:flex;flex-direction:column;gap:.9rem}
.ach{
  border-radius:14px;padding:1.1rem 1.5rem;border:1.5px solid;
  display:flex;align-items:center;gap:14px;
  transition:transform .2s;
}
.ach:hover{transform:translateX(4px)}
.ach-dot{width:12px;height:12px;border-radius:50%;flex-shrink:0}
.ach-text{font-size:.9rem;font-weight:500;color:#374151}

/* CONTACT */
.contact-box{
  border-radius:24px;padding:4rem;text-align:center;
  background:linear-gradient(135deg,#EEF2FF,#FDF4FF,#FFF7ED);
  border:2px solid #E0E7FF;position:relative;overflow:hidden;
}
.contact-top-bar{
  position:absolute;top:0;left:0;right:0;height:5px;border-radius:24px 24px 0 0;
  background:linear-gradient(90deg,#4F46E5,#EC4899,#F59E0B,#10B981);
}
.contact-title{
  font-size:clamp(1.5rem,3vw,2.2rem);font-weight:900;
  letter-spacing:-.04em;margin-bottom:1rem;color:#1E1B4B;
}
.contact-sub{font-size:.95rem;color:#6B7280;line-height:1.9;max-width:480px;margin:0 auto 2.5rem}
.clinks{display:flex;flex-wrap:wrap;gap:.9rem;justify-content:center}
.clink{
  display:flex;align-items:center;gap:8px;font-size:.85rem;font-weight:700;
  text-decoration:none;padding:.7rem 1.6rem;border-radius:999px;
  border:2px solid;transition:transform .2s,box-shadow .2s;background:#fff;
}
.clink:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.1)}

footer{
  text-align:center;padding:2rem;font-size:.75rem;color:var(--muted);
  border-top:1px solid var(--border);background:#fff;font-weight:500;
}

@media(max-width:720px){
  nav{padding:.85rem 1.25rem}.nav-list{display:none}
  .about-grid{grid-template-columns:1fr;gap:2rem}
  .section{padding:4rem 1.25rem}
  .proj-grid{grid-template-columns:1fr}
  .contact-box{padding:2.5rem 1.5rem}
}
`;

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const refs = useRef({});

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.dataset.s); }),
      { threshold: 0.2 }
    );
    Object.values(refs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); };
  const ref = (s) => (el) => { refs.current[s] = el; };

  return (
    <>
      <style>{CSS}</style>
      <div>

        {/* ── NAV ── */}
        <nav>
          <div className="logo">Shahabaj.</div>
          <ul className="nav-list">
            {NAV.map(n => (
              <li key={n}><a href={`#${n}`} className={active===n?"on":""} onClick={go(n)}>{n}</a></li>
            ))}
          </ul>
        </nav>

        {/* ── HERO ── */}
        <div className="hero">
          <div className="hero-blob b1"/><div className="hero-blob b2"/>
          <div className="hero-blob b3"/><div className="hero-blob b4"/>
          <div className="hero-inner">
            <div className="badge"><span className="badge-dot"/>Open to Opportunities</div>
            <h1>Boppe Palli<br/><span className="h1-color">Shahabaj</span></h1>
            <p className="hero-role">Computer Science Engineer · KL University</p>
            <p className="hero-tag">Building Scalable Apps &nbsp;·&nbsp; Securing Networks &nbsp;·&nbsp; Solving Problems</p>
            <div className="btns">
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="btn-main">View LinkedIn ↗</a>
              <a href={`mailto:${person.email}`} className="btn-sec">Say Hello ✉</a>
            </div>
            <div className="stats">
              {person.stats.map(s => (
                <div className="stat" key={s.label} style={{background:s.bg, borderColor:s.light||"#E5E7EB"}}>
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-num" style={{color:s.accent}}>{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="wave-div"/>

        {/* ── ABOUT ── */}
        <section className="section" id="About" data-s="About" ref={ref("About")}>
          <p className="eyebrow" style={{color:"#4F46E5"}}>01 · About Me</p>
          <h2 className="sec-title">Who I Am</h2>
          <div className="about-grid">
            <div>
              <p className="about-p">{person.summary}</p>
              <div>
                <a href={`mailto:${person.email}`} className="chip" style={{color:"#4338CA",background:"#EEF2FF",borderColor:"#C7D2FE"}}>✉ {person.email}</a>
                <a href={`tel:${person.phone}`}    className="chip" style={{color:"#0F766E",background:"#F0FDFA",borderColor:"#99F6E4"}}>📞 {person.phone}</a>
                <a href={person.linkedin} target="_blank" rel="noreferrer" className="chip" style={{color:"#7C3AED",background:"#F5F3FF",borderColor:"#DDD6FE"}}>🔗 LinkedIn</a>
              </div>
            </div>
            <div>
              {person.education.map(e => (
                <div className="edu-card" key={e.inst} style={{background:e.bg, borderColor:e.light}}>
                  <div className="edu-accent-bar" style={{background:e.accent}}/>
                  <div className="edu-deg">{e.degree}</div>
                  <div className="edu-inst">{e.inst}</div>
                  <div className="edu-row">
                    <span className="edu-year">{e.dur}</span>
                    <span className="edu-cgpa" style={{background:e.light,color:e.accent}}>CGPA {e.cgpa}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="wave-div"/>

        {/* ── SKILLS ── */}
        <section className="section" id="Skills" data-s="Skills" ref={ref("Skills")}>
          <p className="eyebrow" style={{color:"#EA580C"}}>02 · Skills</p>
          <h2 className="sec-title">What I Know</h2>
          <div className="skill-grid">
            {person.skills.map(s => (
              <div className="skill-box" key={s.cat} style={{background:s.bg, borderColor:s.pill}}>
                <div className="skill-hd">
                  <div className="skill-dot" style={{background:s.accent}}/>
                  <span className="skill-cat" style={{color:s.accent}}>{s.cat}</span>
                </div>
                <div className="pill-wrap">
                  {s.tags.map(t => (
                    <span className="pill" key={t} style={{background:s.pill, color:s.pillText}}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="wave-div"/>

        {/* ── EXPERIENCE ── */}
        <section className="section" id="Experience" data-s="Experience" ref={ref("Experience")}>
          <p className="eyebrow" style={{color:"#4338CA"}}>03 · Experience</p>
          <h2 className="sec-title">Where I've Worked</h2>
          {person.experience.map(e => (
            <div className="exp-card" key={e.company} style={{background:e.bg, borderColor:e.border}}>
              <div className="exp-top" style={{background:`linear-gradient(90deg,${e.accent},#7C3AED)`}}/>
              <div className="exp-hdr">
                <div className="exp-role">{e.role}</div>
                <div className="exp-dur" style={{background:e.border, color:e.accent}}>{e.dur}</div>
              </div>
              <div className="exp-co" style={{color:e.accent}}>{e.company}</div>
              <ul className="exp-list">
                {e.points.map((p,i) => (
                  <li key={i}>
                    <span className="exp-bullet" style={{background:e.accent}}/>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <hr className="wave-div"/>

        {/* ── PROJECTS ── */}
        <section className="section" id="Projects" data-s="Projects" ref={ref("Projects")}>
          <p className="eyebrow" style={{color:"#D97706"}}>04 · Projects</p>
          <h2 className="sec-title">What I've Built</h2>
          <div className="proj-grid">
            {person.projects.map(p => (
              <div className="proj-card" key={p.name} style={{background:p.bg, borderColor:p.border}}>
                <div className="proj-watermark" style={{color:p.accent}}>{p.num}</div>
                <div className="proj-icon-wrap" style={{background:p.border, borderColor:p.accent}}>{p.icon}</div>
                <div className="proj-name">{p.name}</div>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-tools">
                  {p.tools.map(t => (
                    <span className="ptag" key={t} style={{background:p.pill, color:p.pillText}}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="wave-div"/>

        {/* ── CERTIFICATIONS ── */}
        <section className="section" id="Certifications" data-s="Certifications" ref={ref("Certifications")}>
          <p className="eyebrow" style={{color:"#16A34A"}}>05 · Certifications & Achievements</p>
          <h2 className="sec-title">Recognition</h2>
          <div className="cert-grid">
            {person.certs.map(c => (
              <div className="cert-card" key={c.name} style={{background:c.bg, borderColor:c.light}}>
                <div className="cert-icon" style={{background:c.light, borderColor:c.accent}}>{c.icon}</div>
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-yr">{c.year}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="ach-wrap">
            {person.achievements.map((a,i) => (
              <div className="ach" key={i} style={{background:a.bg, borderColor:a.dot+"66"}}>
                <div className="ach-dot" style={{background:a.dot}}/>
                <div className="ach-text">{a.text}</div>
              </div>
            ))}
          </div>
        </section>

        <hr className="wave-div"/>

        {/* ── CONTACT ── */}
        <section className="section" id="Contact" data-s="Contact" ref={ref("Contact")}>
          <p className="eyebrow" style={{color:"#EC4899"}}>06 · Contact</p>
          <h2 className="sec-title">Let's Connect</h2>
          <div className="contact-box">
            <div className="contact-top-bar"/>
            <div className="contact-title">Got a project or opportunity?</div>
            <p className="contact-sub">I'm open to internships, full-time roles, and exciting collaborations. Reach out — I respond fast!</p>
            <div className="clinks">
              <a href={`mailto:${person.email}`} className="clink" style={{color:"#4338CA",borderColor:"#C7D2FE"}}>✉ {person.email}</a>
              <a href={`tel:${person.phone}`}    className="clink" style={{color:"#0F766E",borderColor:"#99F6E4"}}>📞 {person.phone}</a>
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="clink" style={{color:"#7C3AED",borderColor:"#DDD6FE"}}>🔗 LinkedIn</a>
              <a href={person.github}   target="_blank" rel="noreferrer" className="clink" style={{color:"#1F2937",borderColor:"#D1D5DB"}}>🐙 GitHub</a>
            </div>
          </div>
        </section>

        <footer>
          Designed &amp; built with care for <strong>Boppe Palli Shahabaj</strong> &nbsp;·&nbsp; {new Date().getFullYear()}
        </footer>

      </div>
    </>
  );
}