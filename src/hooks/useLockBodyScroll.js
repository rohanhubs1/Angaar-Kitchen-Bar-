import { useEffect } from 'react';

let activeLocks = 0;
let listenersAttached = false;
let lastTouchY = 0;

function findScrollableAncestor(target) {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const { overflowY } = window.getComputedStyle(el);
    if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 1) {
      return el;
    }
    el = el.parentElement;
  }
  return null;
}

function shouldPreventScroll(target, deltaY) {
  const scroller = findScrollableAncestor(target);
  if (!scroller) return true;
  if (deltaY === 0) return false;
  const atTop = scroller.scrollTop <= 0;
  const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
  return (deltaY < 0 && atTop) || (deltaY > 0 && atBottom);
}

function onWheelLocked(e) {
  if (e.ctrlKey) return;
  if (shouldPreventScroll(e.target, e.deltaY)) {
    e.preventDefault();
  }
}

function onTouchStartLocked(e) {
  if (e.touches.length === 1) {
    lastTouchY = e.touches[0].clientY;
  }
}

function onTouchMoveLocked(e) {
  if (e.touches.length !== 1) return;
  const currentY = e.touches[0].clientY;
  const deltaY = lastTouchY - currentY;
  lastTouchY = currentY;
  if (shouldPreventScroll(e.target, deltaY)) {
    e.preventDefault();
  }
}

function syncScrollLock() {
  const locked = activeLocks > 0;
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  document.body.style.overflow = locked ? 'hidden' : '';
  window.__angaarScrollLocked = locked;
  window.dispatchEvent(new CustomEvent('angaar:scroll-lock', { detail: { locked } }));

  if (locked && !listenersAttached) {
    window.addEventListener('wheel', onWheelLocked, { passive: false });
    window.addEventListener('touchstart', onTouchStartLocked, { passive: true });
    window.addEventListener('touchmove', onTouchMoveLocked, { passive: false });
    listenersAttached = true;
  } else if (!locked && listenersAttached) {
    window.removeEventListener('wheel', onWheelLocked);
    window.removeEventListener('touchstart', onTouchStartLocked);
    window.removeEventListener('touchmove', onTouchMoveLocked);
    listenersAttached = false;
  }
}

export function useLockBodyScroll(isLocked) {
  useEffect(() => {
    if (!isLocked) return undefined;
    activeLocks += 1;
    syncScrollLock();

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      syncScrollLock();
    };
  }, [isLocked]);
}
