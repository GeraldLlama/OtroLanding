/**
 * Event Flyer: Bold Minimal with Organic Pattern
 * Vanilla JavaScript ES6+
 * Lightweight, accessible, zero external dependencies
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Centralized Event Configuration
  const eventConfig = {
    title: 'Creative Gathering 2026',
    description: 'Ideas that bring people together. Design & Innovation Summit.',
    year: '2026',
    startDate: '2026-09-20T09:00:00',
    endDate: '2026-09-20T19:00:00',
    location: 'Lima, Perú',
    organizer: 'Studio Forma & Kinetic Labs'
  };

  // 2. DOM Element Selectors
  const btnRegister = document.getElementById('btn-register');
  const btnCalendar = document.getElementById('btn-calendar');
  const modal = document.getElementById('modal-registration');
  const modalClose = document.getElementById('modal-close');
  const modalCancel = document.getElementById('modal-cancel');
  const registrationForm = document.getElementById('registration-form');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  let previousActiveElement = null;
  let toastTimeout = null;

  // 3. Accessible Modal Controller
  function openModal() {
    if (!modal) return;
    previousActiveElement = document.activeElement;
    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Auto-focus first input after transition
    const firstInput = modal.querySelector('input, button');
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 50);
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Restore focus to triggering button
    if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus();
    }
  }

  // Keyboard navigation & trap focus inside modal
  function handleKeyDown(e) {
    if (!modal || !modal.classList.contains('is-active')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusables = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusables.length === 0) return;

      const firstFocusable = focusables[0];
      const lastFocusable = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  }

  // 4. Toast Notification Utility
  function showToast(message, duration = 3500) {
    if (!toast || !toastMessage) return;

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    toastMessage.textContent = message;
    toast.classList.add('is-visible');

    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, duration);
  }

  // 5. ICS Calendar Generator
  function generateIcsFile() {
    const startIso = '20260920T140000Z'; // 09:00 UTC-5
    const endIso = '20260921T000000Z';   // 19:00 UTC-5

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Creative Gathering//Event Landing//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `SUMMARY:${eventConfig.title}`,
      `DESCRIPTION:${eventConfig.description}`,
      `LOCATION:${eventConfig.location}`,
      `DTSTART:${startIso}`,
      `DTEND:${endIso}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'creative-gathering-2026.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(link.href);

    showToast('Event added to your calendar file (.ics)!');
  }

  // 6. Event Listeners
  if (btnRegister) {
    btnRegister.addEventListener('click', openModal);
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalCancel) {
    modalCancel.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', handleKeyDown);

  if (btnCalendar) {
    btnCalendar.addEventListener('click', () => {
      generateIcsFile();
    });
  }

  if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('user-name');
      const emailInput = document.getElementById('user-email');

      if (!nameInput.value.trim() || !emailInput.value.trim()) {
        showToast('Please fill in your name and email.');
        return;
      }

      const userName = nameInput.value.trim();
      closeModal();
      registrationForm.reset();
      showToast(`Thank you, ${userName}! You're registered for early access.`);
    });
  }
});
