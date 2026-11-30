import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/contact';
import './ContactPage.css';

export function ContactPage() {
  const { t } = useLanguage();
  usePageMeta(t.meta.contactTitle, t.meta.contactDesc);

  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const { lat, lng, zoom } = CONTACT_INFO.coordinates;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
  const waHref = buildWhatsAppUrl(t.reservePage.whatsappPrefill);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <span className="eyebrow">{t.contactPage.eyebrow}</span>
          <h1 className="contact-hero__title">{t.contactPage.title}</h1>
          <p className="contact-hero__sub">{t.contactPage.subtitle}</p>
        </div>
      </section>

      <div className="gold-hairline" />

      <section className="container contact-grid">
        {/* Details Column */}
        <div className="contact-details">
          <div className="contact-card">
            <span className="mono-label contact-card__label">
              <MapPin size={14} /> {t.contactPage.addressLabel}
            </span>
            <p className="contact-card__value">{CONTACT_INFO.address.line1}</p>
            <p className="contact-card__muted">{CONTACT_INFO.address.line2}</p>
          </div>

          <div className="contact-card">
            <span className="mono-label contact-card__label">
              <Clock size={14} /> {t.contactPage.hoursLabel}
            </span>
            {CONTACT_INFO.hours.map((row) => (
              <div key={row.daysKey} className="contact-hours-row">
                <strong>{t.common[row.daysKey]}</strong>
                <span>{row.time ? row.time : t.common[row.timeKey]}</span>
              </div>
            ))}
          </div>

          <div className="contact-card">
            <span className="mono-label contact-card__label">
              <Phone size={14} /> {t.contactPage.phoneLabel}
            </span>
            {CONTACT_INFO.phoneHref ? (
              <a href={CONTACT_INFO.phoneHref} className="contact-card__link">
                {CONTACT_INFO.phone}
              </a>
            ) : (
              <span className="contact-card__link">{CONTACT_INFO.phone}</span>
            )}
            <div className="contact-card__wa">
              <a href={waHref} target="_blank" rel="noreferrer" className="btn-clay">
                <MessageCircle size={15} />
                <span>{t.common.whatsappOrder}</span>
              </a>
            </div>
          </div>

          <div className="contact-card">
            <span className="mono-label contact-card__label">
              <Mail size={14} /> {t.contactPage.emailLabel}
            </span>
            <a href={`mailto:${CONTACT_INFO.email}`} className="contact-card__link">
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>

        {/* Message Form */}
        <div className="contact-form-card">
          <h2 className="contact-form-card__title">{t.contactPage.formTitle}</h2>

          {sent ? (
            <div className="contact-form-sent" role="status">
              <CheckCircle2 size={28} />
              <p>{t.contactPage.formSent}</p>
              <button type="button" className="btn-outline" onClick={() => setSent(false)}>
                {t.common.close}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="field-group">
                <label htmlFor="c-name" className="field-label">{t.contactPage.formName}</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="c-email" className="field-label">{t.contactPage.formEmail}</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="field-input"
                />
              </div>

              <div className="field-group">
                <label htmlFor="c-msg" className="field-label">{t.contactPage.formMessage}</label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="field-textarea"
                />
              </div>

              <button type="submit" className="btn-primary">
                {t.contactPage.formSubmit}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="container contact-map-section" aria-label={t.contactPage.mapLabel}>
        <span className="mono-label contact-map-label">{t.contactPage.mapLabel}</span>
        <div className="contact-map-frame">
          <iframe
            title="Angaar Kitchen & Bar Ghaziabad Location"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
