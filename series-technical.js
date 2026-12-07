(() => {
  'use strict';

  const copy = (zh, en) => ({ zh, en });
  const material = copy('材质结构', 'Material construction');
  const fire = copy('燃烧性能', 'Reaction to fire');
  const emissions = copy('环保 · 甲醛释放量', 'Environmental · Formaldehyde emissions');
  const byModel = copy('按所选型号确认', 'Confirm for the selected model');
  const sampleGrade = copy('送检样品 B1（C）级', 'Tested sample · B1 (C)');
  const spcFire = ['spc-fire', 2, copy('查看 SPC 防火报告', 'Read the SPC fire test report')];
  const carbonFire = ['fire', 2, copy('查看碳晶板防火报告', 'Read the carbon crystal fire test report')];
  const carbonEmissions = ['formaldehyde', 3, copy('查看甲醛释放量报告', 'Read the formaldehyde test report')];

  window.SeriesTechnical = {
    spc: [
      {
        label: material,
        value: copy('石晶基材 / 花色膜 / 耐磨层', 'Stone-polymer core / decorative film / wear layer'),
        detail: copy('以石粉和聚合物树脂制成石晶基材，花色膜提供木纹、石纹等饰面，外层为耐磨层。', 'The core combines stone powder and polymer resin. The decorative film provides the wood or stone look beneath a wear layer.'),
        source: ['product', 5, copy('查看画册分层结构', 'See the construction in the catalogue')],
      },
      {
        label: fire,
        value: sampleGrade,
        detail: copy('报告 FH2025RS0430 按 GB 8624-2012 判定。湖北康泓装饰材料有限公司送检样品为 4 mm 厚 SPC 石晶墙板。', 'Report FH2025RS0430 classifies a 4 mm SPC wall panel sample submitted by Hubei Kanghong Decorative Materials Co., Ltd. under GB 8624-2012.'),
        source: spcFire,
      },
      {
        label: emissions,
        value: byModel,
        detail: copy('有甲醛释放量或挥发性有机物（VOC）要求的项目，请按选定花色和厚度索取同型号成品检测资料。', 'For projects with formaldehyde or volatile organic compound (VOC) requirements, request a report for the exact finished panel, including its finish and thickness.'),
      },
    ],
    carbon: [
      {
        label: material,
        value: copy('竹炭纤维基材 / 饰面层', 'Bamboo-charcoal fibre core / decorative face'),
        detail: copy('木纹款以竹炭纤维为基材，表面覆木纹膜。其他饰面包括布纹、石纹、PET 金属纹与镜面。', 'The wood-grain version has a bamboo-charcoal fibre core and a wood-look film. Other faces include fabric and stone textures, metallic PET and mirror finishes.'),
        source: ['product', 13, copy('查看木纹款结构', 'See the wood-grain construction')],
      },
      {
        label: fire,
        value: sampleGrade,
        detail: copy('报告 FH2022RS0968 按 GB 8624-2012 判定。武汉康泓送检样品为 2440 × 1220 × 8 mm 碳晶大板，试验时粘贴于 12 mm 硅钙板。', 'Report FH2022RS0968 applies GB 8624-2012 to a 2440 × 1220 × 8 mm carbon crystal sample from Wuhan Kanghong, bonded to a 12 mm calcium silicate board for the test.'),
        source: carbonFire,
      },
      {
        label: emissions,
        value: copy('送检样品 0.008 mg/m³', 'Tested sample · 0.008 mg/m³'),
        detail: copy('1220 × 2440 mm 碳晶大板样品在 101 小时的实测值。2022 年报告按 GB 18580-2017 判定合格。GB 18580-2025 自 2026 年 6 月 1 日起实施，项目按适用版本核对同型号报告。', 'Measured at 101 hours for a 1220 × 2440 mm carbon crystal sheet sample. The 2022 report records a pass under GB 18580-2017. GB 18580-2025 took effect on 1 June 2026. Check a model-specific report against the version required for your project.'),
        source: carbonEmissions,
      },
    ],
    grille: [
      {
        label: material,
        value: copy('竹木纤维 + PVC 基材', 'Bamboo and wood fibre with PVC'),
        detail: copy('155 对扣格栅采用竹木纤维与 PVC 基材，表面覆 PVC 饰膜。画册所列 8 mm 小 V 缝集成平板同为竹木纤维与 PVC 基材。', 'The 155 interlocking profile uses a bamboo and wood fibre core with PVC and a decorative PVC film. The catalogue lists the same core materials for the 8 mm small V-joint flat panel.'),
        source: ['product', 32, copy('查看 155 对扣格栅参数', 'See the 155 interlocking grille specification')],
      },
      {
        label: fire,
        value: copy('集成平板 · 手册标注 B1', 'Integrated flat panels · B1 listed in the manual'),
        detail: copy('内装手册第 21 页对竹木纤维集成墙板标注 B1。对扣格栅和弧面型材的等级请按具体型号及安装构造核对检测报告。', 'Page 21 of the interior manual lists B1 for integrated bamboo and wood fibre flat panels. For interlocking grilles and curved profiles, check the fire test report for the exact model and installation assembly.'),
        source: ['interior', 21, copy('查看集成墙板手册参数', 'See the integrated flat panel specification')],
      },
      {
        label: emissions,
        value: byModel,
        detail: copy('先确定格栅或平板的基材及饰膜，再按项目要求索取对应成品的甲醛释放量或 VOC 检测资料。', 'Confirm the core and film for the grille or flat panel, then request any formaldehyde or VOC test documentation required for that finished product.'),
      },
    ],
    art: [
      {
        label: material,
        value: copy('聚酯纤维底层 / MDF 或 WPC 条', 'Polyester-fibre backing / MDF or WPC slats'),
        detail: copy('条形板采用聚酯纤维底层，搭配中密度纤维板（MDF）或木塑复合材料（WPC）条。面层可选 PVC 木纹膜、科技木皮或天然木皮。', 'Slatted panels combine a polyester-fibre backing with medium-density fibreboard (MDF) or wood-plastic composite (WPC) slats. Faces include PVC wood-grain film, engineered veneer and natural veneer.'),
        source: ['product', 40, copy('查看吸音板材料与截面', 'See acoustic panel materials and sections')],
      },
      {
        label: fire,
        value: copy('画册标注阻燃 · 分级按型号核对', 'Flame retardancy listed · confirm the classification by model'),
        detail: copy('有燃烧性能等级要求时，请按木条材质、聚酯纤维底层、饰面及实际固定方式核对整板试验构造。', 'For projects requiring a reaction-to-fire class, check the tested assembly against the selected slat, backing, face and mounting method.'),
      },
      {
        label: emissions,
        value: byModel,
        detail: copy('采购 MDF 条或木皮款时，请核对所选整板的甲醛释放量。项目适用 GB 18580-2025 时，按该版本索取对应成品报告。', 'For MDF slat or veneer options, check formaldehyde emissions for the complete panel. If GB 18580-2025 applies to your project, request a finished-product report under that edition.'),
      },
    ],
  };
})();
