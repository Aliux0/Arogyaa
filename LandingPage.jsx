import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, AudioLines, Globe2, HeartPulse, Languages, MapPinned, ShieldCheck, Sparkles, Stethoscope, Users, Activity, Sun, Moon, Leaf, Search } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1];
const topics = [
  'General Health',
  'Headache',
  'Fever',
  'Body Pain',
  'Respiratory Health',
  'Digestive Health',
  'Skin Health',
  'Mental Wellbeing',
  'First Aid',
  'Emergency Support'
];
const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease } } };

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={reveal} initial={reduce ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.16 }} transition={{ delay }}>{children}</motion.div>;
}

export default function LandingPage({ onExplore }) {
  const reduce = useReducedMotion();
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('arogyaa_theme');
      return ['clinical', 'midnight', 'warm'].includes(saved) ? saved : 'midnight';
    } catch {
      return 'midnight';
    }
  });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('General Health');
  const [menuOpen, setMenuOpen] = useState(false);
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } } };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('arogyaa_theme', theme); } catch { /* Storage may be unavailable in private browsing. */ }
  }, [theme]);

  const filteredTopics = topics.filter(topic => topic.toLowerCase().includes(query.trim().toLowerCase()));

  return <div className="arogyaa-site">
    <motion.header className="site-nav" initial={reduce ? false : { y: -28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease }}>
      <a className="site-brand" href="#home" aria-label="Arogyaa home"><span className="brand-mark"><HeartPulse size={22}/></span><span>arogyaa<span className="brand-dot">.</span><small>CARE, MADE CLEAR</small></span></a>
      <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? 'Close' : 'Menu'}</button>
      <nav className={`site-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" onClick={() => setMenuOpen(false)}><a href="#categories">Explore healthcare</a><a href="#pillars">Why Arogyaa</a><a href="#how-it-works">How it works</a><a href="#impact">Who it's for</a></nav>
      <div className="nav-tools">
        <div className="theme-switch" role="group" aria-label="Colour theme">
          <button type="button" aria-label="Clinical light theme" aria-pressed={theme==='clinical'} className={theme==='clinical'?'selected':''} onClick={()=>setTheme('clinical')}><Sun size={15}/></button>
          <button type="button" aria-label="Midnight dark theme" aria-pressed={theme==='midnight'} className={theme==='midnight'?'selected':''} onClick={()=>setTheme('midnight')}><Moon size={15}/></button>
          <button type="button" aria-label="Warm accessibility theme" aria-pressed={theme==='warm'} className={theme==='warm'?'selected':''} onClick={()=>setTheme('warm')}><Leaf size={15}/></button>
        </div>
        <button className="site-nav-cta" onClick={onExplore}>Explore the app <ArrowRight size={16}/></button>
      </div>
    </motion.header>

    <section className="hero-section" id="home">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="hero-grid">
        <motion.div className="hero-copy" variants={stagger} initial="hidden" animate="visible">
          <motion.div className="eyebrow" variants={reveal}><span className="eyebrow-pulse"/> ACCESSIBLE HEALTHCARE, REIMAGINED</motion.div>
          <motion.h1 variants={reveal}>Healthcare guidance that <em>speaks your language.</em></motion.h1>
          <motion.p className="hero-lede" variants={reveal}>A more human way to explore health information — through voice, visuals and simple guidance designed to meet people where they are.</motion.p>
          <motion.div className="hero-actions" variants={reveal}><button className="button-primary" onClick={onExplore}>Explore Arogyaa <ArrowRight size={18}/></button><a className="button-secondary" href="#how-it-works">See how it works <ArrowDown size={16}/></a></motion.div>
          <motion.div className="hero-note" variants={reveal}><ShieldCheck size={17}/> Built around clarity, access and informed next steps.</motion.div>
        </motion.div>
        <motion.div className="hero-visual-wrap" initial={reduce ? false : { opacity: 0, y: 36, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.35, ease }}>
          <div className="visual-glow"/>
          <div className="health-card">
            <div className="health-card-top"><div><span className="tiny-label">YOUR WELLBEING, FIRST</span><h3>How can we help?</h3></div><span className="health-icon"><HeartPulse size={21}/></span></div>
            <div className="voice-panel"><div className="voice-ring"><AudioLines size={29}/></div><div><strong>Talk it out</strong><span>Share what you're feeling</span></div><span className="voice-live">● READY</span></div>
            <div className="visual-card-label">OR EXPLORE BY TOPIC</div>
            <div className="mini-options"><div><span className="option-icon mint"><Activity/></span><b>Symptoms</b><small>Find helpful guidance</small></div><div><span className="option-icon peach"><MapPinned/></span><b>Body map</b><small>Tap where it hurts</small></div></div>
            <div className="language-strip"><Globe2 size={16}/><span>Care in your language</span><b>EN · தமிழ் · हिन्दी +3</b></div>
          </div>
          <motion.div className="float-chip chip-top" animate={reduce ? {} : { y: [0, -7, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}><span>✦</span> Made for everyone</motion.div>
          <motion.div className="float-chip chip-bottom" animate={reduce ? {} : { y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><Languages size={17}/> Multilingual by design</motion.div>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>LESS BARRIERS. MORE UNDERSTANDING.</span><span>SCROLL TO DISCOVER ↓</span></div>
    </section>

    <section className="category-section section-wrap" id="categories">
      <Reveal><div className="section-kicker">EXPLORE HEALTH TOPICS</div><h2>Start with what matters <em>to you.</em></h2><p className="section-intro">Browse accessible health topics and choose a category to explore.</p></Reveal>
      <div className="category-browser">
        <label className="category-search"><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search health categories" aria-label="Search health categories"/></label>
        <div className="category-tabs" role="tablist" aria-label="Healthcare categories">
          {filteredTopics.map(topic=><button type="button" key={topic} role="tab" id={`topic-${topic.toLowerCase().replace(/[^a-z]+/g,'-')}`} aria-selected={category===topic} className={category===topic?'active':''} onClick={()=>setCategory(topic)}>{topic}</button>)}
          {filteredTopics.length===0 && <p className="category-empty" role="status">No matching categories. Try another search.</p>}
        </div>
        <motion.div className="category-preview" key={category} initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35,ease}} role="tabpanel" aria-live="polite">
          <span className="category-preview-icon"><HeartPulse size={25}/></span>
          <div><span className="card-index">SELECTED HEALTH TOPIC</span><h3>{category}</h3><p>Explore clear, accessible information about {category.toLowerCase()}. This information is educational and is not a medical diagnosis.</p></div>
          <button className="category-open" onClick={onExplore}>Explore topic <ArrowRight size={16}/></button>
        </motion.div>
      </div>
    </section>
    <section className="trust-strip"><div><strong>6</strong><span>Indian languages targeted</span></div><i/><div><strong>Voice + Visual</strong><span>Two intuitive ways to explore</span></div><i/><div><strong>Access-first</strong><span>Designed for different abilities</span></div><i/><div><strong>Human-centred</strong><span>Clarity over complexity</span></div></section>

    <section className="pillars-section section-wrap" id="pillars">
      <Reveal><div className="section-kicker">THE AROGYAA APPROACH</div><h2>Health information should feel <em>within reach.</em></h2><p className="section-intro">Thoughtful tools that make the first step toward understanding your health a little easier.</p></Reveal>
      <div className="bento-grid">
        <Reveal className="bento-card bento-voice"><div className="bento-copy"><span className="card-index">01 / SPEAK</span><h3>Let your voice lead.</h3><p>Describe how you feel naturally. Voice-first interaction helps reduce the pressure of typing or navigating complex forms.</p></div><div className="sound-visual"><div className="sound-circle"><AudioLines size={34}/></div>{[18,34,52,28,44,62,31,48,22,38,56,26,42].map((height,index)=><span key={index} style={{height}}/>)}</div></Reveal>
        <Reveal className="bento-card bento-map" delay={0.08}><span className="card-index">02 / EXPLORE</span><div className="map-illustration"><div className="map-head"/><div className="map-body"/><span className="map-point point-a"/><span className="map-point point-b"/><span className="map-point point-c"/></div><h3>See it. Select it.</h3><p>Explore a visual body map and select an area to begin describing discomfort.</p></Reveal>
        <Reveal className="bento-card bento-language" delay={0.16}><span className="card-index">03 / UNDERSTAND</span><div className="language-orbit"><span>தமிழ்</span><span>हिन्दी</span><span>ಕನ್ನಡ</span><span>മലയാളം</span><span>తెలుగు</span><b>EN</b></div><h3>Your language matters.</h3><p>Designed with multilingual access in mind, including support for major Indian languages.</p></Reveal>
        <Reveal className="bento-card bento-help" delay={0.08}><span className="card-index">04 / CONNECT</span><div className="help-graphic"><span><Stethoscope size={27}/></span><span><Users size={24}/></span><span><HeartPulse size={26}/></span></div><h3>Make the next step clearer.</h3><p>Bring emergency access and community health support closer to the experience.</p></Reveal>
      </div>
    </section>

    <section className="steps-section" id="how-it-works"><div className="section-wrap"><Reveal><div className="section-kicker">SIMPLE BY DESIGN</div><h2>From concern to <em>clearer next steps.</em></h2><p className="section-intro">A calm, approachable flow that helps people get started without getting lost.</p></Reveal><div className="steps-grid"><Reveal className="step-card"><span className="step-number">01</span><div className="step-icon"><AudioLines/></div><h3>Start your way</h3><p>Speak, type, or choose a visual option to share what is concerning you.</p></Reveal><div className="step-connector"/><Reveal className="step-card" delay={0.1}><span className="step-number">02</span><div className="step-icon"><Sparkles/></div><h3>Explore guidance</h3><p>Review accessible information and understand possible next steps.</p></Reveal><div className="step-connector"/><Reveal className="step-card" delay={0.2}><span className="step-number">03</span><div className="step-icon"><HeartPulse/></div><h3>Find the right help</h3><p>Use emergency information or community support when appropriate.</p></Reveal></div></div></section>

    <section className="impact-section section-wrap" id="impact"><Reveal><div className="section-kicker">DESIGNED FOR REAL LIFE</div><h2>One experience. <em>More ways to feel included.</em></h2></Reveal><div className="impact-grid"><Reveal className="impact-card"><span>01</span><h3>For people who prefer speaking</h3><p>Voice interaction offers another way to share concerns beyond text-heavy screens.</p></Reveal><Reveal className="impact-card" delay={0.08}><span>02</span><h3>For multilingual communities</h3><p>Language-aware design helps make the experience feel more familiar and approachable.</p></Reveal><Reveal className="impact-card" delay={0.16}><span>03</span><h3>For quick visual navigation</h3><p>Large touch-friendly choices and visual exploration help simplify the first interaction.</p></Reveal></div><p className="disclaimer"><ShieldCheck size={16}/> Arogyaa is an informational project, not a diagnostic tool or substitute for professional medical care.</p></section>

    <section className="closing-section"><div className="closing-inner"><div className="closing-orb"/><Reveal><div className="section-kicker">TAKE A CLOSER LOOK</div><h2>Better access begins with a <em>simple first step.</em></h2><p>Explore Arogyaa's voice, visual and accessibility-focused tools.</p><button className="button-light" onClick={onExplore}>Explore the experience <ArrowRight size={18}/></button></Reveal></div></section>
    <footer className="site-footer"><a className="site-brand" href="#home"><span className="brand-mark"><HeartPulse size={20}/></span><span>arogyaa<span className="brand-dot">.</span><small>CARE, MADE CLEAR</small></span></a><span>Designed to make essential health information easier to access.</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
