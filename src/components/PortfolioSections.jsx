import React from "react";
import { profile, projects, credentials } from "../data/academic";

const BASE = import.meta.env.BASE_URL;
export const AI_RESUME = `${BASE}David_Adeshina_AI_Resume.pdf`;

const sectionStyle = { position: "relative", maxWidth: "1180px", margin: "0 auto", padding: "0 32px 120px", scrollMarginTop: "70px" };
const h2Style = { fontSize: "clamp(30px,3.7vw,48px)", letterSpacing: "-0.03em", maxWidth: "20ch", margin: "0 0 20px", textWrap: "pretty" };
const cardStyle = { position: "relative", padding: "22px", borderRadius: "var(--radius-md)", background: "var(--color-surface)", boxShadow: "var(--shadow-sm)", overflow: "hidden" };
const smallCaps = { fontSize: "11px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--color-accent-300)" };
const muted = { color: "var(--color-neutral-500)" };

function Eyebrow({ children }) {
  return (
    <div data-reveal="" style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
      <span style={{ width: "28px", height: "2px", background: "var(--color-accent)" }}></span>
      <span style={{ fontSize: "11.5px", letterSpacing: ".16em", textTransform: "uppercase", color: "var(--color-accent-300)" }}>{children}</span>
    </div>
  );
}

function Glow() {
  return <span data-glow="" style={{ position: "absolute", inset: 0, opacity: 0, transition: "opacity .3s ease", pointerEvents: "none" }}></span>;
}

