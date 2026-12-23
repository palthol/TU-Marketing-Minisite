import type { AnalyticsEvent } from '@/lib/analytics';
import { captureUtmFromUrl, trackEvent } from '@/lib/analytics';

captureUtmFromUrl();

document.addEventListener(
  'click',
  (e) => {
    const anchor = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-track]');
    if (!anchor?.dataset.track) return;
    trackEvent(anchor.dataset.track as AnalyticsEvent);
  },
  { capture: true },
);

function isFormControl(el: EventTarget | null): el is HTMLElement {
  return el instanceof HTMLElement && el.matches('input, textarea, select');
}

function syncFieldFocus(target: EventTarget | null) {
  const active = isFormControl(target);
  document.body.classList.toggle('is-field-focus', active);
  if (!active) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  requestAnimationFrame(() => {
    target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  });
}

document.addEventListener('focusin', (event) => syncFieldFocus(event.target));
document.addEventListener('focusout', () => {
  requestAnimationFrame(() => {
    syncFieldFocus(document.activeElement);
  });
});
