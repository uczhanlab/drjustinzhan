/* =====================================================================
   PRESENTATION LOGIC. No content lives here.
   Content comes from js/data.js (window.SITE_DATA).
   ===================================================================== */
(function () {
  'use strict';

  const D = window.SITE_DATA;
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const esc = (v = '') => String(v).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isTodo = url => !url || String(url).includes('#TODO');
  const emptyState = msg => `<p class="text-uc-charcoal/60 italic">${esc(msg)}</p>`;
  const fmtDate = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-US',
    { month: 'long', year: 'numeric' });

  const ICONS = {
    scholar:  `<svg viewBox="0 0 24 24" class="h-5 w-5" aria-hidden="true"><path fill="currentColor" d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18V17c0 1.66 3.13 3 7 3s7-1.34 7-3v-3.82L12 17l-7-3.82z"/></svg>`,
    orcid:    `<svg viewBox="0 0 24 24" class="h-5 w-5" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#A6CE39"/><text x="12" y="16" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">iD</text></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" class="h-5 w-5" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="3" fill="#0A66C2"/><text x="12" y="17" font-size="11" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">in</text></svg>`,
    cincysi:  `<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>`
  };

  // ---- HEADER ----
  function renderHeader() {
    const el = document.getElementById('site-header');
    if (!el) return;
    const navLinks = D.nav.map(item => {
      const active = item.href === currentPage;
      const cls = active
        ? 'text-white border-b-2 border-uc-red pt-1.5 pb-1'
        : 'text-white/75 hover:text-white pt-1.5 pb-1 border-b-2 border-transparent transition';
      return `<a href="${esc(item.href)}" class="${cls}" ${active ? 'aria-current="page"' : ''}>${esc(item.label)}</a>`;
    }).join('');

    el.innerHTML = `
      <header class="bg-uc-charcoal text-white">
        <div class="mx-auto grid min-h-[90px] max-w-[1216px] grid-cols-[1fr_auto] items-center gap-y-2.5 px-[18px] pt-3.5 pb-1.5 min-[1000px]:grid-cols-[1fr_auto_1fr] min-[1000px]:px-8 min-[1000px]:py-0">
          <a href="index.html" class="justify-self-start font-serif font-semibold text-[23px] min-[375px]:text-[27px] min-[1000px]:text-[30px] leading-[1.15] tracking-[-0.65px] whitespace-nowrap">${esc(D.person.name)}</a>
          <nav class="col-span-2 row-start-2 flex flex-wrap justify-center items-center gap-x-[clamp(10px,3.4vw,19px)] min-[561px]:gap-x-[26px] min-[1000px]:col-span-1 min-[1000px]:row-start-1 min-[1000px]:col-start-2 text-[clamp(12px,3.36vw,14px)] leading-5 font-medium" aria-label="Primary">
            ${navLinks}
          </nav>
          <a href="https://cincysi.si" target="_blank" rel="noopener"
             class="justify-self-end inline-flex items-center gap-1.5 rounded-lg bg-uc-red px-[11px] h-8 text-[13px] min-[561px]:px-4 min-[561px]:h-9 min-[561px]:text-sm leading-none font-semibold text-white hover:bg-uc-deep transition-colors whitespace-nowrap">
            CincySI Lab <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="h-1 bg-uc-red"></div>
      </header>`;
  }

  // ---- FOOTER ----
  function renderFooter() {
    const el = document.getElementById('site-footer');
    if (!el) return;
    const linkItems = Object.entries(D.links).map(([key, cfg]) => {
      const todo = isTodo(cfg.url);
      const attrs = todo
        ? 'aria-disabled="true" title="Add this link in js/data.js"'
        : 'target="_blank" rel="noopener noreferrer"';
      return `
        <a href="${todo ? '#' : esc(cfg.url)}" ${attrs}
           class="group flex flex-row-reverse md:flex-row items-center gap-3 rounded-lg md:px-3 py-2 text-white/85 hover:bg-white/10 hover:text-white transition">
          <span class="text-uc-red group-hover:text-white">${ICONS[key] || ''}</span>
          <span class="text-sm">${esc(cfg.label)}</span>
        </a>`;
    }).join('');

    el.innerHTML = `
      <footer class="bg-uc-charcoal text-white mt-auto">
        <div class="max-w-6xl mx-auto px-6 sm:px-8 py-10 grid gap-12 md:gap-8 md:grid-cols-2">
          <div>
            <p class="font-serif text-lg font-semibold">${esc(D.person.name)}</p>
            <p class="mt-2 text-sm text-white/70">${esc(D.person.department)}<br>${esc(D.person.college)}<br>${esc(D.person.university)}</p>
            <p class="mt-3 text-sm"><a class="text-white/85 hover:text-white underline underline-offset-4" href="mailto:${esc(D.person.email)}">${esc(D.person.email)}</a></p>
          </div>
          <div>
            <p class="text-xs font-semibold uppercase tracking-widest text-white/60 text-right md:text-left mb-1 md:mb-3">Elsewhere online</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-1">${linkItems}</div>
          </div>
        </div>
        <div class="border-t border-white/10">
          <p class="max-w-6xl mx-auto px-6 sm:px-8 py-4 text-xs text-white/60">
            © ${new Date().getFullYear()} ${esc(D.person.name)}. All rights reserved.
          </p>
        </div>
      </footer>`;
  }

  // ---- RENDERERS ----
  const RENDER = {

    appointment() {
      const p = D.person;
      const roles = p.title.split(/ and (?=Head of the Department of )/);
      return `
        <h1 class="font-serif font-bold" style="font-size:clamp(1.3125rem, 3.2vw - 0.625rem, 1.75rem); line-height:1.22">
          ${roles.map(role => `<span style="display:block">${esc(role)}</span>`).join('\n')}
        </h1>
        <p>${esc(p.college)}<br>${esc(p.university)}</p>`;
    },

    headshot() {
      const p = D.person;
      return `
        <figure class="contact">
          <img src="${esc(p.headshot)}" alt="Portrait of ${esc(p.name)}" width="1365" height="2048">
          <figcaption>
            <a class="text-[#bd001c] hover:underline" href="mailto:${esc(p.email)}">${esc(p.email)}</a>
            <a class="justify-self-end hover:underline" href="tel:+1${p.phone.replace(/\D/g, '')}">${esc(p.phone)}</a>
            <address>${p.office.split(' · ').map(esc).join('<br>')}</address>
          </figcaption>
        </figure>`;
    },

    bio() {
      const [intro, ...more] = D.person.bio;
      return `
        <div class="text-sm sm:text-base leading-relaxed text-uc-charcoal/90">
          <p>${intro}</p>
          <div id="bio-more" ${window.matchMedia('(max-width: 767px)').matches ? 'inert' : ''}>
            <div class="bio-body space-y-3.5">${more.map(par => `<p>${par}</p>`).join('')}</div>
          </div>
          <button type="button" id="bio-toggle" aria-controls="bio-more" aria-expanded="false">
            <span>Learn more</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.6"/>
            </svg>
          </button>
        </div>`;
    },

    stats() {
      if (!D.stats || !D.stats.length) return '';
      return D.stats.map(s => `
        <div class="text-center bg-white rounded-lg px-3 py-5">
          <p class="font-serif text-3xl sm:text-4xl font-bold text-uc-red">${esc(s.value)}</p>
          <p class="mt-1 text-sm font-medium text-uc-charcoal/80">${esc(s.label)}</p>
        </div>`).join('');
    },

    news(el) {
      if (!D.news || !D.news.length) return emptyState('No news yet.');
      const n = parseInt(el.dataset.limit, 10) || D.news.length;
      const sorted = [...D.news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
      return sorted.map(item => `
        <article class="relative pl-6 pb-7 border-l-2 border-uc-red/30 last:pb-0 last:border-transparent">
          <span class="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-uc-red ring-4 ring-uc-slate"></span>
          <div class="text-sm mb-1">
            <time datetime="${esc(item.date)}" class="text-uc-charcoal/70">${fmtDate(item.date)}</time>
          </div>
          <h3 class="font-serif text-base font-semibold text-uc-charcoal leading-snug">
            ${item.link ? `<a href="${esc(item.link)}" target="_blank" rel="noopener" class="underline decoration-uc-charcoal/30 underline-offset-2 hover:text-uc-red transition">${esc(item.title)}</a>` : esc(item.title)}
          </h3>
          <p class="mt-1 text-sm text-uc-charcoal/70 leading-relaxed">${esc(item.body)}</p>
        </article>`).join('');
    },

    'pub-preview'(el) {
      if (!D.publications || !D.publications.length) return emptyState('Publications coming soon.');
      const n = parseInt(el.dataset.limit, 10) || 4;
      const sorted = [...D.publications].sort((a, b) => b.year - a.year).slice(0, n);
      return sorted.map(p => `
        <li class="flex gap-3 sm:gap-4 py-4 border-b border-uc-charcoal/10 last:border-0">
          <span class="shrink-0 font-mono text-sm font-bold text-uc-red mt-0.5">${esc(String(p.year))}</span>
          <div class="min-w-0">
            <p class="text-base font-semibold text-uc-charcoal leading-snug">
              ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener" class="underline decoration-uc-charcoal/30 underline-offset-2 hover:text-uc-red transition">${esc(p.title)}</a>` : esc(p.title)}
            </p>
            <p class="text-sm text-uc-charcoal/80 mt-1">${esc(p.authors).replace('Zhan J.', '<strong>Zhan J.</strong>')}</p>
            <p class="text-sm text-uc-charcoal/75 italic mt-0.5">${esc(p.venue)}</p>
          </div>
        </li>`).join('');
    },

    publications(el) {
      if (!D.publications || !D.publications.length) return emptyState('Publications coming soon.');
      const limit = parseInt(el && el.dataset.limit, 10) || D.publications.length;
      const sorted = [...D.publications].sort((a, b) => b.year - a.year).slice(0, limit);
      const byYear = sorted.reduce((acc, p) => {
        (acc[p.year] = acc[p.year] || []).push(p); return acc;
      }, {});
      return Object.keys(byYear).sort((a, b) => b - a).map(year => `
        <section class="grid md:grid-cols-[64px_1fr] gap-x-6 gap-y-2">
          <div class="md:pl-1 relative -top-0.5">
            <span class="inline-block font-mono text-sm font-bold text-uc-red md:sticky md:top-24">${year}</span>
          </div>
          <ul class="divide-y divide-uc-charcoal/8">
            ${byYear[year].map(p => `
              <li class="py-3 first:pt-0 flex gap-3 items-baseline">
                <div class="min-w-0">
                  <p class="text-base font-semibold text-uc-charcoal leading-snug">
                    ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener" class="underline decoration-uc-charcoal/30 underline-offset-2 hover:text-uc-red transition">${esc(p.title)}</a>` : esc(p.title)}
                  </p>
                  <p class="text-sm text-uc-charcoal/80 mt-1 leading-snug">${esc(p.authors).replace('Zhan J.', '<strong>Zhan J.</strong>')} — <em>${esc(p.venue)}</em></p>
                </div>
              </li>`).join('')}
          </ul>
        </section>`).join('');
    },

    patents() {
      if (!D.patents || !D.patents.length) return emptyState('No patents listed yet.');
      const hasReal = D.patents.some(p => !p.number.includes('XX'));
      if (!hasReal) return emptyState('Patent information coming soon.');
      return D.patents.map(p => `
        <li class="bg-white rounded-xl p-5 ring-1 ring-black/5 shadow-sm flex gap-4">
          <span class="shrink-0 text-xs font-mono font-bold text-uc-red mt-1 pt-0.5">${esc(p.number)}</span>
          <div class="min-w-0">
            <p class="font-serif text-base font-semibold text-uc-charcoal leading-snug">
              ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener" class="hover:text-uc-red">${esc(p.title)}</a>` : esc(p.title)}
            </p>
            <p class="text-sm text-uc-charcoal/60 mt-0.5">${esc(p.inventors)} · Issued ${esc(p.issued)}</p>
          </div>
        </li>`).join('');
    },

    teaching() {
      if (!D.teaching || !D.teaching.length) return emptyState('Courses coming soon.');
      const current = D.teaching.filter(c => c.term === 'Current');
      const past    = D.teaching.filter(c => c.term === 'Past');
      const renderList = items => items.map(c => `
        <li class="course-row py-4 border-b border-uc-slate last:border-0">
          ${c.code ? `<span class="course-code text-xs font-mono font-semibold text-uc-red pt-0.5">${esc(c.code)}</span>` : ''}
          <div class="course-info">
            <h4 class="font-serif font-semibold text-uc-charcoal leading-snug">${esc(c.title)}<span class="course-level">${esc(c.level)}</span></h4>
            <p class="text-sm leading-relaxed text-uc-charcoal/80 mt-0.5">${esc(c.description)}</p>
          </div>
        </li>`).join('');
      return `
        ${current.length ? `
          
          <ul class="current-courses bg-white rounded-xl ring-1 ring-black/5 px-4 sm:px-6 mb-8">${renderList(current)}</ul>` : ''}
        ${past.length ? `
          <h3 class="text-base font-semibold text-uc-charcoal/80 mb-3 pl-1">Previously Taught</h3>
          <ul class="bg-white rounded-xl ring-1 ring-black/5 px-4 sm:px-6 divide-y divide-uc-slate md:divide-y-0 md:grid md:grid-cols-2 md:gap-x-8">
            ${past.map(c => `<li class="md:odd:pl-8 md:even:pl-3 py-3 font-serif font-semibold text-uc-charcoal leading-snug">${esc(c.title)}<span class="course-level">${esc(c.level)}</span></li>`).join('')}
          </ul>` : ''}`;
    },

    grants() {
      if (!D.grants || !D.grants.length) return emptyState('Grant information coming soon.');
      return `
        <ul class="bg-white rounded-xl ring-1 ring-black/5 shadow-sm px-5 sm:px-6 divide-y divide-uc-charcoal/10">
          ${D.grants.map(g => `
            <li class="grant-row">
              <h2 class="font-serif font-semibold leading-snug">${esc(g.title)}</h2>
              <p class="grant-role text-sm"><strong>${esc(g.role)}</strong> <span class="whitespace-nowrap">· ${esc(g.period)}</span></p>
              <p class="grant-agency text-sm text-uc-charcoal/80">${esc(g.agency)}</p>
              <p class="grant-amount text-sm font-medium">${esc(g.amount)}</p>
            </li>`).join('')}
        </ul>`;
    }
  };

  function setupBioToggle() {
    const button = document.getElementById('bio-toggle');
    if (!button) return;
    const panel = document.getElementById('bio-more');
    const mobile = window.matchMedia('(max-width: 767px)');
    let expanded = false;
    const update = () => {
      const visible = expanded || !mobile.matches;
      panel.inert = !visible;
      button.setAttribute('aria-expanded', String(visible));
      button.querySelector('span').textContent = visible ? 'Show less' : 'Learn more';
    };
    button.addEventListener('click', () => {
      if (expanded && panel.getBoundingClientRect().top < 0) {
        panel.previousElementSibling.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      expanded = !expanded;
      update();
    });
    mobile.addEventListener('change', update);
    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    document.querySelectorAll('[data-render]').forEach(el => {
      const fn = RENDER[el.dataset.render];
      if (fn) el.innerHTML = fn(el);
      else console.warn('Unknown data-render key:', el.dataset.render);
    });
    setupBioToggle();
  });
})();
