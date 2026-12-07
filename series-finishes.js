(() => {
  'use strict';

  const finish = (image, zh, en, code, page, position) => ({
    image, name: { zh, en }, code, page, position,
  });
  const sample = (file, ...description) =>
    finish('assets/finish-previews/' + file + '.webp', ...description);

  window.SeriesFinishes = Object.freeze({
    // SPC finish catalogue, pages 9–11.
    spc: [
      finish('assets/stone-23.jpg', '石纹23', 'Stone 23', null, 10),
      finish('assets/wood-01.jpg', '质感木纹1', 'Wood Grain 1', null, 9),
      finish('assets/stone-sm-s2.jpg', '灰色颗粒石纹', 'Grey terrazzo', 'SM-S2', 9),
      finish('assets/fabric-zy-bw2.jpg', '细织布纹', 'Fine weave', 'ZY-BW2', 11),
      finish('assets/stone-sm-s1.jpg', '浅色颗粒石纹', 'Light terrazzo', 'SM-S1', 9),
      finish('assets/wood-14.jpg', '质感木纹14', 'Wood Grain 14', null, 9),
    ],
    // Wood-grain carbon crystal boards, product catalogue page 13.
    carbon: [
      sample('carbon-m01', '暖棕木纹', 'Warm brown wood', 'M01', 13),
      sample('carbon-m03', '浅灰木纹', 'Grey wood', 'M03', 13),
      sample('carbon-m04', '炭棕木纹', 'Charcoal brown wood', 'M04', 13),
      sample('carbon-m07', '浅金木纹', 'Light golden wood', 'M07', 13),
      sample('carbon-m10', '暖浅木纹', 'Warm light wood', 'M10', 13),
    ],
    // 155 mm interlocking grilles, unnumbered colour samples on page 32.
    grille: [
      sample('grille-light', '浅木纹', 'Light wood', null, 32, { zh: '下排第 2 款', en: 'bottom row, 2nd sample' }),
      sample('grille-ash', '浅灰木纹', 'Grey wood', null, 32, { zh: '上排第 4 款', en: 'top row, 4th sample' }),
      sample('grille-brown', '深棕木纹', 'Dark brown wood', null, 32, { zh: '上排第 1 款', en: 'top row, 1st sample' }),
      sample('grille-charcoal', '炭灰木纹', 'Charcoal wood', null, 32, { zh: '上排第 3 款', en: 'top row, 3rd sample' }),
    ],
    // Natural veneer acoustic panel samples, product catalogue page 43.
    art: [
      sample('acoustic-white-oak', '白橡木', 'White oak', null, 43),
      sample('acoustic-red-oak', '红橡木', 'Red oak', null, 43),
      sample('acoustic-walnut', '胡桃木', 'Walnut', null, 43),
      sample('acoustic-amber', '琥珀木', 'Amber wood', null, 43),
      sample('acoustic-cedar', '香杉木', 'Cedar wood', null, 43),
    ],
  });
})();
