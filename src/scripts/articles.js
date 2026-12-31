/**
 * Phase 24 — Engineering Notes & Technical Writing Engine.
 * - Filters strictly to published articles (`status === 'published'`);
 *   keeps `#notes` hidden when zero articles are published so no fake content
 *   or dead "Read Article" links are ever shown publicly.
 * - Auto-calculates reading time (200 wpm) from structured content blocks.
 * - Renders a clean 2-column responsive card grid + accessible full-screen
 *   article reader with Table of Contents, reading progress indicator,
 *   zero-dependency syntax highlighting, technical flow diagrams, Escape close,
 *   and focus restoration.
 */

import { getPublishedArticles } from '../data/articles.js';

function escapeHtml(raw) {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Lightweight zero-dependency syntax highlighter supporting comments,
 * strings, numbers, and common JS/Python/SQL keywords.
 */
function highlightCode(code = '') {
  const escaped = escapeHtml(code);
  const pattern =
    /(\/\/[^\n]*|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:const|let|var|function|return|import|from|export|async|await|def|class|if|else|elif|for|in|try|except|SELECT|FROM|WHERE|JOIN|INSERT|UPDATE|CREATE|TABLE)\b|\b\d+(?:\.\d+)?\b)/g;

  return escaped.replace(pattern, (match) => {
    if (match.startsWith('//') || match.startsWith('#')) {
      return `<span class="tok-com">${match}</span>`;
    }
    if (match.startsWith('"') || match.startsWith("'") || match.startsWith('`')) {
      return `<span class="tok-str">${match}</span>`;
    }
    if (/^\d/.test(match)) {
      return `<span class="tok-num">${match}</span>`;
    }
    return `<span class="tok-kw">${match}</span>`;
  });
}

/**
 * Calculates reading time (minimum 1 min) from all text/code blocks.
 */
export function calculateReadingTime(article) {
  const parts = [article.title || '', article.summary || ''];
  if (Array.isArray(article.blocks)) {
    for (const block of article.blocks) {
      if (block.text) parts.push(block.text);
      if (Array.isArray(block.items)) parts.push(block.items.join(' '));
      if (block.code) parts.push(block.code);
      if (Array.isArray(block.nodes)) parts.push(block.nodes.join(' '));
    }
  }
  const words = parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function createArrowRightSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '15');
  svg.setAttribute('height', '15');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p1.setAttribute('d', 'M5 12h14');
  const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p2.setAttribute('d', 'm12 5 7 7-7 7');
  svg.append(p1, p2);
  return svg;
}

/**
 * Initializes the Engineering Notes section and accessible reader overlay.
 * @param {Array<object>} allArticles
 * @param {{ includeDrafts?: boolean, onOpenChange?: (open: boolean) => void }} [options]
 */
