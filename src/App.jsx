import { useState, useEffect, useRef } from "react";

function useReveal() {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.08 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, v] = useReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: v ? 1 : 0,
      transform: v ? "none" : "translateY(18px)",
      transition: `opacity .6s ease ${delay}ms, transform .6s ease ${delay}ms`,
    }}>{children}</div>
  );
}

// ─── NAV ────────────────────────────────────────────────────────────────────
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["À propos","#about"],["Services","#services"],["Compétences","#skills"],["Résultats","#results"],["Contact","#contact"]];
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#hero" className="text-sm font-semibold text-black tracking-tight">Axel Foucras</a>
        <ul className="hidden md:flex items-center gap-8">
          {links.map(([l,h]) => (
            <li key={l}><a href={h} className="text-xs text-gray-500 hover:text-black transition-colors font-medium tracking-wide">{l}</a></li>
          ))}
          <li>
            <a href="https://calendly.com/axel-foucras/30min" target="_blank" rel="noreferrer"
              className="text-xs font-semibold text-black border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors">
              Prendre rendez-vous
            </a>
          </li>
        </ul>
        <button onClick={() => setOpen(!open)} className="md:hidden text-black text-lg">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-5 flex flex-col gap-4">
          {links.map(([l,h]) => <a key={l} href={h} className="text-sm text-gray-600" onClick={() => setOpen(false)}>{l}</a>)}
          <a href="https://calendly.com/axel-foucras/30min" target="_blank" rel="noreferrer"
            className="text-sm font-semibold border border-black px-4 py-2.5 text-center hover:bg-black hover:text-white transition-colors">
            Prendre rendez-vous
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="hero" className="min-h-screen bg-white flex items-center pt-14">
      <div className="max-w-5xl mx-auto px-6 py-24 w-full grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p style={{animation:"fadeUp .5s .05s both"}} className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-6">Closer Freelance · High-Ticket</p>
          <h1 style={{animation:"fadeUp .6s .15s both"}} className="text-4xl md:text-5xl font-bold text-black leading-tight tracking-tight mb-5">
            J'aide les business en ligne à transformer leurs conversations en clients.
          </h1>
          <p style={{animation:"fadeUp .6s .28s both"}} className="text-base text-gray-500 leading-relaxed mb-10 max-w-md">
            Closer freelance spécialisé dans les offres high-ticket, la qualification de prospects et la conversion client.
          </p>
          <div style={{animation:"fadeUp .6s .4s both"}} className="flex flex-wrap gap-3">
            <a href="https://calendly.com/axel-foucras/30min" target="_blank" rel="noreferrer"
              className="text-sm font-semibold bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors">
              Prendre rendez-vous
            </a>
            <a href="mailto:axel.foucras@gmail.com"
              className="text-sm font-semibold border border-gray-300 text-black px-6 py-3 hover:border-black transition-colors">
              Me contacter
            </a>
          </div>
        </div>
        {/* Card */}
        <div style={{animation:"fadeUp .7s .35s both"}}>
          <div className="border border-gray-200 bg-white p-8">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
              <div className="w-8 h-8 bg-black flex items-center justify-center text-white text-xs font-bold">AF</div>
              <div>
                <div className="text-sm font-semibold text-black">Axel Foucras</div>
                <div className="text-xs text-gray-400">Closer Freelance</div>
              </div>
              <span className="ml-auto text-xs text-gray-400 border border-gray-200 px-2.5 py-1">Disponible</span>
            </div>
            <div className="flex flex-col gap-4">
              {[["Closer Freelance","Prise en charge de vos appels de vente"],["High-Ticket Sales","Offres à forte valeur ajoutée"],["Qualification","Prospects B2B & B2C"],["Conversion","De l'intérêt à la décision"]].map(([t,s]) => (
                <div key={t} className="flex justify-between items-start border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="text-sm font-semibold text-black">{t}</div>
                  <div className="text-xs text-gray-400 text-right max-w-[140px] leading-snug">{s}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Taux de closing</span>
              <span className="text-2xl font-extrabold text-black">44%</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}

// ─── ABOUT ──────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">
        <Reveal>
          <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">À propos</p>
          <h2 className="text-2xl font-bold text-black leading-tight">Axel Foucras</h2>
        </Reveal>
        <Reveal delay={100} className="md:col-span-2">
          <div className="space-y-4 text-gray-500 text-[15px] leading-relaxed">
            <p>Je suis <span className="text-black font-medium">Axel Foucras</span>, closer freelance. Mon objectif est d'aider les entrepreneurs, coachs, infopreneurs et business en ligne à mieux convertir leurs prospects qualifiés en clients.</p>
            <p>Mon approche repose sur l'écoute active, la compréhension du besoin, la psychologie de vente, la gestion des objections et une communication claire, humaine et professionnelle.</p>
            <p>Je privilégie une approche <span className="text-black font-medium">flexible, humaine et orientée performance</span>, afin de m'adapter aux besoins de chaque business tout en construisant une relation de confiance avec les prospects.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── SERVICES ───────────────────────────────────────────────────────────────
function Services() {
  const services = [
    ["Closing High-Ticket","Prise en charge complète de vos appels sur des offres à haute valeur. Conversion professionnelle et orientée décision."],
    ["Closing B2B","Closing auprès de décideurs et entreprises. Maîtrise des cycles longs et des objections professionnelles."],
    ["Closing B2C","Conversion de prospects individuels sur des offres premium. Approche empathique et structurée."],
    ["Qualification de prospects","Analyse rigoureuse pour concentrer l'énergie sur les opportunités réellement alignées avec votre offre."],
    ["Follow-up & Relance","Suivi stratégique des indécis et réactivation des leads dormants pour maximiser chaque opportunité."],
  ];
  return (
    <section id="services" className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-12">
          <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">Services</p>
          <h2 className="text-2xl font-bold text-black">Ce que je propose</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-gray-200">
          {services.map(([title, desc], i) => (
            <Reveal key={title} delay={(i % 3) * 60}>
              <div className="bg-white p-7 hover:bg-gray-50 transition-colors h-full">
                <div className="text-sm font-semibold text-black mb-2">{title}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ─────────────────────────────────────────────────────────────────
function Skills() {
  const skills = ["Écoute active","Qualification de prospects","Gestion des objections","Communication persuasive","Psychologie de vente","Relance professionnelle","Prise de rendez-vous","Discipline commerciale","CRM management","Closing high-ticket"];
  return (
    <section id="skills" className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-12">
          <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">Compétences</p>
          <h2 className="text-2xl font-bold text-black">Ce que je maîtrise</h2>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-px bg-gray-200">
          {skills.map((s, i) => (
            <Reveal key={s} delay={i * 30}>
              <div className="bg-white px-5 py-5 hover:bg-gray-50 transition-colors text-center">
                <div className="text-xs font-medium text-black leading-snug">{s}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── RESULTS ────────────────────────────────────────────────────────────────
function Results() {
  const stats = [
    { num: "44%", label: "de taux de closing", sub: "Sur appels qualifiés", accent: true },
    { num: "B2B & B2C", label: "Expérience double marché", sub: "Décideurs & particuliers", accent: false },
    { num: "High-Ticket", label: "Spécialisation principale", sub: "Offres à forte valeur", accent: false },
    { num: "Flexible", label: "Orienté performance", sub: "Adapté à chaque business", accent: false },
  ];
  return (
    <section id="results" className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-12">
          <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">Résultats</p>
          <h2 className="text-2xl font-bold text-black">Des indicateurs concrets</h2>
          <p className="text-sm text-gray-400 mt-2">Des métriques authentiques, sans exagération.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-px bg-gray-200">
          {stats.map(({ num, label, sub, accent }, i) => (
            <Reveal key={label} delay={i * 60}>
              <div className="bg-white p-8 h-full">
                <div className={`text-4xl font-extrabold leading-none mb-3 ${accent ? "text-black" : "text-black"}`}>
                  {accent ? <span style={{borderBottom:"3px solid black"}}>{num}</span> : num}
                </div>
                <div className="text-sm font-semibold text-black mb-1">{label}</div>
                <div className="text-xs text-gray-400">{sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <div className="mt-px bg-gray-200">
            <div className="bg-black text-white p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-1">Indicateur clé</div>
                <div className="text-5xl font-extrabold text-white">44%</div>
                <div className="text-sm text-gray-300 mt-1">de taux de closing moyen sur appels qualifiés</div>
              </div>
              <a href="https://calendly.com/axel-foucras/30min" target="_blank" rel="noreferrer"
                className="text-sm font-semibold border border-white text-white px-6 py-3 hover:bg-white hover:text-black transition-colors self-start md:self-center whitespace-nowrap">
                Prendre rendez-vous
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── APPROACH ───────────────────────────────────────────────────────────────
function Approach() {
  const items = [
    ["01","Comprendre avant de vendre","Je prends le temps de cerner les besoins réels du prospect avant toute démarche de conversion."],
    ["02","Qualifier avec précision","Identifier rapidement si le prospect est aligné avec l'offre pour ne perdre le temps de personne."],
    ["03","Traiter les objections avec calme","Face à chaque blocage, je maintiens une posture sereine et apporte des réponses claires et rassurantes."],
    ["04","Créer une relation de confiance","La confiance est la base de toute décision d'achat. Je la construis dès les premières minutes de l'appel."],
    ["05","Relancer avec professionnalisme","Un prospect indécis n'est pas perdu. Je relance avec tact, au bon moment et avec le bon message."],
    ["06","Penser long terme","Mon objectif n'est pas de closer à tout prix, mais de contribuer à la réputation et à la croissance de votre business."],
  ];
  return (
    <section id="approach" className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-12">
          <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">Approche</p>
          <h2 className="text-2xl font-bold text-black">Mon approche professionnelle</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-px bg-gray-200">
          {items.map(([num,title,text], i) => (
            <Reveal key={num} delay={(i % 3) * 60}>
              <div className="bg-white p-7 hover:bg-gray-50 transition-colors h-full">
                <div className="text-xs font-bold text-gray-300 mb-4 tracking-widest">{num}</div>
                <div className="text-sm font-semibold text-black mb-2">{title}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t border-gray-100 bg-white">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">
        <Reveal>
          <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-3">Contact</p>
          <h2 className="text-2xl font-bold text-black mb-4">Travaillons ensemble</h2>
          <p className="text-sm text-gray-500 leading-relaxed">Vous cherchez un closer fiable, flexible et orienté performance pour convertir davantage de prospects qualifiés en clients ? Réservons un appel découverte.</p>
        </Reveal>
        <Reveal delay={100} className="md:col-span-2 flex flex-col justify-center gap-4">
          <div className="flex flex-wrap gap-3">
            <a href="https://calendly.com/axel-foucras/30min" target="_blank" rel="noreferrer"
              className="text-sm font-semibold bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors">
              Prendre rendez-vous
            </a>
            <a href="mailto:axel.foucras@gmail.com"
              className="text-sm font-semibold border border-gray-300 text-black px-6 py-3 hover:border-black transition-colors">
              Envoyer un email
            </a>
            <a href="https://instagram.com/axel.foucras" target="_blank" rel="noreferrer"
              className="text-sm font-semibold border border-gray-300 text-black px-6 py-3 hover:border-black transition-colors">
              Instagram
            </a>
          </div>
          <div className="border border-gray-200 p-6 mt-2">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Disponibilité</div>
            <div className="text-sm font-semibold text-black">Actuellement disponible pour de nouvelles collaborations.</div>
            <a href="https://calendly.com/axel-foucras/30min" target="_blank" rel="noreferrer"
              className="text-xs text-gray-400 hover:text-black transition-colors mt-2 inline-block underline underline-offset-4">
              Réserver un créneau →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-black">Axel Foucras</div>
          <div className="text-xs text-gray-400">Closer Freelance · High-Ticket Sales</div>
        </div>
        <div className="flex flex-wrap gap-6">
          {[["Email","mailto:axel.foucras@gmail.com"],["Instagram","https://instagram.com/axel.foucras"],["Calendly","https://calendly.com/axel-foucras/30min"]].map(([l,h]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="text-xs text-gray-400 hover:text-black transition-colors">{l}</a>
          ))}
        </div>
        <div className="text-xs text-gray-300">© 2026 Axel Foucras.</div>
      </div>
    </footer>
  );
}

// ─── APP ────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="antialiased font-sans bg-white">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Results />
      <Approach />
      <Contact />
      <Footer />
    </div>
  );
}