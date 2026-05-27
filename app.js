/**
 * ══════════════════════════════════════════
 * APP.JS — Motor do Funil Método Bulhões
 * ══════════════════════════════════════════
 *
 * TRACKING: Configure os IDs abaixo para ativar analytics.
 * Se vazios, eventos são apenas logados no console.
 */

const TRACKING_CONFIG = {
  ga4_id: '',           // Ex: 'G-XXXXXXXXXX'
  meta_pixel_id: '',    // Ex: '1234567890'
  custom_webhook: '',   // Ex: 'https://hooks.zapier.com/...'
};

// ─── WEBHOOK PARA CAPTURA DE LEADS ───────────────────────
// Configure para receber os dados do popup
const LEAD_WEBHOOK = ''; // Ex: 'https://hooks.zapier.com/...' ou endpoint do CRM

// ─── TRACKING ────────────────────────────────────────────

function trackEvent(eventName, data) {
  const payload = { event: eventName, timestamp: new Date().toISOString(), ...data };
  console.log('[TRACK]', eventName, payload);

  if (TRACKING_CONFIG.ga4_id && typeof gtag === 'function') {
    gtag('event', eventName, data);
  }
  if (TRACKING_CONFIG.meta_pixel_id && typeof fbq === 'function') {
    fbq('trackCustom', eventName, data);
  }
  if (TRACKING_CONFIG.custom_webhook) {
    try {
      navigator.sendBeacon(TRACKING_CONFIG.custom_webhook, JSON.stringify(payload));
    } catch (e) { /* silently fail */ }
  }
}

// ─── TIMER ───────────────────────────────────────────────

function initTimer() {
  const timerEl = document.getElementById('timer');
  if (!timerEl) return;

  const STORAGE_KEY = 'mb_timer_end';
  let endTime = sessionStorage.getItem(STORAGE_KEY);

  if (!endTime) {
    endTime = Date.now() + (FLOW_CONFIG.TIMER_SECONDS * 1000);
    sessionStorage.setItem(STORAGE_KEY, endTime);
  } else {
    endTime = parseInt(endTime);
  }

  function updateTimer() {
    const remaining = Math.max(0, endTime - Date.now());
    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    const hEl = timerEl.querySelector('.timer-h');
    const mEl = timerEl.querySelector('.timer-m');
    const sEl = timerEl.querySelector('.timer-s');

    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
    if (sEl) sEl.textContent = String(seconds).padStart(2, '0');

    if (remaining <= 0) {
      // Reset timer when expired (perpetual)
      const newEnd = Date.now() + (FLOW_CONFIG.TIMER_SECONDS * 1000);
      sessionStorage.setItem(STORAGE_KEY, newEnd);
      endTime = newEnd;
    }
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// ─── POPUP ───────────────────────────────────────────────

function initPopup() {
  const overlay = document.getElementById('popup-overlay');
  const popup = document.getElementById('popup');
  if (!overlay || !popup) return;

  // Open popup
  document.querySelectorAll('[data-open-popup]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openPopup();
    });
  });

  // Close popup
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePopup();
  });

  const closeBtn = popup.querySelector('.popup-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closePopup);
  }

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closePopup();
    }
  });

  // Form submission
  const form = popup.querySelector('.popup-form');
  if (form) {
    form.addEventListener('submit', handleFormSubmit);
  }
}