export function initEngineeringNotes(allArticles = [], { includeDrafts = false, onOpenChange } = {}) {
  const section = document.getElementById('notes');
  const grid = document.getElementById('notes-grid');
  const reader = document.getElementById('article-reader');
  const readerScroll = document.getElementById('article-reader-scroll');
  const readerProgress = document.getElementById('article-reader-progress');
  const readerBack = document.getElementById('article-reader-back');
  const readerMetaTop = document.getElementById('article-reader-meta');
  const tocList = document.getElementById('article-toc-list');
  const tocWrap = document.getElementById('article-toc');
  const contentEl = document.getElementById('article-content');

  if (!section || !grid) {
    return {
      render: () => {},
      publishedCount: 0,
      destroy: () => {},
    };
  }

  let lastTrigger = null;

  const openArticle = (article, trigger) => {
    if (!reader || !contentEl || !readerScroll) return;
    lastTrigger = trigger || document.activeElement;

    const readTime = calculateReadingTime(article);
    if (readerMetaTop) {
      readerMetaTop.textContent = `${article.category} · ${readTime}`;
    }

    const cFrag = document.createDocumentFragment();
    const tFrag = document.createDocumentFragment();

    const cat = document.createElement('span');
    cat.className = 'article-content__cat';
    cat.textContent = article.category;

    const title = document.createElement('h1');
    title.className = 'article-content__title';
    title.textContent = article.title;

    const summary = document.createElement('p');
    summary.className = 'article-content__summary';
    summary.textContent = article.summary;

    cFrag.append(cat, title, summary);

    let headingCount = 0;
    for (const block of article.blocks || []) {
      if (block.type === 'heading') {
        const tag = block.level === 3 ? 'h3' : 'h2';
        const h = document.createElement(tag);
        const id = `art-sec-${headingCount++}`;
        h.id = id;
        h.textContent = block.text;
        cFrag.appendChild(h);

        if (tag === 'h2') {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.className = 'article-toc__link';
          a.href = `#${id}`;
          a.textContent = block.text;
          a.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
          li.appendChild(a);
          tFrag.appendChild(li);
        }
      } else if (block.type === 'paragraph') {
        const p = document.createElement('p');
        p.textContent = block.text;
        cFrag.appendChild(p);
      } else if (block.type === 'list' && Array.isArray(block.items)) {
        const ul = document.createElement('ul');
        for (const itemText of block.items) {
          const li = document.createElement('li');
          li.textContent = itemText;
          ul.appendChild(li);
        }
        cFrag.appendChild(ul);
      } else if (block.type === 'code') {
        const box = document.createElement('div');
        box.className = 'article-code';
        const head = document.createElement('div');
        head.className = 'article-code__head';
        const langEl = document.createElement('span');
        langEl.textContent = (block.lang || 'code').toUpperCase();
        const capEl = document.createElement('span');
        capEl.textContent = block.caption || '';
        head.append(langEl, capEl);
        const pre = document.createElement('pre');
        const code = document.createElement('code');
        code.innerHTML = highlightCode(block.code || '');
        pre.appendChild(code);
        box.append(head, pre);
        cFrag.appendChild(box);
      } else if (block.type === 'diagram' && Array.isArray(block.nodes)) {
        const fig = document.createElement('figure');
        fig.className = 'article-diagram';
        const flow = document.createElement('div');
        flow.className = 'article-diagram__flow';
        block.nodes.forEach((nodeLabel, idx) => {
          const n = document.createElement('span');
          n.className = 'article-diagram__node';
          n.textContent = nodeLabel;
          flow.appendChild(n);
          if (idx < block.nodes.length - 1) {
            const arr = document.createElement('span');
            arr.className = 'article-diagram__arrow';
            arr.setAttribute('aria-hidden', 'true');
            arr.textContent = '→';
            flow.appendChild(arr);
          }
        });
        fig.appendChild(flow);
        if (block.caption) {
          const cap = document.createElement('figcaption');
          cap.className = 'article-diagram__caption';
          cap.textContent = block.caption;
          fig.appendChild(cap);
        }
        cFrag.appendChild(fig);
      }
    }

    contentEl.replaceChildren(cFrag);
    if (tocList && tocWrap) {
      tocList.replaceChildren(tFrag);
      tocWrap.hidden = headingCount === 0;
    }

    readerScroll.scrollTop = 0;
    if (readerProgress) readerProgress.style.transform = 'scaleX(0)';
    reader.hidden = false;
    document.body.style.overflow = 'hidden';
    onOpenChange?.(true);
    readerBack?.focus();
  };

  const closeArticle = () => {
    if (!reader || reader.hidden) return;
    reader.hidden = true;
    document.body.style.overflow = '';
    onOpenChange?.(false);
    lastTrigger?.focus?.();
  };

  const renderList = (showDrafts = includeDrafts) => {
    const visible = showDrafts ? allArticles : getPublishedArticles(allArticles);

    if (!visible.length) {
      section.hidden = true;
      grid.replaceChildren();
      return 0;
    }

    section.hidden = false;
    const frag = document.createDocumentFragment();

    for (const article of visible) {
      const card = document.createElement('article');
      card.className = 'note-card';
      card.dataset.slug = article.slug;

      if (article.coverImage) {
        const cover = document.createElement('div');
        cover.className = 'note-card__cover';
        const img = document.createElement('img');
        img.src = article.coverImage;
        img.alt = `${article.title} cover`;
        img.width = 625;
        img.height = 209;
        img.loading = 'lazy';
        img.decoding = 'async';
        if (article.coverFit === 'contain') img.className = 'is-contain';
        cover.appendChild(img);
        card.appendChild(cover);
      }

      const body = document.createElement('div');
      body.className = 'note-card__body';

      const meta = document.createElement('div');
      meta.className = 'note-card__meta';
      const cat = document.createElement('span');
      cat.className = 'note-card__cat';
      cat.textContent = article.status === 'draft' ? `${article.category} · Draft` : article.category;
      const rt = document.createElement('span');
      rt.className = 'note-card__readtime';
      rt.textContent = article.readTimeLabel || calculateReadingTime(article);
      meta.append(cat, rt);

      const title = document.createElement('h3');
      title.className = 'note-card__title';
      title.textContent = article.title;

      const summary = document.createElement('p');
      summary.className = 'note-card__summary';
      summary.textContent = article.summary;

      const foot = document.createElement('div');
      foot.className = 'note-card__foot';
      if (article.externalUrl) {
        const extLink = document.createElement('a');
        extLink.className = 'note-card__link';
        extLink.href = article.externalUrl;
        extLink.target = '_blank';
        extLink.rel = 'noopener noreferrer';
        extLink.append(document.createTextNode('Read on LinkedIn'), createArrowRightSvg());
        foot.appendChild(extLink);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'note-card__link';
        btn.append(document.createTextNode('Read Article'), createArrowRightSvg());
        btn.addEventListener('click', () => openArticle(article, btn));
        foot.appendChild(btn);
      }

      body.append(meta, title, summary, foot);
      card.appendChild(body);
      frag.appendChild(card);
    }

    grid.replaceChildren(frag);
    return visible.length;
  };

  const onReaderScroll = () => {
    if (!readerScroll || !readerProgress) return;
    const max = readerScroll.scrollHeight - readerScroll.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, readerScroll.scrollTop / max)) : 0;
    readerProgress.style.transform = `scaleX(${ratio})`;
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && reader && !reader.hidden) closeArticle();
  };

  readerBack?.addEventListener('click', closeArticle);
  readerScroll?.addEventListener('scroll', onReaderScroll, { passive: true });
  document.addEventListener('keydown', onKeyDown);

  const publishedCount = renderList(includeDrafts);

  return {
    publishedCount,
    render: (opts = {}) => renderList(Boolean(opts.includeDrafts)),
    open: (slug) => {
      const found = allArticles.find((a) => a.slug === slug);
      if (found) openArticle(found);
    },
    close: closeArticle,
    destroy: () => {
      readerBack?.removeEventListener('click', closeArticle);
      readerScroll?.removeEventListener('scroll', onReaderScroll);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    },
  };
}

