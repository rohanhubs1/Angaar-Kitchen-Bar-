import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/contact';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BrandCrest } from './BrandCrest';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const { t } = useLanguage();
  const location = useLocation();
  const wordmarkRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !wordmarkRef.current) return undefined;

    let ctx;
    const timer = setTimeout(() => {
      if (!wordmarkRef.current) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          wordmarkRef.current,
          { opacity: 0.28, scale: 0.96 },
          {
            opacity: 0.8,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: 'top 98%',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });
      ScrollTrigger.refresh();
    }, 650);

    return () => {
      clearTimeout(timer);
      if (ctx) ctx.revert();
    };
  }, [reducedMotion, location.pathname]);

  return (
    <footer className="site-footer">
      <div className="gold-hairline" />
      <div className="container site-footer__grid">
        <div className="site-footer__col">
          <h3 className="site-footer__heading">{t.footer.visitHeading}</h3>
          <p className="site-footer__text">{CONTACT_INFO.address.line1}</p>
          <p className="site-footer__text">{CONTACT_INFO.address.line2}</p>
          <p className="site-footer__muted">{CONTACT_INFO.address.landmark}</p>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">{t.footer.hoursHeading}</h3>
          {CONTACT_INFO.hours.map((row) => (
            <div key={row.daysKey} className="site-footer__hours-row">
              <span>{t.common[row.daysKey]}</span>
              <span className="site-footer__muted">
                {row.time ? row.time : t.common[row.timeKey]}
              </span>
            </div>
          ))}
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">{t.footer.exploreHeading}</h3>
          <ul className="site-footer__links">
            <li><Link to="/menu">{t.nav.menu}</Link></li>
            <li><Link to="/reservations">{t.nav.reserveBtn}</Link></li>
            <li><Link to="/story">{t.nav.story}</Link></li>
            <li><Link to="/events">{t.nav.events}</Link></li>
            <li><Link to="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__heading">{t.footer.socialHeading}</h3>
          <ul className="site-footer__links">
            <li>
              {CONTACT_INFO.phoneHref ? (
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phone}</a>
              ) : (
                <span>{CONTACT_INFO.phone}</span>
              )}
            </li>
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </li>
            {CONTACT_INFO.socials.map((soc) => (
              <li key={soc.label}>
                <a href={soc.url} target="_blank" rel="noreferrer">
                  {soc.label} · {soc.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container site-footer__wordmark-wrap" aria-hidden="true">
        <div className="site-footer__crest-seal">
          <BrandCrest variant="medallion" size={64} />
        </div>
        <div ref={wordmarkRef} className="site-footer__wordmark">
          {CONTACT_INFO.shortName}
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
