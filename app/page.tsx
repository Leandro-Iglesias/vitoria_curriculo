// app/page.tsx
"use client";

import { useEffect, useRef, useState } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const data = {
  name: "Ana Vitória",
  surname: "Farias de Freitas",
  role: "Candidata a Primeiro Emprego · Jovem Aprendiz",
  location: "Belém, Pará",
  phone: "(91) 9 8627-6238",
  email: "anavfft7@gmail.com",
  bio: "Jovem proativa, organizada e comunicativa, em busca da primeira oportunidade no mercado de trabalho. Disponibilidade imediata, facilidade de deslocamento e aberta a cursos e treinamentos oferecidos pela empresa.",
  skills: [
    {
      label: "Comunicação",
      desc: "Facilidade com diferentes perfis de pessoas.",
    },
    {
      label: "Adaptabilidade",
      desc: "Aprende novas ferramentas e rotinas com rapidez.",
    },
    {
      label: "Comprometimento",
      desc: "Pontual, responsável e comprometida com prazos.",
    },
    { label: "Organização", desc: "Cuidado com ambiente e fluxo de trabalho." },
    {
      label: "Trabalho em Equipe",
      desc: "Contribui ativamente com colegas e liderança.",
    },
    {
      label: "Informática",
      desc: "Noções de Word, Excel e ferramentas digitais básicas.",
    },
  ],
  whyHire: [
    "Sou pontual, responsável e cumpro combinados — valores que trago do dia a dia escolar.",
    "Tenho facilidade em aprender rotinas novas, pois estou acostumada com disciplinas variadas.",
    "Me comunico bem com pessoas de diferentes perfis e gosto de trabalhar em equipe.",
    "Tenho computador/celular e acesso à internet, com noções de ferramentas digitais básicas.",
    "Estou 100% disponível para participar de treinamentos do Programa Jovem Aprendiz.",
  ],
  education: [
    {
      degree: "Ensino Médio Completo",
      school: "Escola Francisca Nogueira da Costa Ramos",
      location: "Baião, Pará",
      year: "Conclusão: 2025",
    },
  ],
  courses: [
    {
      degree: "Excel Básico",
      school: "Fundação Bradesco",
      location: "Carga horária: 40h",
      year: "2026",
    },
  ],
  additional: [
    "Disponibilidade imediata para início.",
    "Facilidade de deslocamento pela cidade.",
    "Aberta a cursos e treinamentos oferecidos pela empresa.",
  ],
};

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Home() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), 80);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0c0b0a;
          --surface: #141210;
          --surface2: #1b1815;
          --border: rgba(255,255,255,0.07);
          --text: #e8e2d9;
          --muted: #6b6259;
          --accent: #c97941;
          --accent2: #d4a84b;
          --canvas: #f5f0e8;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-weight: 300;
          line-height: 1.7;
          min-height: 100vh;
          overflow-x: hidden;
        }

        ::selection { background: var(--accent); color: var(--bg); }

        /* ── HEADER ── */
        header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(16px);
          background: rgba(12,11,10,0.75);
          transition: opacity .6s ease, transform .6s ease;
          opacity: 0; transform: translateY(-12px);
        }
        header.show { opacity: 1; transform: translateY(0); }

        .header-inner {
          max-width: 1100px; margin: 0 auto; padding: 0 40px;
          height: 60px; display: flex; align-items: center; justify-content: space-between;
        }

        .logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.05rem; letter-spacing: .06em; color: var(--canvas);
        }
        .logo em { color: var(--accent); font-style: italic; }

        nav { display: flex; gap: 28px; }
        nav a {
          font-size: .7rem; letter-spacing: .14em; text-transform: uppercase;
          color: var(--muted); text-decoration: none; transition: color .2s;
        }
        nav a:hover { color: var(--accent); }

        /* ── HERO ── */
        .hero {
          min-height: 100vh; padding-top: 60px;
          display: flex; align-items: center;
          position: relative; overflow: hidden;
        }

        .hero-glow {
          position: absolute; border-radius: 50%; pointer-events: none;
          filter: blur(100px);
        }
        .glow-1 { width: 500px; height: 500px; background: rgba(201,121,65,.07); top: -80px; right: -100px; }
        .glow-2 { width: 400px; height: 400px; background: rgba(212,168,75,.04); bottom: -60px; left: -80px; }

        .hero-inner {
          max-width: 1100px; margin: 0 auto; padding: 80px 40px;
          display: grid; grid-template-columns: 1fr 420px;
          gap: 64px; align-items: center; width: 100%;
        }

        /* ── AVATAR ── */
        .avatar-wrapper {
          position: relative; width: 280px; height: 280px; margin: 0 auto 36px;
        }
        .avatar-ring {
          position: absolute; inset: -6px; border-radius: 50%;
          background: conic-gradient(var(--accent), var(--accent2), var(--accent));
          animation: spin 8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .avatar-ring-mask {
          position: absolute; inset: 2px; border-radius: 50%; background: var(--bg);
        }
        .avatar-img {
          position: absolute; inset: 8px; border-radius: 50%;
          overflow: hidden; background: var(--surface2);
          display: flex; align-items: center; justify-content: center;
        }
        .avatar-img img {
          width: 100%; height: 100%; object-fit: cover; border-radius: 50%;
        }
        .avatar-placeholder {
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          color: var(--muted); font-size: .72rem; letter-spacing: .1em;
          text-transform: uppercase; text-align: center; padding: 16px;
          cursor: pointer; transition: color .2s;
          width: 100%; height: 100%;
          justify-content: center;
        }
        .avatar-placeholder:hover { color: var(--accent); }
        .avatar-placeholder svg { opacity: .5; }
        .avatar-input { display: none; }

        /* ── HERO LEFT ── */
        .hero-left {
          opacity: 0; transform: translateY(24px);
          transition: opacity .8s ease .1s, transform .8s ease .1s;
        }
        .hero-left.show { opacity: 1; transform: translateY(0); }

        .eyebrow {
          display: flex; align-items: center; gap: 12px;
          font-size: .68rem; letter-spacing: .2em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 24px;
        }
        .eyebrow::before { content: ''; width: 32px; height: 1px; background: var(--accent); }

        h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3.2rem, 7vw, 6rem);
          font-weight: 300; line-height: 1; color: var(--canvas); margin-bottom: 4px;
        }
        h1 .surname {
          display: block; font-size: clamp(1.3rem, 3vw, 2rem);
          font-weight: 300; color: var(--muted); letter-spacing: .04em;
          margin-top: 6px;
        }

        .role-line {
          margin-top: 20px; font-size: .75rem; letter-spacing: .14em;
          text-transform: uppercase; color: var(--muted);
          display: flex; align-items: center; gap: 10px;
        }
        .role-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--accent); }

        .contact-row {
          display: flex; flex-wrap: wrap; gap: 16px; margin-top: 28px;
        }
        .contact-chip {
          display: flex; align-items: center; gap: 8px;
          font-size: .75rem; color: var(--muted);
          background: var(--surface); border: 1px solid var(--border);
          padding: 6px 14px; border-radius: 100px;
          text-decoration: none; transition: border-color .2s, color .2s;
        }
        .contact-chip:hover { border-color: var(--accent); color: var(--accent); }
        .contact-chip span { font-size: .85rem; }

        .pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
        .pill {
          font-size: .68rem; letter-spacing: .1em; text-transform: uppercase;
          padding: 5px 13px; border-radius: 100px;
          border: 1px solid var(--border); color: var(--muted); background: var(--surface);
          transition: border-color .2s, color .2s; cursor: default;
        }
        .pill:hover { border-color: var(--accent); color: var(--accent); }

        /* ── HERO RIGHT (avatar + bio) ── */
        .hero-right {
          opacity: 0; transform: translateY(24px);
          transition: opacity .8s ease .3s, transform .8s ease .3s;
          display: flex; flex-direction: column; align-items: center;
        }
        .hero-right.show { opacity: 1; transform: translateY(0); }

        .bio-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 16px; padding: 24px 28px; width: 100%;
          position: relative; overflow: hidden;
        }
        .bio-card::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0;
          width: 2px; background: linear-gradient(to bottom, var(--accent), var(--accent2));
        }
        .bio-card p { font-size: .85rem; color: rgba(232,226,217,.65); line-height: 1.8; }

        /* ── SECTION WRAPPER ── */
        .section-wrap { max-width: 1100px; margin: 0 auto; padding: 0 40px; }

        /* ── SECTIONS ── */
        .section {
          padding: 80px 0; border-bottom: 1px solid var(--border);
          opacity: 0; transform: translateY(20px);
          transition: opacity .7s ease, transform .7s ease;
        }
        .section.show { opacity: 1; transform: translateY(0); }

        .sec-header {
          display: flex; align-items: flex-end; gap: 48px;
          border-bottom: 1px solid var(--border); padding-bottom: 24px; margin-bottom: 48px;
        }
        .sec-label {
          font-size: .66rem; letter-spacing: .2em; text-transform: uppercase; color: var(--accent);
          display: flex; align-items: center; gap: 10px; white-space: nowrap;
        }
        .sec-label::before { content: ''; width: 20px; height: 1px; background: var(--accent); }
        h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 300; color: var(--canvas);
        }

        /* ── CARDS ── */
        .card-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 12px; padding: 24px 28px; position: relative; overflow: hidden;
          transition: border-color .25s, transform .25s;
        }
        .card:hover { border-color: rgba(201,121,65,.35); transform: translateY(-2px); }
        .card::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(to right, var(--accent), var(--accent2));
          transform: scaleX(0); transform-origin: left; transition: transform .3s ease;
        }
        .card:hover::after { transform: scaleX(1); }
        .card-title {
          font-family: 'Cormorant Garamond', serif; font-size: 1.1rem;
          color: var(--canvas); margin-bottom: 4px;
        }
        .card-desc { font-size: .82rem; color: rgba(232,226,217,.5); line-height: 1.7; }

        /* ── WHY HIRE ── */
        .why-list { display: flex; flex-direction: column; gap: 12px; }
        .why-item {
          display: flex; gap: 16px; align-items: flex-start;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 10px; padding: 18px 22px;
          transition: border-color .2s;
        }
        .why-item:hover { border-color: rgba(201,121,65,.3); }
        .why-icon { color: var(--accent); font-size: 1rem; line-height: 1.7; flex-shrink: 0; }
        .why-text { font-size: .87rem; color: rgba(232,226,217,.65); line-height: 1.75; }

        /* ── EDU ── */
        .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
        .edu-group-label {
          font-size: .66rem; letter-spacing: .18em; text-transform: uppercase;
          color: var(--accent); display: flex; align-items: center; gap: 10px; margin-bottom: 20px;
        }
        .edu-group-label::before { content: ''; width: 14px; height: 1px; background: var(--accent); }
        .edu-card {
          background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 24px 26px;
          transition: border-color .2s;
        }
        .edu-card:hover { border-color: rgba(201,121,65,.3); }
        .edu-degree {
          font-family: 'Cormorant Garamond', serif; font-size: 1.15rem;
          color: var(--canvas); margin-bottom: 6px;
        }
        .edu-school { font-size: .8rem; color: var(--muted); }
        .edu-year {
          display: inline-block; margin-top: 14px;
          font-size: .67rem; letter-spacing: .12em; text-transform: uppercase;
          background: rgba(201,121,65,.12); color: var(--accent);
          padding: 4px 12px; border-radius: 100px;
        }

        /* ── ADDITIONAL ── */
        .add-row { display: flex; flex-wrap: wrap; gap: 12px; }
        .add-chip {
          display: flex; align-items: center; gap: 10px;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 10px; padding: 12px 18px;
          font-size: .83rem; color: rgba(232,226,217,.6);
          transition: border-color .2s;
        }
        .add-chip:hover { border-color: rgba(201,121,65,.3); }
        .add-chip::before { content: '▸'; color: var(--accent); font-size: .75rem; }

        /* ── FOOTER ── */
        footer {
          padding: 60px 0; text-align: center;
          opacity: 0; transform: translateY(16px);
          transition: opacity .7s ease, transform .7s ease;
        }
        footer.show { opacity: 1; transform: translateY(0); }
        .footer-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 300; color: var(--canvas);
          margin-bottom: 8px;
        }
        .footer-sub { font-size: .72rem; letter-spacing: .15em; text-transform: uppercase; color: var(--muted); }

        /* ── RESPONSIVE ── */
        @media (max-width: 860px) {
          .hero-inner { grid-template-columns: 1fr; gap: 40px; padding: 60px 24px; }
          .hero-right { order: -1; }
          .card-grid, .edu-grid { grid-template-columns: 1fr; }
          .section-wrap { padding: 0 24px; }
          nav { display: none; }
        }
      `}</style>

      {/* HEADER */}
      <header className={visible ? "show" : ""}>
        <div className="header-inner">
          <div className="logo">
            Ana <em>Vitória</em>
          </div>
          <nav>
            {[
              "#perfil",
              "#por-que",
              "#habilidades",
              "#formacao",
              "#adicional",
            ].map((href, i) => (
              <a key={href} href={href}>
                {
                  [
                    "Perfil",
                    "Por que me contratar",
                    "Habilidades",
                    "Formação",
                    "Adicional",
                  ][i]
                }
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="perfil" className="hero">
        <div className="hero-glow glow-1" />
        <div className="hero-glow glow-2" />
        <div className="hero-inner">
          {/* LEFT */}
          <div className={`hero-left ${visible ? "show" : ""}`}>
            <div className="eyebrow">Candidata a Primeiro Emprego</div>
            <h1>
              Ana Vitória
              <span className="surname">Farias de Freitas</span>
            </h1>
            <div className="role-line">
              <span className="role-dot" />
              Jovem Aprendiz
              <span className="role-dot" />
              Belém, Pará
            </div>

            <div className="contact-row">
              <a className="contact-chip" href="tel:+5591986276238">
                <span>📞</span> (91) 9 8627-6238
              </a>
              <a className="contact-chip" href="mailto:anavfft7@gmail.com">
                <span>✉️</span> anavfft7@gmail.com
              </a>
            </div>

            <div className="pills">
              {data.skills.map((s) => (
                <span className="pill" key={s.label}>
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT — AVATAR + BIO */}
          <div className={`hero-right ${visible ? "show" : ""}`}>
            <AvatarUpload />
            <div className="bio-card" style={{ marginTop: 8 }}>
              <p>{data.bio}</p>
            </div>
          </div>
        </div>
      </section>

      {/* POR QUE ME CONTRATAR */}
      <div className="section-wrap">
        <Section id="por-que" label="Destaque" title="Por que me contratar?">
          <div className="why-list">
            {data.whyHire.map((item, i) => (
              <div className="why-item" key={i}>
                <span className="why-icon">▸</span>
                <p className="why-text">{item}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* HABILIDADES */}
      <div className="section-wrap">
        <Section
          id="habilidades"
          label="Competências"
          title="Habilidades & Competências"
        >
          <div className="card-grid">
            {data.skills.map((s) => (
              <div className="card" key={s.label}>
                <p className="card-title">{s.label}</p>
                <p className="card-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* FORMAÇÃO */}
      <div className="section-wrap">
        <Section id="formacao" label="Formação" title="Educação & Capacitações">
          <div className="edu-grid">
            <div>
              <p className="edu-group-label">Acadêmica</p>
              {data.education.map((e) => (
                <div className="edu-card" key={e.degree}>
                  <p className="edu-degree">{e.degree}</p>
                  <p className="edu-school">
                    {e.school} — {e.location}
                  </p>
                  <span className="edu-year">{e.year}</span>
                </div>
              ))}
            </div>
            <div>
              <p className="edu-group-label">Cursos & Certificações</p>
              {data.courses.map((c) => (
                <div className="edu-card" key={c.degree}>
                  <p className="edu-degree">{c.degree}</p>
                  <p className="edu-school">
                    {c.school} — {c.location}
                  </p>
                  <span className="edu-year">{c.year}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>

      {/* INFORMAÇÕES ADICIONAIS */}
      <div className="section-wrap">
        <Section
          id="adicional"
          label="Informações"
          title="Informações Adicionais"
        >
          <div className="add-row">
            {data.additional.map((item, i) => (
              <div className="add-chip" key={i}>
                {item}
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* FOOTER */}
      <FooterSection />
    </>
  );
}

// ─── AVATAR UPLOAD ────────────────────────────────────────────────────────────
function AvatarUpload() {
  return (
    <div className="avatar-wrapper">
      <div className="avatar-ring" />
      <div className="avatar-ring-mask" />
      <div className="avatar-img">
        <img src="/vitoria.png" alt="Foto de Ana Vitória" />
      </div>
    </div>
  );
}

// ─── SECTION ──────────────────────────────────────────────────────────────────
function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`section ${visible ? "show" : ""}`}>
      <div className="sec-header">
        <span className="sec-label">{label}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function FooterSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <footer ref={ref} id="contato" className={visible ? "show" : ""}>
      <div className="section-wrap">
        <p className="footer-name">Ana Vitória Farias de Freitas</p>
        <p className="footer-sub">
          Referências disponíveis mediante solicitação · Belém, PA
        </p>
        <div
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <a
            className="contact-chip"
            href="tel:+5591986276238"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: ".75rem",
              color: "var(--muted)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "6px 16px",
              borderRadius: "100px",
              textDecoration: "none",
              transition: "all .2s",
            }}
          >
            📞 (91) 9 8627-6238
          </a>
          <a
            className="contact-chip"
            href="mailto:anavfft7@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: ".75rem",
              color: "var(--muted)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "6px 16px",
              borderRadius: "100px",
              textDecoration: "none",
              transition: "all .2s",
            }}
          >
            ✉️ anavfft7@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