function createInlineIcon(paths, size = 14) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  for (const d of paths) {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  }
  return svg;
}

/**
 * Renders the Curated Study Notes & Reference PDFs library inside `#notes`.
 * Keeps original creator credits visible and supports an expandable topic drawer
 * for multi-PDF bundles like Backend Engineering Basics.
 * @param {Array<object>} notes
 */
export function initStudyNotes(notes = []) {
  const section = document.getElementById('notes');
  const wrap = document.getElementById('study-notes-wrap');
  const grid = document.getElementById('study-notes-grid');

  if (!wrap || !grid || !Array.isArray(notes) || !notes.length) {
    return { count: 0, destroy: () => {} };
  }

  if (section) section.hidden = false;
  wrap.hidden = false;

  const cleanups = [];
  const frag = document.createDocumentFragment();

  for (const note of notes) {
    const card = document.createElement('article');
    card.className = 'study-card';
    card.dataset.noteId = note.id;

    // Cover thumbnail (unobstructed — no floating pill overlapping titles)
    if (note.coverImage) {
      const coverWrap = document.createElement('div');
      coverWrap.className = 'study-card__cover';
      const img = document.createElement('img');
      img.src = note.coverImage;
      img.alt = note.coverAlt || `${note.title} preview`;
      img.width = 760;
      img.height = 600;
      img.loading = 'lazy';
      img.decoding = 'async';
      coverWrap.appendChild(img);
      card.appendChild(coverWrap);
    }

    const body = document.createElement('div');
    body.className = 'study-card__body';

    const meta = document.createElement('div');
    meta.className = 'study-card__meta';
    const cat = document.createElement('span');
    cat.className = 'study-card__cat';
    cat.textContent = note.category;
    const sizeInfo = document.createElement('span');
    sizeInfo.className = 'study-card__size';
    sizeInfo.textContent = note.metaLabel || 'PDF';
    meta.append(cat, sizeInfo);

    const title = document.createElement('h4');
    title.className = 'study-card__title';
    title.textContent = note.title;

    const summary = document.createElement('p');
    summary.className = 'study-card__summary';
    summary.textContent = note.summary;

    const creditLine = note.credit ? document.createElement('p') : null;
    if (creditLine) {
      creditLine.className = 'study-card__credit';
      creditLine.textContent = note.credit;
    }

    const actions = document.createElement('div');
    actions.className = 'study-card__actions';

    const hasBundle = Array.isArray(note.files) && note.files.length > 0;
    let drawerEl = null;

    if (hasBundle) {
      const drawerId = `study-drawer-${note.id}`;
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'study-card__btn study-card__btn--primary';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-controls', drawerId);

      const labelSpan = document.createElement('span');
      labelSpan.textContent = `View ${note.files.length} Topics`;
      const chev = createInlineIcon(['m6 9 6 6 6-6'], 14);
      chev.classList.add('study-card__chev');
      toggleBtn.append(labelSpan, chev);

      drawerEl = document.createElement('div');
      drawerEl.className = 'study-drawer';
      drawerEl.id = drawerId;
      drawerEl.setAttribute('aria-hidden', 'true');

      const drawerInner = document.createElement('div');
      drawerInner.className = 'study-drawer__inner';

      const list = document.createElement('ul');
      list.className = 'study-drawer__list';

      note.files.forEach((f, idx) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'study-drawer__link';
        link.href = f.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.tabIndex = -1;

        const left = document.createElement('span');
        left.className = 'study-drawer__left';
        const num = document.createElement('span');
        num.className = 'study-drawer__num';
        num.textContent = String(idx + 1).padStart(2, '0');
        const name = document.createElement('span');
        name.className = 'study-drawer__name';
        name.textContent = f.title;
        left.append(num, name);

        const right = document.createElement('span');
        right.className = 'study-drawer__right';
        const metaTxt = document.createElement('span');
        metaTxt.textContent = f.meta;
        const ext = createInlineIcon(['M7 17 17 7', 'M7 7h10v10'], 12);
        right.append(metaTxt, ext);

        link.append(left, right);
        li.appendChild(link);
        list.appendChild(li);
      });

      drawerInner.appendChild(list);
      drawerEl.appendChild(drawerInner);

      const onToggle = () => {
        const nextOpen = !card.classList.contains('is-open');
        card.classList.toggle('is-open', nextOpen);
        toggleBtn.setAttribute('aria-expanded', String(nextOpen));
        drawerEl.setAttribute('aria-hidden', String(!nextOpen));
        labelSpan.textContent = nextOpen ? 'Hide Topics' : `View ${note.files.length} Topics`;
        drawerEl.querySelectorAll('a').forEach((a) => {
          a.tabIndex = nextOpen ? 0 : -1;
        });
      };

      toggleBtn.addEventListener('click', onToggle);
      cleanups.push(() => toggleBtn.removeEventListener('click', onToggle));
      actions.appendChild(toggleBtn);

      if (note.zipUrl) {
        const zipLink = document.createElement('a');
        zipLink.className = 'study-card__btn study-card__btn--ghost';
        zipLink.href = note.zipUrl;
        zipLink.setAttribute('download', note.zipName || '');
        zipLink.append(
          createInlineIcon(['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'], 13),
          document.createTextNode('Download ZIP')
        );
        actions.appendChild(zipLink);
      }
    } else if (note.pdfUrl) {
      const openLink = document.createElement('a');
      openLink.className = 'study-card__btn study-card__btn--primary';
      openLink.href = note.pdfUrl;
      openLink.target = '_blank';
      openLink.rel = 'noopener noreferrer';
      openLink.append(
        document.createTextNode('Open PDF'),
        createInlineIcon(['M7 17 17 7', 'M7 7h10v10'], 13)
      );

      const dlLink = document.createElement('a');
      dlLink.className = 'study-card__btn study-card__btn--ghost';
      dlLink.href = note.pdfUrl;
      dlLink.setAttribute('download', note.pdfName || '');
      dlLink.append(
        createInlineIcon(['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'], 13),
        document.createTextNode('Download')
      );

      actions.append(openLink, dlLink);
    }

    body.append(meta, title, summary);
    if (creditLine) body.appendChild(creditLine);
    body.appendChild(actions);
    if (drawerEl) body.appendChild(drawerEl);
    card.appendChild(body);
    frag.appendChild(card);
  }

  grid.replaceChildren(frag);

  return {
    count: notes.length,
    destroy: () => {
      cleanups.forEach((fn) => fn());
    },
  };
}
