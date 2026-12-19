import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Check, Play, Scale, Lightbulb, Zap } from 'lucide-react';
import './styles.css';

const programs = [
  ['Mass Architecture','12-week heavy resistance phase focused on muscular density and frame expansion.','129','program-hypertrophy-CcWnHpAe.jpg'],
  ['Oxygen Deficit','High-intensity cardiovascular conditioning to maximize fat oxidation and VO2 max.','99','program-metabolic-DqAOsNAc.jpg'],
  ['Kinetic Base','Fundamental strength and mobility for long-term athletic durability and posture.','79','program-foundation-DL8YYKST.jpg'],
] as const;

function Button({children, outline=false}:{children:React.ReactNode;outline?:boolean}){return <button className={outline?'btn outline':'btn'}>{children}<ArrowRight size={16}/></button>}
function App(){return <main>
  <nav><a className="brand" href="#top">VITAL<span>/</span>FORGE</a><div className="navlinks"><a href="#programs">Training</a><a href="#nutrition">Nutrition</a><a href="#supplements">Supplements</a></div><Button>Join The Program</Button></nav>
  <section id="top" className="hero"><div className="hero-copy"><p className="eyebrow"><Zap size={15}/> PHASE ONE INITIATED</p><h1>Build the physique <em>your ambition demands</em></h1><p className="lede">Precision-engineered training protocols and metabolic nutrition strategies for high-performers who refuse to compromise.</p><div className="actions"><Button>Start Your Transformation</Button><Button outline><Play size={15} fill="currentColor"/> View Methodology</Button></div></div><div className="hero-image"><img src="/assets/hero-athlete-bVwKXUIU.jpg" alt="Athlete training in a dark gym with dramatic lighting"/><span>CURRENT INTENSITY 94%</span></div></section>
  <section id="programs" className="programs"><div className="section-heading"><p className="eyebrow">SYSTEM VERSION 4.0</p><h2>Training Protocols</h2><p>Hyper-focused programs designed for specific physiological outcomes.</p></div><div className="cards">{programs.map(([title,desc,price,img])=><article className="card" key={title}><img src={'/assets/'+img} alt=""/><div><h3>{title}</h3><p>{desc}</p><strong>${price} / PHASE</strong></div></article>)}</div></section>
  <section id="nutrition" className="nutrition"><div className="nutrition-copy"><p className="eyebrow">THE FUEL SYSTEM</p><h2>Fuel for the Relentless</h2><p>Training only provides the stimulus. Growth happens in the kitchen. Our nutrition ecosystem removes the guesswork from peak performance.</p><ul><li><Scale size={17}/>Automated Grocery Logistics</li><li><Lightbulb size={17}/>Biometric Caloric Adjustments</li></ul><Button>Explore Nutrition Plans</Button></div><div className="nutrition-facts"><div><h3>Macro-Dynamic Protocols</h3><p>Personalized caloric cycling that adapts to your training load and recovery requirements.</p></div><div><h3>Micronutrient Density</h3><p>Optimizing hormonal health through high-bioavailability whole foods and supplementation.</p></div></div></section>
  <section id="supplements" className="coaching"><img src="/assets/coaching-bg-DOBoIAZY.jpg" alt="Textured concrete wall background"/><div className="coach"><img src="/assets/coach-portrait-B7b5ejYA.jpg" alt="Professional athletic coach portrait"/><div><p className="eyebrow">THE HUMAN EDGE</p><h2>1-on-1 Elite Mentorship</h2><p>Direct access to pro-tier athletes and performance scientists. We don't just send PDFs; we manage your daily physiological data to ensure continuous adaptation.</p><div className="actions"><Button>Apply for Coaching</Button><Button outline>Check Availability</Button></div></div></div></section>
  <footer><div><a className="brand" href="#top">VITAL<span>/</span>FORGE</a><p>Advanced physical optimization for those who build the future.</p></div><div><small>CONNECT</small><p>Instagram　 YouTube　 X</p></div><div><small>LEGAL</small><p>Privacy Protocol　 Terms of Service</p></div><p className="copyright">© {new Date().getFullYear()} <a href="http://wht.by" target="_blank" rel="noreferrer">WHT World Horizont Technology</a>. ALL RIGHTS RESERVED.</p></footer>
 </main>}
createRoot(document.getElementById('root')!).render(<App/>);
