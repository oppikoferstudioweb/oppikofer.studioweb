(function () {
  if (document.getElementById('opp-demo-bar')) return;

  const scriptEl =
    document.currentScript ||
    Array.from(document.scripts).find((s) => s.src && s.src.includes('demo-bar.js'));

  const modelo = (scriptEl && scriptEl.getAttribute('data-modelo')) || document.title || 'Projeto Demonstrativo';
  const customMsg = scriptEl && scriptEl.getAttribute('data-mensagem');
  const whatsapp = (scriptEl && scriptEl.getAttribute('data-whatsapp')) || '5511926834439';
  const portfolioBase = (scriptEl && scriptEl.getAttribute('data-portfolio')) || 'https://oppikoferstudioweb.vercel.app/';

  const slug = modelo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

  const portfolioUrl = `${portfolioBase}${portfolioBase.includes('?') ? '&' : '?'}utm_source=demo&utm_medium=barra_topo&utm_campaign=${encodeURIComponent(slug || 'modelo')}`;
  const waText = customMsg || `Olá, equipe da Oppikofer Studio Web! Estava navegando no modelo demonstrativo "${modelo}" e gostaria de solicitar um orçamento parecido.`;
  const waUrl = `https://wa.me/${whatsapp}?text=${encodeURIComponent(waText)}`;

  function mountBar() {
    if (!document.body || document.getElementById('opp-demo-bar')) return;

    const BAR_HEIGHT = 38;

    const style = document.createElement('style');
    style.id = 'opp-demo-bar-styles';
    style.textContent = `
      #opp-demo-bar {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: ${BAR_HEIGHT}px;
        z-index: 45;
        background: rgba(5, 12, 26, 0.94);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.11);
        font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        color: #E2E8F0;
        box-sizing: border-box;
        transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
        user-select: none;
      }
      #opp-demo-bar * {
        box-sizing: border-box;
      }
      #opp-demo-bar.opp-closing {
        transform: translateY(-100%);
        opacity: 0;
        pointer-events: none;
      }
      #opp-demo-bar-inner {
        max-width: 1280px;
        height: 100%;
        margin: 0 auto;
        padding: 0 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      #opp-demo-brand {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        text-decoration: none;
        color: #F8FAFC;
        font-size: 11.5px;
        line-height: 1;
        transition: opacity 0.2s ease;
      }
      #opp-demo-brand:hover {
        opacity: 0.92;
      }
      #opp-demo-brand:hover .opp-portfolio-hint {
        color: #67E8F9;
      }
      .opp-brand-mark {
        height: 21px;
        width: auto;
        flex-shrink: 0;
        display: block;
        object-fit: contain;
      }
      .opp-badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-weight: 500;
        letter-spacing: 0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .opp-dot {
        width: 5px;
        height: 5px;
        border-radius: 999px;
        background: #22D3EE;
        box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
        flex-shrink: 0;
      }
      .opp-label-desktop {
        display: none;
        color: #94A3B8;
        font-weight: 400;
      }
      .opp-label-mobile {
        color: #CBD5E1;
        font-weight: 500;
      }
      .opp-brand-name {
        color: #FFFFFF;
        font-weight: 600;
        letter-spacing: 0.01em;
      }
      .opp-brand-web {
        display: none;
      }
      .opp-portfolio-hint {
        display: none;
        color: #38BDF8;
        font-size: 11px;
        font-weight: 500;
        margin-left: 2px;
        transition: color 0.2s ease;
      }
      #opp-demo-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      #opp-demo-cta {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 11px;
        border-radius: 999px;
        background: linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%);
        border: 1px solid rgba(56, 189, 248, 0.38);
        color: #FFFFFF;
        text-decoration: none;
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
        letter-spacing: 0.01em;
        white-space: nowrap;
        box-shadow: 0 2px 10px rgba(29, 78, 216, 0.28);
        transition: transform 0.15s ease, filter 0.2s ease;
      }
      #opp-demo-cta:hover {
        filter: brightness(1.1);
      }
      #opp-demo-cta:active {
        transform: scale(0.96);
      }
      #opp-demo-close {
        appearance: none;
        background: transparent;
        border: 1px solid transparent;
        color: #94A3B8;
        width: 22px;
        height: 22px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        padding: 0;
        transition: color 0.2s ease, background-color 0.2s ease;
      }
      #opp-demo-close:hover {
        color: #FFFFFF;
        background: rgba(255, 255, 255, 0.08);
      }
      @media (min-width: 640px) {
        #opp-demo-bar-inner {
          padding: 0 20px;
        }
        .opp-label-desktop {
          display: inline;
        }
        .opp-label-mobile {
          display: none;
        }
        .opp-brand-web {
          display: inline;
        }
        .opp-portfolio-hint {
          display: inline;
        }
        #opp-demo-cta {
          padding: 5px 13px;
          font-size: 11.5px;
        }
      }
    `;
    document.head.appendChild(style);

    const bar = document.createElement('aside');
    bar.id = 'opp-demo-bar';
    bar.setAttribute('aria-label', 'Identificação do projeto demonstrativo Oppikofer Studio Web');
    const logoUrl = `${portfolioBase.replace(/\/+$/, '')}/Assets/icones/favicon-transp.png`;

    bar.innerHTML = `
      <div id="opp-demo-bar-inner">
        <a id="opp-demo-brand" href="${portfolioUrl}" target="_blank" rel="noopener noreferrer" title="Ver portfólio completo Oppikofer Studio Web">
          <img class="opp-brand-mark" src="${logoUrl}" alt="Oppikofer Studio Web" />
          <span class="opp-badge">
            <span class="opp-dot" aria-hidden="true"></span>
            <span class="opp-label-mobile">Demo ·</span>
            <span class="opp-label-desktop">Modelo demonstrativo ·</span>
            <span class="opp-brand-name">Oppikofer Studio<span class="opp-brand-web"> Web</span></span>
            <span class="opp-portfolio-hint">· Ver portfólio ↗</span>
          </span>
        </a>

        <div id="opp-demo-actions">
          <a id="opp-demo-cta" href="${waUrl}" target="_blank" rel="noopener noreferrer">
            <span>Quero um assim</span>
            <span aria-hidden="true">→</span>
          </a>
          <button id="opp-demo-close" type="button" aria-label="Ocultar barra demonstrativa" title="Ocultar barra">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    document.body.insertBefore(bar, document.body.firstChild);

    // Ajuste não-destrutivo do topo da página e de navbars fixas/sticky
    const origBodyPad = document.body.style.paddingTop;
    const computedBodyPad = parseFloat(window.getComputedStyle(document.body).paddingTop) || 0;
    const origHtmlScrollPad = document.documentElement.style.scrollPaddingTop;
    const computedHtmlScrollPad = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

    document.body.style.transition = document.body.style.transition
      ? `${document.body.style.transition}, padding-top 0.25s ease`
      : 'padding-top 0.25s ease';
    document.body.style.paddingTop = `${computedBodyPad + BAR_HEIGHT}px`;
    document.documentElement.style.scrollPaddingTop = `${computedHtmlScrollPad + BAR_HEIGHT}px`;

    const shiftedEls = [];
    const candidates = document.querySelectorAll('body > nav, body > header, body > div > nav, body > div > header, [data-opp-shift]');
    candidates.forEach((el) => {
      if (el.id === 'opp-demo-bar') return;
      const cs = window.getComputedStyle(el);
      if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
      if (el.offsetHeight >= window.innerHeight * 0.75) return; // ignora overlays tela cheia
      const currentTop = parseFloat(cs.top);
      if (Number.isNaN(currentTop) || currentTop >= 36) return;

      shiftedEls.push({
        el,
        origInlineTop: el.style.top,
        origTransition: el.style.transition,
      });
      el.style.transition = el.style.transition ? `${el.style.transition}, top 0.25s ease` : 'top 0.25s ease';
      el.style.top = `${currentTop + BAR_HEIGHT}px`;
    });

    const closeBtn = document.getElementById('opp-demo-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        bar.classList.add('opp-closing');
        document.body.style.paddingTop = origBodyPad;
        document.documentElement.style.scrollPaddingTop = origHtmlScrollPad;
        shiftedEls.forEach(({ el, origInlineTop }) => {
          el.style.top = origInlineTop;
        });
        setTimeout(() => {
          bar.style.display = 'none';
        }, 260);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBar);
  } else {
    mountBar();
  }
})();
