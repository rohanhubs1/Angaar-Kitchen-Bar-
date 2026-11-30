import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, MessageCircle, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useEvening } from '../context/EveningContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { OCCASION_OPTIONS, SEATING_OPTIONS } from '../data/bookingsMock';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/contact';
import { buildIcsContent, createBooking, getAvailableSlots } from '../services/bookingService';
import { MagneticButton } from '../components/MagneticButton';
import './ReservationsPage.css';

function getDefaultDateISO() {
  const dt = new Date();
  // If today is Monday, advance to Tuesday by default
  if (dt.getDay() === 1) {
    dt.setDate(dt.getDate() + 1);
  }
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationsPage() {
  const { t, pick } = useLanguage();
  const { reservationNote, setReservationNote, diners } = useEvening();
  usePageMeta(t.meta.reserveTitle, t.meta.reserveDesc);

  const [step, setStep] = useState(1);
  const [date, setDate] = useState(getDefaultDateISO);
  const [guests, setGuests] = useState(diners || 2);
  const [slotsData, setSlotsData] = useState({ isClosedDay: false, slots: [] });
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0].id);
  const [seating, setSeating] = useState(SEATING_OPTIONS[0].id);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [requests, setRequests] = useState(() => reservationNote || '');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    if (reservationNote && !requests) {
      setRequests(reservationNote);
    }
  }, [reservationNote, requests]);

  useEffect(() => {
    let active = true;
    setLoadingSlots(true);
    getAvailableSlots(date).then((res) => {
      if (!active) return;
      setSlotsData(res);
      setLoadingSlots(false);
      const firstOpen = res.slots.find((s) => s.remaining >= guests);
      setSelectedSlot(firstOpen ? firstOpen.time : '');
    });
    return () => {
      active = false;
    };
  }, [date, guests]);

  const handleConfirm = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || phone.trim().length < 7 || !email.includes('@')) {
      setError(t.reservePage.validationError);
      return;
    }

    setSubmitting(true);
    const chosenSeating = SEATING_OPTIONS.find((s) => s.id === seating);
    const chosenOccasion = OCCASION_OPTIONS.find((o) => o.id === occasion);
    const slotObj = slotsData.slots.find((s) => s.time === selectedSlot);

    const res = await createBooking({
      date,
      time: selectedSlot,
      timeLabel: slotObj ? slotObj.label : selectedSlot,
      guests,
      occasion,
      occasionLabel: pick(chosenOccasion?.label),
      seating,
      seatingLabel: pick(chosenSeating?.label),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      requests: requests.trim(),
    });

    setSubmitting(false);
    if (res.ok) {
      setConfirmed(res.booking);
      setReservationNote('');
      setStep(5);
    }
  };

  const handleDownloadIcs = () => {
    if (!confirmed) return;
    const ics = buildIcsContent(
      confirmed,
      CONTACT_INFO.brandName,
      `${CONTACT_INFO.address.line1}, ${CONTACT_INFO.address.line2}`
    );
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Angaar-${confirmed.bookingRef}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const buildGoogleCalUrl = () => {
    if (!confirmed) return '#';
    const [y, m, d] = confirmed.date.split('-').map(Number);
    const [hh, mm] = confirmed.time.split(':').map(Number);
    const start = new Date(y, m - 1, d, hh, mm);
    const end = new Date(start.getTime() + 90 * 60 * 1000);
    const fmt = (dt) => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${CONTACT_INFO.brandName} — Table for ${confirmed.guests}`,
      dates: `${fmt(start)}/${fmt(end)}`,
      details: `Reservation Ref: ${confirmed.bookingRef} | ${confirmed.seatingLabel}`,
      location: `${CONTACT_INFO.address.line1}, ${CONTACT_INFO.address.line2}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const waHref = buildWhatsAppUrl(t.reservePage.whatsappPrefill);

  const progressPercent = ((step - 1) / 4) * 100;

  return (
    <div className="reserve-page">
      <section className="reserve-hero">
        <div className="container">
          <span className="eyebrow">{t.reservePage.eyebrow}</span>
          <h1 className="reserve-hero__title">{t.reservePage.title}</h1>
          <p className="reserve-hero__sub">{t.reservePage.subtitle}</p>
        </div>
      </section>

      <div className="gold-hairline" />

      <section className="container reserve-layout">
        {/* Multi-Step Booking Card */}
        <div className="reserve-card">
          {/* Progress Line */}
          <div className="reserve-progress">
            <div className="reserve-progress__track">
              <div
                className="reserve-progress__fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="reserve-progress__steps">
              {t.reservePage.steps.map((label, idx) => {
                const sNum = idx + 1;
                return (
                  <div
                    key={label}
                    className={`reserve-progress__step ${
                      step === sNum ? 'is-current' : step > sNum ? 'is-done' : ''
                    }`}
                  >
                    <span className="reserve-progress__num">0{sNum}</span>
                    <span className="reserve-progress__label">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1: DATE */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="reserve-step"
              >
                <h2 className="reserve-step__title">{t.reservePage.step1Title}</h2>
                <div className="field-group reserve-date-group">
                  <label htmlFor="res-date" className="field-label">
                    <Calendar size={13} /> {t.reservePage.steps[0]}
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    min={getDefaultDateISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="field-input"
                  />
                </div>
                {slotsData.isClosedDay && (
                  <p className="reserve-notice">{t.reservePage.mondayNotice}</p>
                )}

                <div className="reserve-step__nav">
                  <span />
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={slotsData.isClosedDay}
                    onClick={() => setStep(2)}
                  >
                    {t.reservePage.nextBtn}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: TIME & GUESTS */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="reserve-step"
              >
                <h2 className="reserve-step__title">{t.reservePage.step2Title}</h2>

                <div className="reserve-guests">
                  <span className="field-label">
                    <Users size={13} /> {t.reservePage.guestsLabel}
                  </span>
                  <div className="reserve-guests__pills">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`pill-btn ${guests === count ? 'is-active' : ''}`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="reserve-slots">
                  <span className="field-label">
                    <Clock size={13} /> {t.reservePage.steps[1]}
                  </span>
                  {loadingSlots ? (
                    <p className="reserve-loading">{t.reservePage.slotsLoading}</p>
                  ) : (
                    <div className="reserve-slots__grid">
                      {slotsData.slots.map((slot) => {
                        const available = slot.remaining >= guests;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!available}
                            onClick={() => setSelectedSlot(slot.time)}
                            className={`slot-btn ${selectedSlot === slot.time ? 'is-active' : ''}`}
                          >
                            <span className="slot-btn__time">{slot.label}</span>
                            <span className="slot-btn__meta">
                              {available
                                ? `${slot.remaining} ${t.reservePage.seatsLeft}`
                                : t.reservePage.fullLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="reserve-step__nav">
                  <button type="button" className="btn-outline" onClick={() => setStep(1)}>
                    {t.reservePage.backBtn}
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={!selectedSlot}
                    onClick={() => setStep(3)}
                  >
                    {t.reservePage.nextBtn}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: OCCASION & SEATING */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="reserve-step"
              >
                <h2 className="reserve-step__title">{t.reservePage.step3Title}</h2>

                <div className="reserve-choice-block">
                  <span className="field-label">{t.reservePage.occasionLabel}</span>
                  <div className="choice-grid">
                    {OCCASION_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOccasion(opt.id)}
                        className={`choice-card ${occasion === opt.id ? 'is-active' : ''}`}
                      >
                        {pick(opt.label)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="reserve-choice-block">
                  <span className="field-label">{t.reservePage.seatingLabel}</span>
                  <div className="choice-grid">
                    {SEATING_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSeating(opt.id)}
                        className={`choice-card ${seating === opt.id ? 'is-active' : ''}`}
                      >
                        {pick(opt.label)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="reserve-step__nav">
                  <button type="button" className="btn-outline" onClick={() => setStep(2)}>
                    {t.reservePage.backBtn}
                  </button>
                  <button type="button" className="btn-primary" onClick={() => setStep(4)}>
                    {t.reservePage.nextBtn}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: GUEST DETAILS */}
            {step === 4 && (
              <motion.form
                key="step4"
                onSubmit={handleConfirm}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3 }}
                className="reserve-step"
              >
                <h2 className="reserve-step__title">{t.reservePage.step4Title}</h2>

                <div className="reserve-form-grid">
                  <div className="field-group">
                    <label htmlFor="guest-name" className="field-label">{t.reservePage.nameLabel}</label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.reservePage.namePlaceholder}
                      className="field-input"
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="guest-phone" className="field-label">{t.reservePage.phoneLabel}</label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t.reservePage.phonePlaceholder}
                      className="field-input"
                    />
                  </div>

                  <div className="field-group reserve-form-grid--full">
                    <label htmlFor="guest-email" className="field-label">{t.reservePage.emailLabel}</label>
                    <input
                      id="guest-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.reservePage.emailPlaceholder}
                      className="field-input"
                    />
                  </div>

                  <div className="field-group reserve-form-grid--full">
                    <label htmlFor="guest-req" className="field-label">{t.reservePage.requestsLabel}</label>
                    <textarea
                      id="guest-req"
                      rows={3}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      placeholder={t.reservePage.requestsPlaceholder}
                      className="field-textarea"
                    />
                  </div>
                </div>

                {error && <p className="reserve-error" role="alert">{error}</p>}

                <div className="reserve-step__nav">
                  <button type="button" className="btn-outline" onClick={() => setStep(3)}>
                    {t.reservePage.backBtn}
                  </button>
                  <button type="submit" className="btn-primary" disabled={submitting}>
                    {submitting ? t.reservePage.submittingBtn : t.reservePage.confirmBtn}
                  </button>
                </div>
              </motion.form>
            )}

            {/* STEP 5: CONFIRMATION */}
            {step === 5 && confirmed && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="reserve-confirmed"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                  className="reserve-confirmed__icon"
                >
                  <CheckCircle2 size={46} strokeWidth={1.5} />
                </motion.div>

                <span className="eyebrow">{t.reservePage.confirmedTag}</span>
                <h2 className="reserve-confirmed__title">{t.reservePage.confirmedTitle}</h2>

                <div className="reserve-confirmed__summary">
                  <div>
                    <span className="field-label">{t.reservePage.confirmedRef}</span>
                    <strong className="reserve-confirmed__ref">{confirmed.bookingRef}</strong>
                  </div>
                  <div>
                    <span className="field-label">{t.reservePage.steps[0]} &amp; {t.reservePage.steps[1]}</span>
                    <strong>{confirmed.date} · {confirmed.timeLabel} ({confirmed.guests} {t.reservePage.guestsSuffix})</strong>
                  </div>
                  <div>
                    <span className="field-label">{t.reservePage.seatingLabel}</span>
                    <strong>{confirmed.seatingLabel}</strong>
                  </div>
                </div>

                <div className="reserve-confirmed__actions">
                  <button type="button" onClick={handleDownloadIcs} className="btn-primary">
                    {t.reservePage.addCalendarIcs}
                  </button>
                  <a
                    href={buildGoogleCalUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                  >
                    {t.reservePage.addCalendarGoogle}
                  </a>
                </div>

                <button
                  type="button"
                  className="reserve-reset-link"
                  onClick={() => {
                    setConfirmed(null);
                    setStep(1);
                  }}
                >
                  {t.reservePage.bookAnother}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* WhatsApp Side Panel */}
        <aside className="reserve-whatsapp-card">
          <span className="eyebrow">WHATSAPP DESK</span>
          <h3 className="reserve-whatsapp-card__title">{t.reservePage.whatsappTitle}</h3>
          <p className="reserve-whatsapp-card__desc">{t.reservePage.whatsappDesc}</p>
          <MagneticButton>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn-clay"
            >
              <MessageCircle size={16} />
              <span>{t.common.whatsappOrder}</span>
            </a>
          </MagneticButton>
        </aside>
      </section>
    </div>
  );
}
