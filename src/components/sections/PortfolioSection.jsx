import { useCallback, useEffect, useRef, useState } from 'react';
import { usePerformance } from '../../context/PerformanceContext';
import { PORTFOLIO_CASES } from '../../data/cases';
import { useInView } from '../../hooks/useInView';
import CaseStudyModal from '../modals/CaseStudyModal';

const AUTOPLAY_DELAY = 3800;

function getItemsPerView() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth > 1024) return 3;
  if (window.innerWidth > 768) return 2;
  return 1;
}

export default function PortfolioSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const { reducedMotion } = usePerformance();
  const inView = useInView(sectionRef, { rootMargin: '100px 0px', threshold: 0.05 });

  const [itemsPerView, setItemsPerView] = useState(getItemsPerView);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const featuredCase = PORTFOLIO_CASES.find((item) => item.id === 'pedequat');
  const totalCards = PORTFOLIO_CASES.length;
  const maxIndex = Math.max(0, totalCards - itemsPerView);

  // Sync items per view on resize
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const nextItems = getItemsPerView();
        setItemsPerView(nextItems);
        setCurrentIndex((prev) => Math.min(prev, Math.max(0, totalCards - nextItems)));
      }, 100);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, [totalCards]);

  // Apply GPU translate3d offset cleanly whenever index or layout changes
  const syncTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const cardWidth = track.children[0].getBoundingClientRect().width;
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;
  }, [currentIndex]);

  useEffect(() => {
    syncTransform();
  }, [syncTransform, itemsPerView]);

  // Autoplay only when section is visible, not hovered, modal closed, and motion allowed
  useEffect(() => {
    if (!inView || hovered || activeCaseStudy || reducedMotion || maxIndex === 0) return;

    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, AUTOPLAY_DELAY);

    return () => clearInterval(id);
  }, [inView, hovered, activeCaseStudy, reducedMotion, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section className="portfolio-section" id="portfolio" ref={sectionRef}>
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">Cases de Sucesso &amp; Produto Autoral</span>
          <h2 className="section-title">Nossos Projetos &amp; Portfólio</h2>
          <p className="section-subtitle">
            De sistemas mobile-first nascidos em pesquisa acadêmica a sites institucionais e plataformas de alta
            conversão — engenharia completa do UX à produção.
          </p>
        </div>

        {/* Featured Product / TCC Spotlight Card for Recruiters & Clients */}
        {featuredCase?.caseStudy && (
          <div className="featured-case-card glass-panel">
            <div className="featured-case-visual">
              <span className="featured-case-pill">Produto Próprio • TCC UFSC 2026</span>
              <img
                src={featuredCase.image}
                alt={featuredCase.name}
                loading="lazy"
                decoding="async"
                className="featured-case-img"
              />
            </div>

            <div className="featured-case-content">
              <span className="featured-case-kicker">APP DELIVERY MOBILE-FIRST • COMUNIDADES ATÉ 50K HAB.</span>
              <h3 className="featured-case-title">PedeQuat — Marketplace Comunitário</h3>
              <p className="featured-case-desc">
                Sistema web <strong>mobile-first</strong> desenvolvido a partir do meu TCC em Ciência da Informação na
                UFSC para digitalizar mercadinhos, padarias e comércios de vizinhança em municípios de pequeno porte —
                substituindo pedidos caóticos no WhatsApp por catálogo aberto, checkout em 1 tela (Pix, cartão e troco)
                e painel do lojista no celular.
              </p>

              <div className="featured-case-kpis">
                <div className="featured-kpi">
                  <strong>51</strong>
                  <span>Usuários na pesquisa</span>
                </div>
                <div className="featured-kpi">
                  <strong>9 RF + 3 RNF</strong>
                  <span>Requisitos modelados</span>
                </div>
                <div className="featured-kpi">
                  <strong>Mobile-First</strong>
                  <span>Sem download / leve</span>
                </div>
              </div>

              <div className="featured-case-tags">
                <span>UX Research</span>
                <span>Arquitetura da Informação</span>
                <span>Figma</span>
                <span>Web App Responsivo</span>
                <span>Painel Lojista + EAN</span>
              </div>

              <div className="featured-case-actions">
                <a
                  href={featuredCase.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary featured-case-btn"
                >
                  Acessar pedequat.com.br &rarr;
                </a>
                <button
                  type="button"
                  className="btn-secondary featured-case-btn"
                  onClick={() => setActiveCaseStudy(featuredCase)}
                >
                  Ver Estudo de Caso (TCC)
                </button>
              </div>
            </div>
          </div>
        )}

        <div
          className="portfolio-carousel-wrapper"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <button
            type="button"
            className="carousel-btn prev"
            id="portfolio-prev"
            aria-label="Projeto anterior"
            onClick={handlePrev}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="portfolio-carousel-container">
            <div className="portfolio-carousel-track" id="portfolio-track" ref={trackRef}>
              {PORTFOLIO_CASES.map((project) => (
                <div key={project.id} className="project-showcase-card glass-panel">
                  <div className="project-visual-wrapper">
                    <div className="project-mockup-placeholder">
                      <div className="browser-header">
                        <span className="browser-dot red" />
                        <span className="browser-dot yellow" />
                        <span className="browser-dot green" />
                      </div>
                      <div
                        className="browser-body"
                        style={{ padding: 0, overflow: 'hidden', display: 'block', width: '100%', height: '100%' }}
                      >
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          decoding="async"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'top',
                            display: 'block',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="project-showcase-info">
                    <h3>{project.name}</h3>
                    <span className="project-category">{project.category}</span>
                    <p>{project.description}</p>
                    <div className="project-card-actions">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-showcase-link"
                      >
                        {project.ctaLabel || 'Acessar Projeto'} &rarr;
                      </a>
                      {project.caseStudy && (
                        <button
                          type="button"
                          className="project-case-btn"
                          onClick={() => setActiveCaseStudy(project)}
                        >
                          Estudo de Caso
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="carousel-btn next"
            id="portfolio-next"
            aria-label="Próximo projeto"
            onClick={handleNext}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <CaseStudyModal project={activeCaseStudy} onClose={() => setActiveCaseStudy(null)} />
    </section>
  );
}
