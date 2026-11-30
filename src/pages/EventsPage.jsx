import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, CalendarDays } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { EVENT_OFFERINGS, UPCOMING_CALENDAR } from '../data/events';
import { MediaFrame } from '../components/MediaFrame';
import './EventsPage.css';

export function EventsPage() {
  const { t, pick } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  usePageMeta(t.meta.eventsTitle, t.meta.eventsDesc);

  const [sent, setSent] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: EVENT_OFFERINGS[0].id,
    guests: '20',
    date: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="events-page">
      <section className="events-hero">
        <div className="container">
          <span className="eyebrow">{t.eventsPage.eyebrow}</span>
          <h1 className="events-hero__title">{t.eventsPage.title}</h1>
          <p className="events-hero__sub">{t.eventsPage.subtitle}</p>
        </div>
      </section>

      <div className="gold-hairline" />

      {/* Upcoming Calendar Strip */}
      <section className="events-calendar" aria-labelledby="calendar-heading">
        <div className="container">
          <div className="events-calendar__head">
            <CalendarDays size={18} className="events-calendar__icon" />
            <h2 id="calendar-heading" className="events-calendar__title">
              {t.eventsPage.calendarTitle}
            </h2>
          </div>

          <div className="calendar-strip">
            {UPCOMING_CALENDAR.map((ev, idx) => (
              <motion.article
                key={ev.id}
                className="cal-card"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <div className="cal-card__date-box">
                  <span className="cal-card__day">{ev.dayLabel}</span>
                  <div className="cal-card__month-col">
                    <span>{pick(ev.monthLabel)}</span>
                    <span>{pick(ev.weekday)}</span>
                  </div>
                </div>

                <span className="mono-label cal-card__tag">{pick(ev.tag)}</span>
                <h3 className="cal-card__title">{pick(ev.title)}</h3>
                <p className="cal-card__time">{ev.time}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Large Editorial Offering Cards */}
      <section className="container events-offerings" aria-labelledby="offerings-heading">
        <h2 id="offerings-heading" className="events-offerings__title">
          {t.eventsPage.offeringsTitle}
        </h2>

        <div className="offerings-grid">
          {EVENT_OFFERINGS.map((item, idx) => (
            <motion.article
              key={item.id}
              className={`offering-card ${idx % 2 === 1 ? 'offering-card--reverse' : ''}`}
              initial={reducedMotion ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65 }}
            >
              <div className="offering-card__media">
                <MediaFrame
                  type="image"
                  filename={item.image}
                  alt={pick(item.title)}
                  caption={pick(item.title)}
                  aspect="4 / 3"
                  cursorType="view"
                />
              </div>

              <div className="offering-card__body">
                <div className="offering-card__meta">
                  <span className="mono-label offering-card__cat">{pick(item.category)}</span>
                  <span className="mono-label offering-card__cap">{pick(item.capacity)}</span>
                </div>
                <h3 className="offering-card__title">{pick(item.title)}</h3>
                <p className="offering-card__desc">{pick(item.description)}</p>
                <ul className="offering-card__highlights">
                  {pick(item.highlights).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Event Enquiry Form */}
      <section className="events-enquiry" aria-labelledby="enquiry-heading">
        <div className="container events-enquiry__grid">
          <div>
            <span className="eyebrow">PRIVATE HOSTING</span>
            <h2 id="enquiry-heading" className="events-enquiry__title">
              {t.eventsPage.enquiryTitle}
            </h2>
            <p className="events-enquiry__sub">{t.eventsPage.enquirySub}</p>
          </div>

          <div className="events-enquiry__form-wrap">
            {sent ? (
              <div className="events-enquiry__sent" role="status">
                <CheckCircle2 size={32} />
                <h3>{t.eventsPage.enquiryFields.sentTitle}</h3>
                <p>{t.eventsPage.enquiryFields.sentBody}</p>
                <button type="button" className="btn-outline" onClick={() => setSent(false)}>
                  {t.common.close}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="events-enquiry__form">
                <div className="field-group">
                  <label htmlFor="ev-name" className="field-label">{t.eventsPage.enquiryFields.name}</label>
                  <input
                    id="ev-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="ev-email" className="field-label">{t.eventsPage.enquiryFields.email}</label>
                  <input
                    id="ev-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="ev-phone" className="field-label">{t.eventsPage.enquiryFields.phone}</label>
                  <input
                    id="ev-phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="ev-type" className="field-label">{t.eventsPage.enquiryFields.eventType}</label>
                  <select
                    id="ev-type"
                    value={formState.eventType}
                    onChange={(e) => setFormState({ ...formState, eventType: e.target.value })}
                    className="field-select"
                  >
                    {EVENT_OFFERINGS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {pick(o.title)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-group">
                  <label htmlFor="ev-guests" className="field-label">{t.eventsPage.enquiryFields.guests}</label>
                  <input
                    id="ev-guests"
                    type="number"
                    min={6}
                    max={120}
                    value={formState.guests}
                    onChange={(e) => setFormState({ ...formState, guests: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="ev-date" className="field-label">{t.eventsPage.enquiryFields.date}</label>
                  <input
                    id="ev-date"
                    type="date"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    className="field-input"
                  />
                </div>
                <div className="field-group events-enquiry__full">
                  <label htmlFor="ev-notes" className="field-label">{t.eventsPage.enquiryFields.notes}</label>
                  <textarea
                    id="ev-notes"
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    className="field-textarea"
                  />
                </div>
                <div className="events-enquiry__full">
                  <button type="submit" className="btn-primary">
                    {t.eventsPage.enquiryFields.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
