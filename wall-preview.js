(() => {
  'use strict';

  const assetBase = document.currentScript.src;
  const copy = (zh, en) => ({ zh, en });
  const rooms = [
    {
      id: 'tv', name: copy('电视背景墙', 'TV wall'),
      image: 'assets/room-scenes/tv.jpg',
      area: [97, 32, 1396, 882], sheets: 5, pitch: 17,
      wall: [[97, 32], [1492, 32], [1492, 900], [1388, 896], [1320, 895],
        [1280, 898], [1261, 902], [1250, 909], [1246, 914], [97, 914]],
      foreground: [
        [[671, 310], [1294, 310], [1294, 644], [671, 644]],
        [[183, 734], [1395, 734], [1439, 749], [1439, 858], [138, 858], [137, 749]],
      ],
    },
    {
      id: 'living', name: copy('客厅墙面', 'Living room'),
      image: 'assets/room-scenes/living.jpg',
      area: [98, 72, 1438, 899], sheets: 6, pitch: 16,
      wall: [[99, 73], [1536, 71], [1536, 928], [1460, 928], [1460, 801],
        [1457, 785], [1444, 775], [1424, 761], [1400, 752], [1377, 746],
        [1352, 744], [1329, 748], [1311, 756], [1299, 769], [1299, 763],
        [1318, 713], [1316, 709], [1240, 710], [1203, 708], [1161, 702],
        [1143, 697], [1138, 705], [1134, 730], [1048, 729], [1004, 731],
        [986, 736], [971, 745], [963, 740], [932, 734], [889, 732], [784, 730],
        [716, 729], [643, 731], [611, 733], [594, 737], [582, 746], [568, 739],
        [544, 734], [483, 730], [475, 717], [458, 721], [411, 725], [398, 725],
        [391, 707], [383, 698], [367, 701], [295, 709], [227, 707], [222, 711],
        [223, 718], [244, 761], [218, 763], [166, 772], [139, 780], [130, 788],
        [122, 808], [120, 853], [119, 923], [98, 924]],
    },
    {
      id: 'bath', name: copy('浴室干区', 'Bathroom dry area'), series: 'spc',
      image: 'assets/room-scenes/bath.jpg',
      area: [0, 31, 775, 902], sheets: 2, pitch: 16,
      wall: [[0, 31], [775, 31], [775, 932], [0, 933]],
    },
    {
      id: 'meeting', name: copy('会议室墙面', 'Meeting room'),
      image: 'assets/room-scenes/meeting.jpg',
      area: [102, 88, 1361, 770], sheets: 6, pitch: 15,
      wall: [[103, 88], [1406, 88], [1408, 95], [1463, 95], [1463, 726],
        [1432, 727], [1432, 855], [1382, 855], [1386, 835], [1381, 823], [1368, 815],
        [1345, 805], [1315, 800], [1292, 799], [1274, 802], [1263, 809], [1253, 822],
        [1236, 854], [1142, 855], [1085, 812], [1070, 807], [1027, 805], [870, 804],
        [863, 777], [858, 759], [848, 749], [831, 746], [791, 742], [727, 742],
        [693, 745], [671, 750], [659, 761], [652, 787], [647, 803], [490, 804],
        [459, 806], [441, 811], [388, 855], [301, 855], [281, 822], [268, 808],
        [253, 801], [232, 800], [206, 805], [184, 811], [166, 822], [159, 831],
        [159, 843], [161, 855], [102, 855]],
    },
  ];
  const catalogueScenes = {
    spc: { page: 11, title: copy('酒店浴室 · 绿色翡翠 SPC', 'Hotel bathroom · Green Jade SPC') },
    carbon: { page: 19, title: copy('大幅面室内墙 · 碳晶板', 'Full-height interior wall · Carbon crystal') },
    grille: { page: 33, title: copy('客厅背景墙 · 木纹格栅', 'Living room feature wall · Wood-grain grilles') },
    art: { page: 39, title: copy('休息区墙面 · 直条吸音板', 'Lounge wall · Straight slat acoustic panels') },
  };
  const images = new Map();
  const selection = new Map();
  const views = new WeakMap();

  function getImage(path) {
    if (!images.has(path)) {
      const pending = new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = new URL(path, assetBase).href;
      }).catch(error => {
        images.delete(path);
        throw error;
      });
      images.set(path, pending);
    }
    return images.get(path);
  }

  function trace(context, points) {
    context.moveTo(...points[0]);
    for (const point of points.slice(1)) context.lineTo(...point);
    context.closePath();
  }

  function drawSheets(context, texture, room) {
    const [x, y, width, height] = room.area;
    const panel = width / room.sheets;
    for (let index = 0; index < room.sheets; index++) {
      const left = x + index * panel;
      context.save();
      const flip = index % 2 !== 0;
      context.translate(left + (flip ? panel : 0), y);
      if (flip) context.scale(-1, 1);
      const widthToHeight = panel / height;
      const sourceWidth = Math.min(texture.naturalWidth, texture.naturalHeight * widthToHeight);
      const sourceHeight = Math.min(texture.naturalHeight, texture.naturalWidth / widthToHeight);
      const offset = (texture.naturalWidth - sourceWidth) * [0.22, 0.66, 0.41][index % 3];
      context.drawImage(texture, offset, (texture.naturalHeight - sourceHeight) / 2,
        sourceWidth, sourceHeight, 0, 0, panel + 0.5, height + 1);
      context.restore();
      if (index > 0) {
        context.fillStyle = '#1c141b42';
        context.fillRect(left, y, 0.75, height);
      }
    }
  }

  function drawSlats(context, texture, room, acoustic) {
    const [x, y, width, height] = room.area;
    const pitch = room.pitch;
    const face = pitch * (acoustic ? 0.65 : 0.53);
    if (acoustic) {
      context.fillStyle = '#272320';
      context.fillRect(x, y, width, height + 1);
    } else {
      context.drawImage(texture, x, y, width, height + 1);
      context.fillStyle = '#28170860';
      context.fillRect(x, y, width, height + 1);
    }
    for (let left = x; left < x + width; left += pitch) {
      context.drawImage(texture, left, y, face, height + 1);
      const contrast = context.createLinearGradient(left, 0, left + face, 0);
      contrast.addColorStop(0, '#ffedc32c');
      contrast.addColorStop(0.38, '#ffffff00');
      contrast.addColorStop(1, '#24160864');
      context.fillStyle = contrast;
      context.fillRect(left, y, face, height + 1);
    }
  }

  function paint(canvas, photo, texture, room, series) {
    canvas.width = photo.naturalWidth;
    canvas.height = photo.naturalHeight;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Room preview unavailable');
    context.imageSmoothingQuality = 'high';
    context.drawImage(photo, 0, 0);
    context.save();
    context.beginPath();
    trace(context, room.wall);
    for (const item of room.foreground || []) trace(context, item);
    context.clip('evenodd');
    if (series === 'grille' || series === 'art') {
      drawSlats(context, texture, room, series === 'art');
    } else {
      drawSheets(context, texture, room);
    }
    // The generated wall is neutral, so its luminance carries light and contact shadows.
    context.globalCompositeOperation = 'soft-light';
    context.globalAlpha = 0.66;
    context.drawImage(photo, 0, 0);
    context.restore();
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function toggleGroup(label, choices, createLabel, onSelect) {
    const group = element('div', 'wall-preview__choices');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    const buttons = choices.map((choice, index) => {
      const button = element('button', 'wall-preview__option');
      button.type = 'button';
      button.append(...createLabel(choice));
      button.addEventListener('click', () => onSelect(index));
      group.append(button);
      return button;
    });
    return {
      group,
      select(index) {
        buttons.forEach((button, current) => {
          button.setAttribute('aria-pressed', String(index === current));
        });
      },
    };
  }

  function catalogueScene(series, lang) {
    const { page, title } = catalogueScenes[series];
    const zh = lang === 'zh';
    const scene = element('figure', 'wall-preview__catalogue');
    const photo = element('img');
    photo.src = new URL('assets/catalogue-scenes/' + series + '.jpg', assetBase).href;
    photo.alt = title[lang];
    photo.loading = 'lazy';
    photo.decoding = 'async';
    const caption = element('figcaption');
    const source = zh ? '产品画册 · 第 ' + page + ' 页' : 'Product catalogue · p. ' + page;
    const zoom = element('button', 'text-link', zh ? '查看大图' : 'Enlarge');
    zoom.type = 'button';
    zoom.addEventListener('click', () => window.SeriesGuide.openImage(photo.src, title[lang], source, zoom));
    caption.append(
      element('h3', '', zh ? '画册中的应用' : 'From the product catalogue'),
      element('p', '', title[lang]),
      zoom,
    );
    scene.append(photo, caption);
    return scene;
  }

  function render(root, product, language) {
    if (!root) return false;
    const finishes = window.SeriesFinishes?.[product.id];
    const prior = views.get(root);
    if (prior?.product === product.id && prior.language === language) return true;
    prior?.dispose();
    if (!finishes?.length) {
      views.delete(root);
      root.replaceChildren();
      return false;
    }

    const lang = language === 'zh' ? 'zh' : 'en';
    const zh = lang === 'zh';
    const available = rooms.filter(room => !room.series || room.series === product.id);
    const firstRoom = prior?.roomId || ({ carbon: 'meeting', art: 'living' })[product.id];
    let roomIndex = Math.max(0, available.findIndex(room => room.id === firstRoom));
    let finishIndex = selection.get(product.id) ?? 0;
    let generation = 0;
    let observer;

    const title = element('h2', '', zh ? '上墙效果预览' : 'See it on the wall');
    title.id = 'wall-preview-title';
    const section = element('section', 'wall-preview');
    section.setAttribute('aria-labelledby', title.id);
    const figure = element('figure', 'wall-preview__figure');
    const frame = element('div', 'wall-preview__frame');
    const canvas = element('canvas', 'wall-preview__image');
    canvas.setAttribute('role', 'img');
    canvas.hidden = true;
    const status = element('span', 'wall-preview__status');
    status.setAttribute('role', 'status');
    const retry = element('button', 'text-link', zh ? '重新加载预览' : 'Reload preview');
    retry.type = 'button';
    retry.hidden = true;
    retry.addEventListener('click', update);
    frame.append(canvas, status, retry);
    const sceneLabel = element('strong');
    const caption = zh
      ? 'AI 生成的空间示意，花色取自产品画册。颜色和质感以实物样板为准。'
      : 'AI-generated room study with catalogue finishes. Confirm colour and texture with a physical sample.';
    const zoom = element('button', 'text-link wall-preview__zoom', zh ? '查看大图' : 'Enlarge');
    zoom.type = 'button';
    zoom.disabled = true;
    zoom.addEventListener('click', () => {
      window.SeriesGuide.openImage(canvas.toDataURL('image/webp', 0.94), sceneLabel.textContent, caption, zoom);
    });
    const legend = element('div', 'wall-preview__legend');
    legend.append(sceneLabel, zoom);
    figure.append(frame, legend, element('figcaption', 'wall-preview__caption', caption));

    const cta = element('a', 'button button-dark wall-preview__enquire', zh ? 'WhatsApp 咨询样板' : 'Enquire on WhatsApp');
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';
    const sceneOptions = toggleGroup(zh ? '选择空间' : 'Choose a room', available,
      room => [document.createTextNode(room.name[lang])], index => {
        roomIndex = index;
        update();
      });
    sceneOptions.group.classList.add('wall-preview__rooms');

    const pickFinish = zh ? '选择花色' : 'Choose a finish';
    const finishOptions = toggleGroup(pickFinish, finishes, finish => {
      const tile = element('img', 'wall-preview__tile');
      tile.src = new URL(finish.image, assetBase).href;
      tile.alt = '';
      tile.width = 72;
      tile.height = 48;
      tile.loading = 'lazy';
      tile.decoding = 'async';
      const label = element('span', 'wall-preview__name', finish.name[lang]);
      if (finish.code) label.append(element('small', '', finish.code));
      return [tile, label];
    }, index => {
      finishIndex = index;
      selection.set(product.id, index);
      update();
    });
    finishOptions.group.classList.add('wall-preview__finishes');
    const choices = element('div', 'wall-preview__controls');
    choices.append(element('h3', '', pickFinish), finishOptions.group, cta);
    const layout = element('div', 'wall-preview__layout');
    layout.append(figure, choices);
    section.append(title, sceneOptions.group, layout);
    section.append(catalogueScene(product.id, lang));
    root.replaceChildren(section);

    const view = {
      product: product.id,
      language,
      get roomId() { return available[roomIndex].id; },
      dispose() {
        generation++;
        observer?.disconnect();
      },
    };
    views.set(root, view);

    function syncSelection() {
      const room = available[roomIndex];
      const finish = finishes[finishIndex];
      sceneOptions.select(roomIndex);
      finishOptions.select(finishIndex);
      const detail = finish.code ? finish.name[lang] + ' · ' + finish.code : finish.name[lang];
      sceneLabel.textContent = room.name[lang] + ' · ' + detail;
      const reference = finish.code || [
        zh ? '画册第 ' + finish.page + ' 页' : 'Catalogue p. ' + finish.page,
        finish.position?.[lang],
      ].filter(Boolean).join(' · ');
      const name = window.SoyaI18n?.t(product.title) || product.title;
      const enquire = new URL(root.dataset.whatsappUrl);
      enquire.searchParams.set('text', zh
        ? `您好，我想咨询这款墙板的样品。\n板材：${name}\n花色：${finish.name.zh}（${reference}）\n预览空间：${room.name.zh}`
        : `Hello, I would like to enquire about a wall panel sample.\nProduct: ${name}\nFinish: ${finish.name.en} (${reference})\nPreview: ${room.name.en}`);
      cta.href = enquire.href;
    }

    async function update() {
      observer?.disconnect();
      const token = ++generation;
      const room = available[roomIndex];
      const finish = finishes[finishIndex];
      syncSelection();
      frame.setAttribute('aria-busy', 'true');
      status.hidden = false;
      status.textContent = zh ? '正在加载预览…' : 'Loading preview…';
      retry.hidden = true;
      zoom.disabled = true;
      try {
        const [photo, texture] = await Promise.all([getImage(room.image), getImage(finish.image)]);
        if (token !== generation) return;
        paint(canvas, photo, texture, room, product.id);
        canvas.setAttribute('aria-label', sceneLabel.textContent);
        canvas.hidden = false;
        status.hidden = true;
        zoom.disabled = false;
      } catch {
        if (token !== generation) return;
        canvas.hidden = true;
        status.textContent = zh ? '预览暂时无法加载' : 'Preview could not load';
        retry.hidden = false;
      } finally {
        if (token === generation) frame.setAttribute('aria-busy', 'false');
      }
    }

    syncSelection();
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) void update();
      }, { rootMargin: '240px 0px' });
      observer.observe(frame);
    } else {
      void update();
    }
    return true;
  }

  window.WallPreview = Object.freeze({ render });
})();
