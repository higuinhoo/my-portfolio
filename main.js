/**
 * main.js - Integração técnica do portfólio estático
 * Lastro (Sites - Integração Estática)
 *
 * Contratos de seletores preservados:
 * - Botão toggle: .menu-icon
 * - Overlay do menu: .menu-overlay
 * - Container dos links: .mobile-menu
 * - Estados: .open (overlay), .active (botão/reveal), .no-scroll (body)
 * - Breakpoint mobile/tablet: <= 860px (desktop >= 861px)
 */

(() => {
  const btn = document.querySelector('.menu-icon');
  const menuOverlay = document.querySelector('.menu-overlay');
  const header = document.querySelector('header');
  const body = document.body;

  if (!btn || !menuOverlay) {
    return;
  }

  const mobileMenuLinks = Array.from(menuOverlay.querySelectorAll('.mobile-menu a'));
  const desktopMediaQuery = window.matchMedia('(max-width: 860px)');

  const isMenuOpen = () => menuOverlay.classList.contains('open');

  const setInert = (element, isInert) => {
    if (!element) return;
    if (isInert) {
      element.setAttribute('inert', '');
      try {
        element.inert = true;
      } catch (_) {}
    } else {
      element.removeAttribute('inert');
      try {
        element.inert = false;
      } catch (_) {}
    }
  };

  /**
   * Identifica elementos irmãos do header e do overlay no body (ex: main, footer, seções)
   * para aplicar inert apenas aos conteúdos secundários enquanto o menu estiver aberto.
   * Não aplica inert ao header (onde está o botão de toggle) nem ao body (ancestor).
   */
  const getOutsideSiblings = () => {
    return Array.from(document.body.children).filter((el) => {
      return (
        el !== menuOverlay &&
        el !== header &&
        el.tagName !== 'SCRIPT' &&
        el.tagName !== 'STYLE'
      );
    });
  };

  const getFocusableInMenu = () => {
    return Array.from(
      menuOverlay.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  };

  let focusRafId = null;

  const cancelFocusSchedule = () => {
    if (focusRafId !== null) {
      cancelAnimationFrame(focusRafId);
      focusRafId = null;
    }
  };

  const scheduleFocusOnOpen = () => {
    cancelFocusSchedule();
    let attempts = 0;
    const maxAttempts = 15;

    const tryFocus = () => {
      focusRafId = null;
      if (!isMenuOpen()) return;

      const focusable = getFocusableInMenu();
      if (focusable.length > 0) {
        const first = focusable[0];
        first.focus({ preventScroll: true });
        if (document.activeElement === first) {
          return;
        }
      }

      attempts += 1;
      if (attempts < maxAttempts && isMenuOpen()) {
        focusRafId = requestAnimationFrame(tryFocus);
      }
    };

    // Tentativa inicial imediata
    tryFocus();

    // Agendamento após render (double requestAnimationFrame com verificação contínua enquanto aberto)
    if (isMenuOpen() && document.activeElement !== getFocusableInMenu()[0]) {
      focusRafId = requestAnimationFrame(() => {
        if (!isMenuOpen()) return;
        focusRafId = requestAnimationFrame(tryFocus);
      });
    }
  };

  const openMobileMenu = () => {
    btn.classList.add('active');
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-label', 'Fechar menu');

    menuOverlay.classList.add('open');
    menuOverlay.setAttribute('aria-hidden', 'false');
    setInert(menuOverlay, false);

    body.classList.add('no-scroll');

    // Aplica inert aos irmãos (main, footer, seções), preservando o header
    getOutsideSiblings().forEach((sibling) => setInert(sibling, true));

    // Agenda foco após render (double rAF / verificação com preventScroll: true)
    scheduleFocusOnOpen();
  };

  const closeMobileMenu = ({ restoreFocus = true } = {}) => {
    cancelFocusSchedule();

    btn.classList.remove('active');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');

    menuOverlay.classList.remove('open');
    menuOverlay.setAttribute('aria-hidden', 'true');
    setInert(menuOverlay, true);

    body.classList.remove('no-scroll');

    // Remove inert dos irmãos
    getOutsideSiblings().forEach((sibling) => setInert(sibling, false));

    if (restoreFocus && btn) {
      btn.focus({ preventScroll: true });
    }
  };

  // Inicialização acessível do estado fechado
  closeMobileMenu({ restoreFocus: false });

  // Disparador de clique no botão de toggle
  btn.addEventListener('click', () => {
    if (isMenuOpen()) {
      closeMobileMenu({ restoreFocus: true });
    } else {
      openMobileMenu();
    }
  });

  // Fechar ao clicar no backdrop do overlay fora do container do menu
  menuOverlay.addEventListener('click', (event) => {
    if (event.target === menuOverlay) {
      closeMobileMenu({ restoreFocus: true });
    }
  });

  // Clique nos links do menu mobile: fecha sem cancelar navegação e transfere foco para o destino
  mobileMenuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      closeMobileMenu({ restoreFocus: false });

      if (href && href.startsWith('#')) {
        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          if (!targetEl.hasAttribute('tabindex')) {
            targetEl.setAttribute('tabindex', '-1');
            targetEl.addEventListener(
              'blur',
              () => {
                targetEl.removeAttribute('tabindex');
              },
              { once: true }
            );
          }
          requestAnimationFrame(() => {
            targetEl.focus({ preventScroll: false });
          });
        }
      }
    });
  });

  // Trap de foco e tratamento de Escape
  document.addEventListener('keydown', (event) => {
    if (!isMenuOpen()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeMobileMenu({ restoreFocus: true });
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusableInMenu();
      if (focusable.length === 0) {
        event.preventDefault();
        btn.focus({ preventScroll: true });
        return;
      }

      const firstMenuElement = focusable[0];
      const lastMenuElement = focusable[focusable.length - 1];

      if (event.shiftKey) {
        // Shift + Tab (retroceder)
        if (document.activeElement === firstMenuElement) {
          event.preventDefault();
          btn.focus({ preventScroll: true });
        } else if (document.activeElement === btn) {
          event.preventDefault();
          lastMenuElement.focus({ preventScroll: true });
        } else if (!menuOverlay.contains(document.activeElement)) {
          event.preventDefault();
          btn.focus({ preventScroll: true });
        }
      } else {
        // Tab (avançar)
        if (document.activeElement === lastMenuElement) {
          event.preventDefault();
          btn.focus({ preventScroll: true });
        } else if (document.activeElement === btn) {
          event.preventDefault();
          firstMenuElement.focus({ preventScroll: true });
        } else if (!menuOverlay.contains(document.activeElement)) {
          event.preventDefault();
          firstMenuElement.focus({ preventScroll: true });
        }
      }
    }
  });

  // Fechar o menu automaticamente ao redimensionar para viewport desktop (>= 861px)
  const handleBreakpoint = (e) => {
    const isMobile = typeof e.matches === 'boolean' ? e.matches : desktopMediaQuery.matches;
    if (!isMobile && isMenuOpen()) {
      closeMobileMenu({ restoreFocus: false });
    }
  };

  if (typeof desktopMediaQuery.addEventListener === 'function') {
    desktopMediaQuery.addEventListener('change', handleBreakpoint);
  } else if (typeof desktopMediaQuery.addListener === 'function') {
    desktopMediaQuery.addListener(handleBreakpoint);
  }
  window.addEventListener('resize', handleBreakpoint);

  // Progressive Reveal com respeito a prefers-reduced-motion
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('active'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      reveals.forEach((el) => {
        // Ativa imediatamente elementos que já estejam visíveis no viewport inicial
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('active');
        } else {
          observer.observe(el);
        }
      });
    }
  }
})();