/* ── Profile: summary / bio ─────────────────────────────────────────── */
export function AboutSection() {
  return (
    <section data-pad="" id="about" style={{ ...sectionStyle, paddingTop: "120px" }}>
      <Eyebrow>About me</Eyebrow>
      <h2 data-reveal="" data-delay="0.06" style={h2Style}>Production engineer, now building with AI.</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "clamp(28px,5vw,56px)", alignItems: "start", marginTop: "36px" }}>
        <div>
          {profile.photo && (
            <img data-reveal="" src={`${BASE}${profile.photo}`} alt="David Adeshina" width="120" height="120" style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover", marginBottom: "24px", boxShadow: "0 0 0 1px var(--color-divider)" }} />
          )}
          {profile.bio.map((p, i) => (
            <p key={i} data-reveal="" data-delay={0.08 + i * 0.05} style={{ fontSize: "16px", lineHeight: "1.72", margin: "0 0 18px", color: "var(--color-neutral-300)", maxWidth: "62ch", textWrap: "pretty" }}>{p}</p>
          ))}
          <div data-reveal="" data-delay="0.2" style={{ marginTop: "26px", padding: "18px 20px", borderLeft: "2px solid var(--color-accent)", background: "color-mix(in srgb, var(--color-accent) 7%, transparent)", borderRadius: "0 var(--radius-md) var(--radius-md) 0" }}>
            <div style={{ ...smallCaps, marginBottom: "6px" }}>Career goal</div>
            <div style={{ fontSize: "15.5px", lineHeight: "1.6", color: "var(--color-text)" }}>{profile.goal}</div>
          </div>
        </div>

        <div data-reveal="" data-delay="0.12" style={{ ...cardStyle, padding: "8px 22px" }}>
          {profile.facts.map((f, i) => (
            <div key={f.label} style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 0", borderTop: i ? "1px solid var(--color-divider)" : "none" }}>
              <i className={`ph ${f.icon}`} style={{ fontSize: "19px", color: "var(--color-accent)", marginTop: "2px" }}></i>
              <div>
                <div style={{ fontSize: "11.5px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--color-neutral-600)" }}>{f.label}</div>
                <div style={{ marginTop: "3px", fontSize: "15px" }}>{f.value}</div>
              </div>
            </div>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", padding: "16px 0 18px", borderTop: "1px solid var(--color-divider)" }}>
            <a className="btn btn-primary" href="#resume" style={{ padding: "9px 16px", fontSize: "14px" }}>Résumé<i className="ph ph-arrow-down" style={{ fontSize: "14px" }}></i></a>
            <a className="btn btn-secondary" href="#projects" style={{ padding: "9px 16px", fontSize: "14px" }}>AI projects</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Skills (résumé) ────────────────────────────────────────────────── */
const aiSkills = [
  { title: "Machine learning", items: ["scikit-learn", "Random Forest", "Decision Trees", "Logistic Regression", "SVM", "LightGBM", "GridSearchCV", "RandomizedSearchCV"] },
  { title: "Data", items: ["Python", "pandas", "NumPy", "SQL / PostgreSQL", "Data cleaning", "Imputation", "Feature selection"] },
  { title: "Evaluation & communication", items: ["Cross-validation", "ROC-AUC / F1", "Bootstrap CIs", "Feature importance", "matplotlib", "seaborn", "KPI reporting"] },
  { title: "Data collection", items: ["BeautifulSoup", "Selenium", "REST APIs", "Open data"] },
  { title: "Generative AI", items: ["Claude / Claude Code", "Prompt engineering", "AI-assisted testing & review"] },
  { title: "Engineering", items: ["Git / GitHub", "CI/CD", "Clean Architecture", "Secure auth & RBAC", "Agile"] },
];

export function ResumeSection() {
  return (
    <section data-pad="" id="resume" style={sectionStyle}>
      <Eyebrow>Skills &amp; résumé</Eyebrow>
      <div data-reveal="" data-delay="0.06" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px", marginBottom: "40px" }}>
        <h2 style={{ ...h2Style, margin: 0 }}>What I bring to an AI team.</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <a className="btn btn-primary" data-magnet="" href={AI_RESUME} target="_blank" rel="noopener noreferrer" style={{ padding: "10px 18px", fontSize: "14.5px" }}><i className="ph ph-file-pdf" style={{ fontSize: "15px" }}></i>View résumé (PDF)</a>
          <a className="btn btn-secondary" href={AI_RESUME} download style={{ padding: "10px 18px", fontSize: "14.5px" }}><i className="ph ph-download-simple" style={{ fontSize: "15px" }}></i>Download</a>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: "14px" }}>
        {aiSkills.map((g, i) => (
          <div key={g.title} data-reveal="" data-delay={i * 0.05} data-tilt="6" style={{ ...cardStyle, padding: "20px" }}>
            <Glow />
            <div style={{ ...smallCaps, marginBottom: "12px" }}>{g.title}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {g.items.map((t) => <span key={t} className="tag tag-neutral">{t}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div data-reveal="" data-resume-embed="" style={{ marginTop: "28px", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)", background: "var(--color-surface)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "11px 14px", borderBottom: "1px solid var(--color-divider)" }}>
          <i className="ph ph-file-pdf" style={{ color: "var(--color-accent)" }}></i>
          <span style={{ fontSize: "12px", letterSpacing: ".06em", ...muted, fontFamily: "ui-monospace,SFMono-Regular,Menlo,monospace" }}>David_Adeshina_AI_Resume.pdf</span>
        </div>
        <iframe title="David Adeshina résumé" src={`${AI_RESUME}#view=FitH`} loading="lazy" style={{ display: "block", width: "100%", height: "min(80svh, 900px)", border: 0, background: "#fff" }}></iframe>
      </div>
    </section>
  );
}

/* ── Work samples: academic AI projects ─────────────────────────────── */
export function ProjectsSection() {
  return (
    <section data-pad="" id="projects" style={sectionStyle}>
      <Eyebrow>Work samples · Academic</Eyebrow>
      <div data-reveal="" data-delay="0.06" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px", marginBottom: "44px" }}>
        <h2 style={{ ...h2Style, margin: 0, maxWidth: "18ch" }}>Machine learning projects.</h2>
        <p style={{ margin: 0, maxWidth: "44ch", fontSize: "15px", lineHeight: "1.65", ...muted }}>Coursework from the Applied A.I. Solutions Development program. Every figure below comes from the saved results of the work.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: "18px" }}>
        {projects.map((p, i) => (
          <article key={p.slug} data-reveal="" data-delay={(i % 2) * 0.07} style={{ ...cardStyle, padding: "26px", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px", ...smallCaps }}>
              <span>{p.course}</span>
              <span style={{ color: "var(--color-neutral-600)" }}>{p.date}</span>
            </div>
            <h3 style={{ margin: "12px 0 6px", fontSize: "22px", letterSpacing: "-0.02em" }}>{p.title}</h3>
            <div style={{ fontSize: "13px", color: "var(--color-neutral-600)" }}>{p.team}</div>
            <p style={{ margin: "14px 0 0", fontSize: "14.5px", lineHeight: "1.62", color: "var(--color-neutral-300)" }}>{p.summary}</p>

            <div style={{ display: "grid", gridTemplateColumns: `repeat(${p.metrics.length}, 1fr)`, gap: "10px", margin: "20px 0" }}>
              {p.metrics.map((m) => (
                <div key={m.label} style={{ padding: "12px", borderRadius: "var(--radius-sm)", background: "color-mix(in srgb, var(--color-accent) 8%, transparent)" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(17px,1.8vw,21px)", letterSpacing: "-0.02em", color: "var(--color-neutral-100)" }}>{m.value}</div>
                  <div style={{ marginTop: "4px", fontSize: "11.5px", lineHeight: "1.35", color: "var(--color-neutral-500)" }}>{m.label}</div>
                </div>
              ))}
            </div>

            <ul style={{ margin: "0 0 18px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
              {p.did.map((d) => (
                <li key={d} style={{ position: "relative", paddingLeft: "18px", fontSize: "14px", lineHeight: "1.58", color: "var(--color-neutral-400)" }}>
                  <span style={{ position: "absolute", left: 0, top: "9px", width: "5px", height: "1px", background: "var(--color-accent)" }}></span>{d}
                </li>
              ))}
            </ul>

            <div style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {p.tags.map((t) => <span key={t} className="tag tag-outline">{t}</span>)}
              </div>
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13.5px", textDecoration: "none" }}>
                  <i className="ph ph-github-logo"></i>View code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div data-reveal="" style={{ marginTop: "22px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", fontSize: "14.5px", ...muted }}>
        <i className="ph ph-github-logo" style={{ fontSize: "18px", color: "var(--color-accent)" }}></i>
        More code on GitHub:
        <a href="https://github.com/DarkShadow77" target="_blank" rel="noopener noreferrer">github.com/DarkShadow77</a>
      </div>
    </section>
  );
}

/* ── Education & acknowledgements: documents ────────────────────────── */
function DocRow({ icon, title, sub, file, verify }) {
  return (
    <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 0", borderTop: "1px solid var(--color-divider)" }}>
      <i className={`ph ${icon}`} style={{ fontSize: "19px", color: "var(--color-accent)", marginTop: "2px" }}></i>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--font-heading)", fontSize: "15px" }}>{title}</div>
        {sub && <div style={{ fontSize: "12.5px", color: "var(--color-neutral-600)", marginTop: "3px", overflowWrap: "anywhere" }}>{sub}</div>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", whiteSpace: "nowrap" }}>
        {file && <a href={`${BASE}${file}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", textDecoration: "none" }}>View PDF <i className="ph ph-arrow-up-right"></i></a>}
        {verify && <a href={verify} target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", textDecoration: "none" }}>Verify <i className="ph ph-arrow-up-right"></i></a>}
        {!file && !verify && <span style={{ fontSize: "12px", color: "var(--color-neutral-600)" }}>Available on request</span>}
      </div>
    </div>
  );
}

function DocGroup({ title, children, delay = 0 }) {
  return (
    <div data-reveal="" data-delay={delay} style={{ ...cardStyle, padding: "20px 22px 6px" }}>
      <div style={{ ...smallCaps, marginBottom: "10px" }}>{title}</div>
      {children}
    </div>
  );
}

export function CredentialsDocs() {
  const { diplomas, certificates, transcripts, awards, letters } = credentials;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: "14px", marginTop: "14px" }}>
      <DocGroup title="Diplomas & degrees">
        {diplomas.map((d) => <DocRow key={d.title} icon="ph-scroll" title={d.title} sub={`${d.issuer} · ${d.date}`} file={d.file} verify={d.verify} />)}
      </DocGroup>
      <DocGroup title="Certificates" delay={0.05}>
        {certificates.map((c) => <DocRow key={c.id} icon="ph-certificate" title={c.title} sub={`${c.issuer} · ${c.id}`} file={c.file} verify={c.verify} />)}
      </DocGroup>
      <DocGroup title="Academic transcripts" delay={0.1}>
        {transcripts.map((t) => <DocRow key={t.title} icon="ph-file-text" title={t.title} sub={t.issuer} file={t.file} />)}
      </DocGroup>
      {(awards.length > 0 || letters.length > 0) && (
        <DocGroup title={letters.length ? "Awards & recommendations" : "Academic awards"} delay={0.15}>
          {awards.map((a) => <DocRow key={a.title} icon="ph-trophy" title={a.title} sub={a.sub} file={a.file} />)}
          {letters.map((l) => <DocRow key={l.title} icon="ph-envelope-open" title={l.title} sub={l.sub} file={l.file} />)}
        </DocGroup>
      )}
    </div>
  );
}
