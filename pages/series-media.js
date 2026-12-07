(() => {
  'use strict';

  const base = document.currentScript.src;
  const originals = {
    spc: { page: 5, width: 854, height: 1191 },
    carbon: { page: 13, width: 800, height: 1054 },
    grille: { page: 32, width: 441, height: 544 },
    art: { page: 40, width: 686, height: 924 },
  };

  function get(series, view, language) {
    if (!Object.hasOwn(originals, series)) return null;
    const zh = language === 'zh';
    if (view === 'detail') {
      const { page, width, height } = originals[series];
      return {
        src: new URL('assets/series-details/' + series + '.jpg', base).href,
        width, height,
        credit: zh ? '产品画册样图 · 第 ' + page + ' 页' : 'Original catalogue image · p. ' + page,
      };
    }
    const studio = new URL('assets/series-studio/' + series, base).href;
    return {
      src: studio + '-768.jpg',
      full: studio + '.jpg',
      srcset: studio + '-768.jpg 768w, ' + studio + '.jpg 1536w',
      width: 1536, height: 1024,
      credit: zh ? '根据画册结构生成的产品示意图' : 'AI product illustration based on the catalogue',
    };
  }

  window.SoyaI18n?.addTranslations({
    '画册近照': 'Catalogue close-up',
    '查看大图': 'Enlarge',
    '系列详情': 'Collection details',
    '花色与样板': 'Finishes & samples',
    '选型与安装': 'Selection & installation',
  });
  window.SeriesMedia = Object.freeze({ get });
})();
