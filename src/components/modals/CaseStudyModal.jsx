import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CaseStudyModal({ project, onClose }) {
  const overlayRef = useRef(null);
  const cardRef = useRef(null);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  useEffect(() => {
    setActiveScreenIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);

    if (overlayRef.current && cardRef.current) {
      gsap.killTweensOf([overlayRef.current, cardRef.current]);
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: 'power2.out' });
      gsap.fromTo(
        cardRef.current,
        { scale: 0.94, opacity: 0, y: 18 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project?.caseStudy) return null;

  const { caseStudy } = project;
  const screens = caseStudy.screens || [];
  const currentScreen = screens[activeScreenIdx] || null;

  return (
    <div
      className="case-modal-overlay active"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="case-modal-card glass-panel" ref={cardRef}>
        <button
          type="button"
          className="offer-modal-close"
          aria-label="Fechar estudo de caso"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="case-modal-hero">
          <span className="case-modal-eyebrow">{caseStudy.eyebrow}</span>
          <h2 id="case-modal-title" className="case-modal-title">
            {caseStudy.title}
          </h2>
          <p className="case-modal-subtitle">{caseStudy.subtitle}</p>
        </div>

        {/* Interactive Real Mobile Screens Gallery */}
        {screens.length > 0 ? (
          <div className="case-screens-showcase">
            <div className="case-screens-tabs" role="tablist" aria-label="Telas reais do aplicativo">
              {screens.map((scr, idx) => (
                <button
                  key={scr.id}
                  type="button"
                  role="tab"
                  aria-selected={activeScreenIdx === idx}
                  className={`case-screen-tab${activeScreenIdx === idx ? ' active' : ''}`}
                  onClick={() => setActiveScreenIdx(idx)}
                >
                  <span>0{idx + 1}</span>
                  {scr.label}
                </button>
              ))}
            </div>

            <div className="case-screens-stage">
              <div className="case-phone-frame">
                <img
                  src={currentScreen.image}
                  alt={`${project.name} — ${currentScreen.label}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="case-screen-details">
                <span className="case-screen-badge">Tela Real em Produção • Mobile-First</span>
                <h4>{currentScreen.label}</h4>
                <p>{currentScreen.caption}</p>

                <div className="case-screen-thumbs">
                  {screens.map((scr, idx) => (
                    <button
                      key={scr.id}
                      type="button"
                      className={`case-screen-thumb${activeScreenIdx === idx ? ' active' : ''}`}
                      onClick={() => setActiveScreenIdx(idx)}
                      aria-label={`Ver tela ${scr.label}`}
                    >
                      <img src={scr.image} alt={scr.label} loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="case-modal-preview">
            <img src={project.image} alt={project.name} loading="lazy" decoding="async" />
          </div>
        )}

        <div className="case-modal-section">
          <h3>Problema Real &amp; Diagnóstico de Campo</h3>
          <p>{caseStudy.context}</p>

          <div className="case-metrics-grid">
            {caseStudy.metrics.map((m) => (
              <div key={m.label} className="case-metric-box">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="case-modal-section">
          <h3>Arquitetura da Informação &amp; Produto Mobile-First</h3>
          <div className="case-pillars-grid">
            {caseStudy.pillars.map((pillar, index) => (
              <article key={pillar.title} className="case-pillar-card">
                <span className="case-pillar-num">0{index + 1}</span>
                <h4>{pillar.title}</h4>
                <p>{pillar.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="case-modal-section">
          <h3>Competências &amp; Entregas</h3>
          <div className="case-skills-wrap">
            {caseStudy.skills.map((skill) => (
              <span key={skill} className="case-skill-chip">
                {skill}
              </span>
            ))}
          </div>
          <p className="case-academic-note">{caseStudy.academicNote}</p>
        </div>

        <div className="case-modal-actions">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary case-cta-primary"
          >
            Testar App Online (pedequat.com.br) &rarr;
          </a>

          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary case-cta-secondary"
            >
              Ver Protótipo Navegável no Figma
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
