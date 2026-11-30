import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MENU_ITEMS } from '../data/menu';

const EveningContext = createContext(null);

const TRAY_STORAGE_KEY = 'angaar_evening_tray_v1';
const DINERS_STORAGE_KEY = 'angaar_evening_diners_v1';
const RESERVATION_NOTE_KEY = 'angaar_reservation_shortlist_v1';
const QR_TABLE_SESSION_KEY = 'angaar_qr_table_v1';

export function EveningProvider({ children }) {
  const [trayItems, setTrayItems] = useState(() => {
    try {
      const raw = localStorage.getItem(TRAY_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [diners, setDiners] = useState(() => {
    try {
      const raw = localStorage.getItem(DINERS_STORAGE_KEY);
      const parsed = Number(raw);
      return parsed >= 1 && parsed <= 16 ? parsed : 2;
    } catch {
      return 2;
    }
  });

  const [trayOpen, setTrayOpen] = useState(false);
  const [keepsakeSource, setKeepsakeSource] = useState(null); // null | 'tray' | 'tasting'

  const [reservationNote, setReservationNote] = useState(() => {
    try {
      return localStorage.getItem(RESERVATION_NOTE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [tableNumber, setTableNumber] = useState(() => {
    try {
      return sessionStorage.getItem(QR_TABLE_SESSION_KEY) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TRAY_STORAGE_KEY, JSON.stringify(trayItems));
    } catch {
      // ignore storage errors
    }
  }, [trayItems]);

  useEffect(() => {
    try {
      localStorage.setItem(DINERS_STORAGE_KEY, String(diners));
    } catch {
      // ignore storage errors
    }
  }, [diners]);

  useEffect(() => {
    try {
      if (reservationNote) {
        localStorage.setItem(RESERVATION_NOTE_KEY, reservationNote);
      } else {
        localStorage.removeItem(RESERVATION_NOTE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [reservationNote]);

  const setActiveTable = (numStr) => {
    if (!numStr) {
      setTableNumber(null);
      try {
        sessionStorage.removeItem(QR_TABLE_SESSION_KEY);
      } catch {
        // ignore
      }
      return;
    }
    const cleaned = String(numStr).trim().replace(/^0+/, '') || String(numStr).trim();
    const padded = /^\d+$/.test(cleaned) ? cleaned.padStart(2, '0') : cleaned;
    setTableNumber(padded);
    try {
      sessionStorage.setItem(QR_TABLE_SESSION_KEY, padded);
    } catch {
      // ignore
    }
  };

  const addDish = (dishId) => {
    setTrayItems((prev) => {
      const existing = prev.find((i) => i.id === dishId);
      if (existing) {
        return prev.map((i) => (i.id === dishId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: dishId, qty: 1 }];
    });
  };

  const updateQty = (dishId, delta) => {
    setTrayItems((prev) =>
      prev
        .map((i) => (i.id === dishId ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeDish = (dishId) => {
    setTrayItems((prev) => prev.filter((i) => i.id !== dishId));
  };

  const clearTray = () => setTrayItems([]);

  const detailedItems = useMemo(() => {
    return trayItems
      .map((entry) => {
        const dish = MENU_ITEMS.find((m) => m.id === entry.id);
        if (!dish) return null;
        return { ...dish, qty: entry.qty };
      })
      .filter(Boolean);
  }, [trayItems]);

  const totalCount = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.qty, 0),
    [detailedItems]
  );

  const estimatedTotal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [detailedItems]
  );

  const totalKcal = useMemo(
    () => detailedItems.reduce((sum, item) => sum + (item.calories || 0) * item.qty, 0),
    [detailedItems]
  );

  const value = {
    trayItems,
    detailedItems,
    totalCount,
    estimatedTotal,
    totalKcal,
    diners,
    setDiners,
    trayOpen,
    setTrayOpen,
    addDish,
    updateQty,
    removeDish,
    clearTray,
    reservationNote,
    setReservationNote,
    tableNumber,
    setActiveTable,
    keepsakeSource,
    setKeepsakeSource,
  };

  return <EveningContext.Provider value={value}>{children}</EveningContext.Provider>;
}

export function useEvening() {
  const ctx = useContext(EveningContext);
  if (!ctx) throw new Error('useEvening must be used within EveningProvider');
  return ctx;
}