function openPopup() {
  const overlay = document.getElementById('popup-overlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  trackEvent('popup_open', {});

  // Focus first input
  setTimeout(() => {
    const firstInput = overlay.querySelector('input');
    if (firstInput) firstInput.focus();
  }, 300);
}

function closePopup() {
  const overlay = document.getElementById('popup-overlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  trackEvent('popup_close', {});
}

function handleFormSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = form.querySelector('.popup-submit');
  const errorSummary = form.querySelector('.error-summary');

  // Clear previous errors
  form.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; el.style.display = 'none'; });
  if (errorSummary) { errorSummary.textContent = ''; errorSummary.style.display = 'none'; }

  // Validate
  const errors = [];
  const fields = FLOW_CONFIG.POPUP_FIELDS;
  const data = {};

  fields.forEach(field => {
    const input = form.querySelector(`#popup-${field.id}`);
    if (!input) return;

    let value = input.value.trim();
    data[field.id] = value;

    // Phone: clean before validating
    if (field.id === 'phone') {
      value = value.replace(/[\s\-\(\)]/g, '');
    }

    if (field.required && !value) {
      errors.push({ id: field.id, msg: `Erro: ${field.label} é obrigatório.` });
      return;
    }

    if (field.validation) {
      if (field.validation.minLength && value.length < field.validation.minLength) {
        errors.push({ id: field.id, msg: field.validation.errorMessage });
        return;
      }
      if (field.validation.pattern) {
        const regex = new RegExp(field.validation.pattern);
        // For phone, validate cleaned value
        const testValue = field.id === 'phone' ? value : data[field.id];
        if (!regex.test(testValue)) {
          errors.push({ id: field.id, msg: field.validation.errorMessage });
        }
      }
    }
  });

  if (errors.length > 0) {
    // Show error summary
    if (errorSummary) {
      errorSummary.textContent = `${errors.length} campo(s) precisam de atenção:`;
      errorSummary.style.display = 'block';
      errorSummary.focus();
    }

    // Show field errors
    errors.forEach(err => {
      const errEl = form.querySelector(`#error-${err.id}`);
      if (errEl) {
        errEl.textContent = err.msg;
        errEl.style.display = 'block';
      }
      trackEvent('field_error', { field_id: err.id, error_type: 'validation' });
    });

    return;
  }

  // Disable button
  submitBtn.disabled = true;
  submitBtn.textContent = FLOW_CONFIG.POPUP_LOADING_TEXT;
  submitBtn.classList.add('loading');

  trackEvent('funnel_complete', {
    name: data.name,
    email: data.email,
    phone: data.phone
  });

  // Send to webhook
  if (LEAD_WEBHOOK) {
    try {
      navigator.sendBeacon(LEAD_WEBHOOK, JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        source: window.location.href,
        timestamp: new Date().toISOString()
      }));
    } catch (err) {
      console.warn('[WEBHOOK] Failed:', err);
    }
  }

  // Clean phone for URL param
  const cleanPhone = data.phone.replace(/[\s\-\(\)]/g, '');

  // Build checkout URL with params
  const checkoutUrl = FLOW_CONFIG.CHECKOUT_URL
    + '?name=' + encodeURIComponent(data.name)
    + '&email=' + encodeURIComponent(data.email)
    + '&phone=' + encodeURIComponent(cleanPhone);

  // Redirect after short delay
  setTimeout(() => {
    window.location.href = checkoutUrl;
  }, 800);
}

// ─── CLEAR ERRORS ON INPUT ───────────────────────────────

function initFieldClearErrors() {
  FLOW_CONFIG.POPUP_FIELDS.forEach(field => {
    const input = document.querySelector(`#popup-${field.id}`);
    if (input) {
      input.addEventListener('input', () => {
        const errEl = document.querySelector(`#error-${field.id}`);
        if (errEl) {
          errEl.textContent = '';
          errEl.style.display = 'none';
        }
      });
    }
  });
}

// ─── PHONE MASK ──────────────────────────────────────────

function initPhoneMask() {
  const phoneInput = document.querySelector('#popup-phone');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 11) val = val.slice(0, 11);

    if (val.length > 6) {
      val = '(' + val.slice(0, 2) + ') ' + val.slice(2, 7) + '-' + val.slice(7);
    } else if (val.length > 2) {
      val = '(' + val.slice(0, 2) + ') ' + val.slice(2);
    } else if (val.length > 0) {
      val = '(' + val;
    }

    e.target.value = val;
  });
}

// ─── SMOOTH SCROLL ───────────────────────────────────────

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ─── FAQ ACCORDION ───────────────────────────────────────

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

// ─── SCROLL ANIMATIONS ──────────────────────────────────

function initScrollAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// ─── ABANDON TRACKING ────────────────────────────────────

function initAbandonTracking() {
  const startTime = Date.now();

  window.addEventListener('beforeunload', () => {
    trackEvent('funnel_abandon', {
      time_on_page: Math.round((Date.now() - startTime) / 1000),
      url: window.location.href
    });
  });
}

// ─── PAGE VIEW TRACKING ─────────────────────────────────

function trackPageView() {
  trackEvent('page_view', {
    url: window.location.href,
    referrer: document.referrer,
    timestamp: new Date().toISOString()
  });
}

// ─── INIT ────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  trackPageView();
  initTimer();
  initPopup();
  initFieldClearErrors();
  initPhoneMask();
  initSmoothScroll();
  initFAQ();
  initScrollAnimations();
  initAbandonTracking();
});
