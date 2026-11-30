import { useState } from 'react';
import { Bell, ShieldAlert, Check, X } from 'lucide-react';
import { useEvening } from '../context/EveningContext';
import { useLanguage } from '../context/LanguageContext';
import './QrTableBar.css';

export function QrTableBar() {
  const { tableNumber, setActiveTable } = useEvening();
  const { t } = useLanguage();
  const [notice, setNotice] = useState('');

  if (!tableNumber) return null;

  const triggerAction = (msg) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice((prev) => (prev === msg ? '' : prev));
    }, 3500);
  };

  return (
    <div className="qr-table-bar" role="region" aria-label={`${t.menuPage.qrTable.tablePrefix} ${tableNumber}`}>
      <div className="container qr-table-bar__inner">
        <div className="qr-table-bar__left">
          <span className="qr-table-bar__badge">
            {t.menuPage.qrTable.tablePrefix} {tableNumber}
          </span>
          {notice && (
            <span className="qr-table-bar__notice" role="status">
              <Check size={13} />
              <span>{notice}</span>
            </span>
          )}
        </div>

        <div className="qr-table-bar__actions">
          <button
            type="button"
            className="qr-table-bar__btn"
            onClick={() =>
              triggerAction(`${t.menuPage.qrTable.serverConfirmed} ${tableNumber}`)
            }
          >
            <Bell size={13} />
            <span>{t.menuPage.qrTable.callServer}</span>
          </button>

          <button
            type="button"
            className="qr-table-bar__btn qr-table-bar__btn--allergy"
            onClick={() =>
              triggerAction(`${t.menuPage.qrTable.allergyConfirmed} ${tableNumber}`)
            }
          >
            <ShieldAlert size={13} />
            <span>{t.menuPage.qrTable.allergyCheck}</span>
          </button>

          <button
            type="button"
            className="qr-table-bar__close"
            onClick={() => setActiveTable(null)}
            aria-label={t.menuPage.qrTable.dismissSession}
            title={t.menuPage.qrTable.dismissSession}
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
