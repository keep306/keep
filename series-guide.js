(() => {
  'use strict';

  const scriptUrl = document.currentScript.src;
  const copy = (zh, en) => ({ zh, en });
  const files = {
    interior: 'interior-wall-panels.pdf',
    product: 'product-catalog.pdf',
    finish: 'finish-catalog.pdf',
    fire: 'fire-report.pdf',
    'spc-fire': 'spc-fire-report.pdf',
    formaldehyde: 'formaldehyde-report.pdf',
  };

  const guides = {
    spc: {
      diagram: [5, 748, 480, copy('SPC 墙板分层示意', 'SPC wall panel layers')],
      documents: [
        ['interior', 18, copy('内装手册 · SPC 规格', 'Interior manual · SPC sizes')],
        ['interior', 22, copy('内装手册 · 拼接方式', 'Interior manual · joint details')],
        ['finish', 1, copy('SPC 花色画册', 'SPC finish catalogue')],
      ],
    },
    carbon: {
      diagram: [13, 784, 434, copy('木纹碳晶板分层示意', 'Wood-grain carbon crystal board layers')],
      documents: [
        ['interior', 19, copy('内装手册 · 碳晶板规格', 'Interior manual · sheet sizes')],
        ['product', 13, copy('产品画册 · 木纹样板', 'Product catalogue · wood-grain samples')],
        ['fire', 1, copy('碳晶大板燃烧性能报告', 'Carbon crystal board fire report')],
        ['formaldehyde', 1, copy('碳晶大板甲醛释放量报告', 'Carbon crystal board formaldehyde report')],
      ],
    },
    grille: {
      diagram: [32, 524, 138, copy('155 对扣格栅的截面与安装宽度', '155 mm interlocking profile and installed width')],
      documents: [
        ['interior', 21, copy('内装手册 · 集成墙板规格', 'Interior manual · flat panel sizes')],
        ['product', 32, copy('产品画册 · 格栅截面与配件', 'Product catalogue · grille section and fittings')],
        ['product', 38, copy('产品画册 · 小 V 缝平板', 'Product catalogue · V-joint panel')],
      ],
    },
    art: {
      diagram: [40, 1530, 924, copy('吸音板的条形与截面尺寸', 'Acoustic slat profiles and cross-section dimensions')],
      documents: [
        ['product', 40, copy('产品画册 · 材料与截面', 'Product catalogue · materials and sections')],
        ['product', 41, copy('产品画册 · 直条木纹膜', 'Product catalogue · wood-grain film faces')],
        ['product', 43, copy('产品画册 · 天然木皮', 'Product catalogue · natural veneer')],
      ],
    },
  };

  const asset = path => new URL(path, scriptUrl).href;
  const localized = (value, lang) => typeof value === 'string' ? value : value[lang];
  const views = new WeakMap();
  const groupSelections = new Map();

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  let lightbox;
  function openImage(src, title, caption, trigger) {
    if (!lightbox) {
      const dialog = element('dialog', undefined, 'series-lightbox');
      const heading = element('h2');
      heading.id = 'series-lightbox-title';
      dialog.setAttribute('aria-labelledby', heading.id);
      const close = element('button', '×', 'series-lightbox__close');
      close.type = 'button';
      close.autofocus = true;
      const image = element('img', undefined, 'series-lightbox__image');
      const credit = element('p', undefined, 'series-lightbox__caption');
      const toolbar = element('div', undefined, 'series-lightbox__toolbar');
      toolbar.append(heading, close);
      dialog.append(toolbar, image, credit);
      document.body.append(dialog);
      lightbox = { dialog, heading, close, image, credit, trigger: null };
      close.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => {
        if (event.target === dialog) {
          const bounds = dialog.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
        }
      });
      dialog.addEventListener('close', () => {
        lightbox.image.removeAttribute('src');
        lightbox.trigger?.focus({ preventScroll: true });
      });
    }
    lightbox.heading.textContent = title;
    lightbox.close.setAttribute('aria-label', document.documentElement.lang.startsWith('zh') ? '关闭大图' : 'Close image');
    lightbox.image.alt = title;
    lightbox.image.src = src;
    lightbox.credit.textContent = caption;
    lightbox.trigger = trigger;
    if (!lightbox.dialog.open) lightbox.dialog.showModal();
  }

  function sourceLink(id, page, label) {
    const link = element('a', label);
    link.href = asset('documents/' + files[id] + '#page=' + page);
    link.dataset.document = id;
    link.dataset.documentPage = String(page);
    return link;
  }

  function sourceLabel(id, pages, lang) {
    const titles = {
      product: copy('产品画册', 'Product catalogue'),
      interior: copy('内装手册', 'Interior manual'),
      finish: copy('花色画册', 'Finish catalogue'),
    };
    const [start, end = start] = pages;
    const range = start === end ? String(start) : start + '–' + end;
    return titles[id][lang] + (lang === 'zh' ? ' · 第 ' + range + ' 页' : ' · p. ' + range);
  }

  function sectionWithHeading(id, title) {
    const section = element('section', undefined, 'series-guide__section');
    const heading = element('h2', title);
    section.id = id;
    heading.id = id + '-title';
    section.setAttribute('aria-labelledby', heading.id);
    section.append(heading);
    return section;
  }

  function diagramFor(guide, seriesId, lang) {
    const [page, width, height, title] = guide.diagram;
    const figure = element('figure', undefined, 'series-guide__diagram');
    const link = sourceLink('product', page);
    link.setAttribute('aria-label', title[lang]);
    const image = element('img');
    image.src = asset('assets/panel-sections/' + seriesId + '.webp');
    image.alt = '';
    image.width = width;
    image.height = height;
    image.loading = 'lazy';
    image.decoding = 'async';
    link.append(image);
    const caption = element('figcaption', title[lang] + ' · ');
    caption.append(sourceLink('product', page, lang === 'zh' ? '查看原图' : 'View original'));
    figure.append(link, caption);
    return figure;
  }

  function specsFor(facts, guide, seriesId, lang) {
    const section = sectionWithHeading('series-specs', lang === 'zh' ? '规格与型号' : 'Sizes & models');
    const grid = element('div', undefined, 'series-guide__specs');
    for (const spec of facts.sections) {
      const card = element('article', undefined, 'series-guide__spec');
      const table = element('table', undefined, 'series-guide__table');
      table.createCaption().textContent = spec.title[lang];
      const header = table.createTHead().insertRow();
      for (const heading of spec.headings) {
        const cell = element('th', heading[lang]);
        cell.scope = 'col';
        header.append(cell);
      }
      const body = table.createTBody();
      for (const values of spec.rows) {
        const row = body.insertRow();
        for (const value of values) row.insertCell().textContent = localized(value, lang);
      }
      card.append(table);
      if (spec.summary) card.append(element('p', spec.summary[lang], 'series-guide__note'));
      const { document: id, pages } = spec.source;
      const link = sourceLink(id, pages[0], sourceLabel(id, pages, lang));
      link.className = 'text-link series-guide__source';
      card.append(link);
      grid.append(card);
    }
    section.append(grid, diagramFor(guide, seriesId, lang));
    return section;
  }

  function galleryFor(samples, seriesId, lang) {
    const zh = lang === 'zh';
    const section = sectionWithHeading('series-finishes-gallery', zh ? '花色与样板' : 'Finishes & samples');
    const controls = element('div', undefined, 'series-guide__filters');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', zh ? '按饰面分组浏览' : 'Browse finish groups');
    const grid = element('ul', undefined, 'series-guide__gallery');
    grid.setAttribute('aria-label', zh ? '花色样板' : 'Finish samples');
    const groups = new Map();
    for (const sample of samples) {
      const key = sample.group.en;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(sample);
    }

    function show(key) {
      groupSelections.set(seriesId, key);
      for (const button of controls.children) button.setAttribute('aria-pressed', String(button.dataset.group === key));
      grid.replaceChildren(...groups.get(key).map(sample => {
        const item = element('li');
        const name = sample.name[lang];
        const button = element('button', undefined, 'series-guide__swatch');
        button.type = 'button';
        button.setAttribute('aria-label', (zh ? '查看大图 · ' : 'Enlarge · ') + name + (sample.code ? ' · ' + sample.code : ''));
        const image = element('img');
        image.src = asset(sample.image);
        image.alt = '';
        image.loading = 'lazy';
        image.decoding = 'async';
        const frame = element('span', undefined, 'series-guide__swatch-image');
        frame.append(image);
        const label = element('span', name, 'series-guide__swatch-name');
        if (sample.code) label.append(element('small', sample.code));
        button.append(frame, label);
        button.addEventListener('click', () => {
          openImage(image.src, sample.code ? name + ' · ' + sample.code : name,
            sourceLabel(sample.document, [sample.page], lang), button);
        });
        item.append(button);
        return item;
      }));
    }

    for (const [key, items] of groups) {
      const button = element('button', items[0].group[lang] + ' · ' + items.length);
      button.type = 'button';
      button.dataset.group = key;
      button.addEventListener('click', () => show(key));
      controls.append(button);
    }
    show(groupSelections.get(seriesId) || groups.keys().next().value);
    section.append(controls, grid);
    return section;
  }

  function installationFor(facts, guide, lang) {
    const section = sectionWithHeading('series-install', lang === 'zh' ? '选型与安装' : 'Selection & installation');
    const notes = element('div', undefined, 'series-guide__notes');
    for (const note of facts.install) {
      const block = element('article');
      block.append(element('h3', note.title[lang]), element('p', note.text[lang]));
      notes.append(block);
    }
    const references = element('ul', undefined, 'series-guide__references');
    references.setAttribute('aria-label', lang === 'zh' ? '相关资料' : 'Related documents');
    for (const [id, page, label] of guide.documents) {
      const item = element('li');
      item.append(sourceLink(id, page, label[lang]));
      references.append(item);
    }
    section.append(notes, references);
    return section;
  }

  function technicalFor(entries, lang) {
    const section = sectionWithHeading('series-technical', lang === 'zh' ? '材质、防火与环保' : 'Materials, fire & emissions');
    const grid = element('div', undefined, 'series-guide__technical');
    for (const entry of entries) {
      const card = element('article', undefined, 'series-guide__technical-card');
      card.append(
        element('h3', entry.label[lang]),
        element('strong', entry.value[lang]),
        element('p', entry.detail[lang]),
      );
      if (entry.source) {
        const [id, page, label] = entry.source;
        const link = sourceLink(id, page, label[lang]);
        link.className = 'text-link';
        card.append(link);
      }
      grid.append(card);
    }
    section.append(grid);
    return section;
  }

  function render(root, seriesId, language, technicalRoot) {
    if (!root) return;
    const lang = language === 'zh' ? 'zh' : 'en';
    if (views.get(root)?.seriesId === seriesId && views.get(root)?.lang === lang) return;
    const guide = Object.hasOwn(guides, seriesId) && guides[seriesId];
    const facts = window.SeriesFacts?.[seriesId];
    const gallery = window.SeriesGallery?.[seriesId];
    if (!guide || !facts) {
      root.replaceChildren();
      technicalRoot?.replaceChildren();
      views.delete(root);
      return;
    }
    const article = element('div', undefined, 'series-guide');
    article.append(specsFor(facts, guide, seriesId, lang));
    if (gallery?.length) article.append(galleryFor(gallery, seriesId, lang));
    article.append(installationFor(facts, guide, lang));
    root.replaceChildren(article);
    const technical = window.SeriesTechnical?.[seriesId];
    if (technicalRoot) technicalRoot.replaceChildren(...(technical ? [technicalFor(technical, lang)] : []));
    views.set(root, { seriesId, lang });
  }

  window.SeriesGuide = Object.freeze({ render, openImage });
})();
