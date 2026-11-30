import { Link } from 'react-router-dom';
import { CalendarCheck, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/contact';
import './MobileFloatingBar.css';

export function MobileFloatingBar() {
  const { t } = useLanguage();
  const waHref = buildWhatsAppUrl(t.reservePage.whatsappPrefill);

  return (
    <div className="mobile-float-bar" role="region" aria-label="Quick actions">
      <Link to="/reservations" className="mobile-float-bar__btn mobile-float-bar__btn--primary">
        <CalendarCheck size={16} />
        <span>{t.common.reserveQuick}</span>
      </Link>
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className="mobile-float-bar__btn mobile-float-bar__btn--whatsapp"
      >
        <MessageCircle size={16} />
        <span>{t.common.whatsappQuick}</span>
      </a>
    </div>
  );
}
