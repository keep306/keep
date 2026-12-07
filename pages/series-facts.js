(() => {
  'use strict';

  const local = (zh, en) => ({ zh, en });
  const width = local('宽度（mm）', 'Width (mm)');
  const length = local('长度（mm）', 'Length (mm)');
  const thickness = local('厚度（mm）', 'Thickness (mm)');
  const profile = local('截面宽 × 厚（mm）', 'Section width × depth (mm)');
  const coverage = local('图示覆盖宽（mm）', 'Installed width shown (mm)');
  const custom = local('按项目定制', 'Made to order');
  const fitToCheck = local('试拼确认', 'Check by dry fitting');

  window.SeriesFacts = {
    spc: {
      copy: local(
        'SPC 石晶墙板用于室内墙面饰面，由石晶基材、花色膜和耐磨层组成。有平面款和雕刻线款，雕刻图案包括细矩形、人字纹和六边形。',
        'SPC wall panels have a stone-polymer core, a decorative film and a wear layer. Choose a flat finish or an engraved pattern such as a fine grid, chevrons or hexagons.'
      ),
      application: local(
        '客厅电视墙和酒店大堂可选石纹大板，先排好板缝，再对比相邻板的纹路。前台或局部墙面可用细格雕刻。询样时带上墙高、墙宽和开口位置，方便一起确认板幅、板边和收口。',
        'For a TV wall or hotel lobby, lay out the joints first and compare the veining across adjacent stone-look sheets. Fine engraved grids work for reception and accent walls. Include the wall dimensions and any openings when requesting samples so sheet sizes, edges and trims can be checked.'
      ),
      highlights: [
        [local('画册板宽', 'Catalogue widths'), local('600 / 1200 / 1220 mm', '600 / 1200 / 1220 mm')],
        [local('1220 mm 宽板（长 × 厚）', '1220 mm sheets (length × thickness)'), '2440\u00a0×\u00a04 / 2600\u00a0×\u00a05 / 2800\u00a0×\u00a06\u00a0mm'],
        [local('可开槽板厚', 'Thicknesses for grooving'), local('4 / 5 / 6 mm', '4 / 5 / 6 mm')],
        [local('饰面选择', 'Finishes'), local('石纹 / 木纹 / 布纹 / 纯色', 'Stone / wood / fabric / solid colours')],
        [local('拼接方式', 'Joint options'), local('锁扣 / 平口', 'Click-lock / square edge')],
      ],
      sections: [
        {
          title: local('常规整板尺寸', 'Standard sheet sizes'),
          headings: [width, length, thickness],
          rows: [
            ['1220', '2440', '4'],
            ['1220', '2600', '5'],
            ['1220', '2800', '6'],
            ['600', custom, custom],
          ],
          source: { document: 'interior', pages: [18, 18] },
        },
        {
          title: local('开槽与厚度', 'Thickness and grooving'),
          summary: local('综合画册另列 1200 mm 宽板及 2、3 mm 薄板，长度可按项目确认。', 'The product catalogue also lists a 1200 mm width and 2 and 3 mm thin sheets. Confirm lengths for the project.'),
          headings: [width, thickness, local('开槽', 'Grooving')],
          rows: [
            ['600 / 1200 / 1220', '2 / 3', local('不可开槽', 'Unsuitable')],
            ['600 / 1200 / 1220', '4 / 5 / 6', local('可开槽', 'Suitable')],
          ],
          source: { document: 'product', pages: [5, 5] },
        },
        {
          title: local('花色编号', 'Finish codes'),
          headings: [local('画册示例', 'Catalogue samples'), local('样板编号', 'Sample codes')],
          rows: [
            [local('浅木纹', 'Light wood grain'), 'P1-1'],
            [local('石纹及颗粒纹', 'Stone and speckled finishes'), 'P20 / P21 / P22 / P28 / P30'],
            [local('米色及彩色', 'Beige and colours'), 'P36 / P38 / P39 / P40 / P41 / P42'],
          ],
          source: { document: 'product', pages: [6, 6] },
        },
        {
          title: local('雕刻线款式', 'Engraved patterns'),
          summary: local('下表尺寸为雕刻图案的标注尺寸。可按整板排版挑选分格和方向。', 'The dimensions below are for the engraved pattern. Choose the grid and direction to suit the sheet layout.'),
          headings: [local('款式编号', 'Pattern code'), local('图案', 'Pattern'), local('图案标注（mm）', 'Pattern dimensions (mm)')],
          rows: [
            ['3-1', local('横向分格', 'Horizontal grid'), '300 × 600'],
            ['3-3', local('长条错缝', 'Staggered planks'), '200 × 800'],
            ['4-5', local('人字纹', 'Chevron'), '300 × 100'],
            ['7-1', local('细矩形网格', 'Fine rectangular grid'), '50 × 100'],
            ['8-1', local('六边形', 'Hexagon'), '70 × 70'],
          ],
          source: { document: 'product', pages: [7, 7] },
        },
      ],
      install: [
        {
          title: local('量墙后排缝', 'Lay out the joints after measuring'),
          text: local('量出墙宽、墙高和开口位置，先在图上排好板缝及边板宽度。石纹选样时把相邻两块并排，比较纹路方向和深浅。', 'Measure the wall and mark openings, then lay out the joints and the widths of the end pieces. Place adjacent stone-look samples together to compare vein direction and tone.'),
        },
        {
          title: local('按板边试拼', 'Dry fit the selected edges'),
          text: local('锁扣板先对齐板边再咬合，平口板对齐后按基层和板型选择配套结构胶。先试拼两块板，确认接缝再铺装。', 'Align the edges before engaging click-lock boards. Square-edge sheets are butted together and secured with an adhesive suited to the substrate and panel. Dry fit two pieces to check the joint before installing.'),
        },
        {
          title: local('裁切与收口', 'Cuts and finishing'),
          text: local('定位后再裁切门边和转角。铺装完成后检查接缝及端部，按所选板边和收口方案处理。', 'Mark doorways and corners before cutting. After fitting, check the joints and exposed ends and finish them to suit the edge and trim detail.'),
        },
      ],
    },
    carbon: {
      copy: local(
        '木纹碳晶板以竹炭纤维为基材，表面覆木纹膜。系列还包括石纹、布纹、肤感纯色、PET 金属纹、镜面及水波纹。下方样板图可按饰面组查看，包括浅灰木纹、深棕木纹和拉丝金属。',
        'Wood-grain carbon crystal boards use a bamboo-charcoal fibre core and a wood-look film. The range also includes stone, fabric, soft-touch solids, metallic PET, mirror and ripple effects. Browse the samples below by finish group, from light and dark wood grains to brushed metal.'
      ),
      application: local(
        '客厅、酒店客房或走廊的大面可先看木纹和布纹，前台或展示墙可用金属纹或镜面做局部。样板竖起来看，能更直观地比较现场灯光下的反光和颜色。询样时请同时写明饰面组、编号与板厚。',
        'Start with wood or fabric textures for a living room, guest room or corridor. Metallic and mirror finishes can accent a reception or display wall. Compare samples upright under the room lighting, and include the finish family, code and thickness in your enquiry.'
      ),
      highlights: [
        [local('常规板宽', 'Standard width'), local('1220 mm', '1220 mm')],
        [local('常规板长 × 厚', 'Standard length × thickness'), '2440\u00a0×\u00a05 / 2600\u00a0×\u00a08 / 2800\u00a0×\u00a09\u00a0mm'],
        [local('定制长板', 'Custom long sheet'), local('1220 × 3000 mm，厚度按订单确认', '1220 × 3000 mm. Confirm thickness when ordering.')],
        [local('木纹样板编号', 'Wood-grain sample codes'), local('M01–M10，木纹系列列有 5 / 8 mm 厚', 'M01–M10. The wood-grain range lists 5 / 8 mm thicknesses.')],
        [local('接缝样式', 'Joint options'), local('锁扣 / 平嵌 / 小 V 缝', 'Click-lock / recessed / small V-joint')],
      ],
      sections: [
        {
          title: local('常规尺寸与定制长板', 'Standard sheets and custom length'),
          headings: [width, length, thickness],
          rows: [
            ['1220', '2440', '5'],
            ['1220', '2600', '8'],
            ['1220', '2800', '9'],
            ['1220', local('3000（定制）', '3000 (custom)'), custom],
          ],
          source: { document: 'interior', pages: [19, 19] },
        },
        {
          title: local('木纹、石纹及布纹', 'Wood, stone and fabric finishes'),
          summary: local('木纹系列的画册页列出 5 mm 和 8 mm。询样时同时提供饰面编号和所需板厚。', 'The wood-grain page lists 5 and 8 mm thicknesses. Include both the finish code and required thickness when ordering samples.'),
          headings: [local('饰面组', 'Finish family'), local('样板编号', 'Sample codes'), local('样板观感', 'Sample appearance')],
          rows: [
            [local('木纹', 'Wood grain'), 'M01–M10', local('暖棕、灰木色至深棕纹理', 'Warm brown, grey and dark brown grain')],
            [local('石纹', 'Stone texture'), 'SW01–SW10', local('白底细纹、深色及灰石纹', 'White veined, dark and grey stone')],
            [local('布纹', 'Fabric texture'), 'BW01–BW10', local('米灰色织物纹理', 'Beige and grey woven textures')],
          ],
          source: { document: 'product', pages: [13, 15] },
        },
        {
          title: local('肤感纯色、PET 与镜面', 'Soft-touch, PET and mirror finishes'),
          summary: local('布纹组和镜面水波纹组都出现 BW01、BW02。订样时请把饰面组名和编号一起提供。', 'BW01 and BW02 occur in both the fabric and ripple ranges. Give the finish family as well as the code when ordering samples.'),
          headings: [local('饰面组', 'Finish family'), local('样板编号', 'Sample codes'), local('样板观感', 'Sample appearance')],
          rows: [
            [local('肤感纯色', 'Soft-touch solid colour'), 'FG01–FG10', local('米灰、蓝灰和白色', 'Beige-grey, blue-grey and white')],
            [local('PET 金属纹', 'Metallic PET'), 'PET-01–PET-10', local('拉丝及其他金属感饰面', 'Brushed and other metallic effects')],
            [local('镜面', 'Mirror effect'), 'JM01–JM08', local('银灰、暖色及彩色反光', 'Silver-grey, warm and coloured reflections')],
            [local('水波纹', 'Ripple effect'), 'BW01 / BW02', local('浅色、深色凹凸水波纹', 'Light and dark raised ripple textures')],
          ],
          source: { document: 'product', pages: [16, 18] },
        },
        {
          title: local('接缝与转角样式', 'Joint and corner options'),
          headings: [local('做法', 'Detail'), local('画册示例', 'Catalogue example')],
          rows: [
            [local('锁扣', 'Click-lock'), local('板边搭接咬合', 'Interlocking panel edges')],
            [local('平嵌缝', 'Recessed joint'), local('两块板在槽口处对合', 'Panels meet at a recessed edge')],
            [local('小 V 缝', 'Small V-joint'), local('板面交接处留一道细 V 缝', 'A narrow V-shaped line at the panel joint')],
            [local('折弯 / 折角', 'Bend / right-angle fold'), local('按饰膜和板型确认能否加工', 'Confirm forming with the chosen face and board')],
          ],
          source: { document: 'product', pages: [22, 22] },
        },
      ],
      install: [
        {
          title: local('按可见位置排版', 'Plan around visible details'),
          text: local('先量门套、转角和插座的位置，确定整板与裁切板怎么分配。深浅和反光有差别的饰面，可把几块样板立起来，在现场光线下并排比较。', 'Locate door frames, corners and sockets before laying out full sheets and cuts. Stand adjacent samples upright under the room lighting to compare tone and reflectivity.'),
        },
        {
          title: local('板边与金属收边试装', 'Dry fit edges and metal trims'),
          text: local('按接缝或内外角试拼对应线条。画册有工字连接线、阴阳角和端部收边条示例。折弯或折角前先核对板型及饰膜。', 'Dry fit the matching trim at seams and inside or outside corners. The catalogue shows H-joints, corner profiles and end trims. Check both the board and the decorative face before forming a bend or fold.'),
        },
        {
          title: local('检测报告的送检范围', 'Scope of the test reports'),
          text: local('燃烧性能和甲醛释放量报告均对应武汉康泓装饰材料有限公司委托送检的碳晶大板样品。燃烧试验所用样品为 1220 × 2440 × 8 mm，粘贴在 12 mm 硅钙板上。项目应按所选板材及安装构造核对适用的报告。', 'The fire and formaldehyde reports apply to carbon crystal board samples submitted by Wuhan Kanghong Decorative Materials Co., Ltd. The fire test used a 1220 × 2440 × 8 mm sample adhered to a 12 mm calcium silicate board. Match the report to the board and assembly specified for the project.'),
        },
      ],
    },
    grille: {
      copy: local(
        '竹木纤维格栅有方肋、长城纹、内弧和半圆等款式，侧光下能看出不同的起伏。系列也有集成平板，可以和格栅搭配铺装。客厅电视墙可用平板做主面、格栅做侧边，酒店前台和接待区也可用格栅做局部装饰。',
        'Bamboo and wood-fibre grilles come with square, deep, concave and semicircular ribs. Side lighting brings out the different profiles. Pair them with flat panels on a TV wall, or use the relief to accent a reception or lobby wall.'
      ),
      application: local(
        '按安装后的覆盖宽度来估算用量。以 155 × 18 mm 对扣格栅为例，单条扣合后覆盖约 150 mm。格栅接平板时，可先试拼一段，核对正面的高低差和两端收边。',
        'Estimate quantities using the installed width. The 155 × 18 mm interlocking grille covers about 150 mm per strip once fitted. Where a grille meets a flat panel, dry fit a short section to check the face heights and end trims.'
      ),
      highlights: [
        [local('画册格栅长度', 'Catalogue grille length'), local('2900 mm', '2900 mm')],
        [local('155 对扣款截面', '155 interlocking sections'), local('155 × 18 mm / 155 × 23.7 mm', '155 × 18 mm / 155 × 23.7 mm')],
        [local('集成平板常规长度', 'Standard integrated flat panel lengths'), local('2440 / 2800 mm', '2440 / 2800 mm')],
        [local('8 mm 小 V 缝平板', '8 mm small V-joint flats'), local('400 / 600 mm 宽，2900 mm 长', '400 / 600 mm wide, 2900 mm long')],
        [local('配套收边与固定件', 'Trim and fixings'), local('装饰线条 / 不锈钢卡扣 / 自攻螺钉', 'Decorative trim / stainless steel clips / self-tapping screws')],
      ],
      sections: [
        {
          title: local('方肋格栅', 'Square-rib grille profiles'),
          summary: local('下列竹木纤维与 PVC 型材在画册中均列 2900 mm 长。图示覆盖宽可用于初步排版，实际尺寸可通过试拼核对。', 'The catalogue lists these bamboo and wood fibre profiles with PVC at 2900 mm long. Use the installed widths for the layout and verify them by dry fitting.'),
          headings: [local('款型', 'Profile'), profile, coverage],
          rows: [
            [local('155 对扣（18）', '155 interlocking (18)'), '155 × 18', local('约 150', 'Approx. 150')],
            [local('155 对扣（23.7）', '155 interlocking (23.7)'), '155 × 23.7', '150'],
            [local('128 四杠', '128 four-rib'), '128 × 18', '120'],
            [local('150C 格栅', '150C grille'), '158 × 7', '150'],
            [local('159 高长城（18）', '159 deep rib (18)'), '159 × 18', '150'],
            [local('159 高长城（25）', '159 deep rib (25)'), '159 × 25', '150'],
            [local('160 实心对扣', '160 solid interlocking'), '160 × 18', '150'],
          ],
          source: { document: 'product', pages: [32, 35] },
        },
        {
          title: local('小弧形与半圆格栅', 'Shallow-curve and semicircular profiles'),
          summary: local('下列弧面型号均列 2900 mm 长。适合与同色平板并排比样，在侧光下比较弧面深浅。', 'The listed lengths for these curved profiles are 2900 mm. Compare them next to a matching flat panel under side lighting to see how the relief changes.'),
          headings: [local('款型', 'Profile'), profile, coverage],
          rows: [
            [local('54 小弧形', '54 shallow curve'), '54 × 13.5', fitToCheck],
            [local('82 小弧形', '82 shallow curve'), '82 × 13.5', fitToCheck],
            [local('160 内弧', '160 concave rib'), '160 × 15', '150'],
            [local('160 半圆', '160 semicircular rib'), '160 × 15', '150'],
            [local('150 四圆', '150 four rounded ribs'), '156 × 16', '150'],
          ],
          source: { document: 'product', pages: [34, 35] },
        },
        {
          title: local('竹木纤维集成平板', 'Integrated bamboo and wood-fibre flat panels'),
          headings: [width, length, thickness],
          rows: [
            ['600', '2440 / 2800', '7'],
            ['1220', '2440 / 2800', '8'],
            [local('按型号确认', 'Check selected model'), local('按型号确认', 'Check selected model'), '9'],
          ],
          source: { document: 'interior', pages: [21, 21] },
        },
        {
          title: local('小 V 缝集成平板', 'Small V-joint flat panels'),
          summary: local('综合画册中的 8 mm 小 V 缝平板为竹木纤维与 PVC 基材、PVC 覆膜。扣合后，两块平板之间可见细 V 缝。', 'The 8 mm small V-joint panel has a core of bamboo and wood fibres mixed with PVC, plus a PVC film on the face. A narrow V remains visible where panels meet.'),
          headings: [width, length, thickness],
          rows: [
            ['400', '2900', '8'],
            ['600', '2900', '8'],
          ],
          source: { document: 'product', pages: [38, 38] },
        },
      ],
      install: [
        {
          title: local('按实际覆盖宽排料', 'Plan by installed width'),
          text: local('先量格栅区净宽，再用对扣后的覆盖宽估算条数。试拼第一条和最后一条，检查端部裁切以及两端露出的肋纹。', 'Measure the clear width and estimate the number of strips using the installed coverage. Dry fit the first and last strips to check the end cuts and visible ribs.'),
        },
        {
          title: local('按基层选固定件', 'Match fixings to the substrate'),
          text: local('画册安装示例包括量尺、裁板、修边、背涂结构胶及卡扣固定。卡扣、自攻螺钉和饰条可按型号及现场基层核对配套。', 'The installation example shows measuring, cutting, trimming, applying adhesive to the back and fastening with clips. Match the clips, self-tapping screws and trim to the panel and substrate.'),
        },
        {
          title: local('整面铺装前对样', 'Check the flat-to-fluted junction'),
          text: local('平板与格栅交接处先做一段试拼，检查正面的高低差、颜色和收边条能盖住多少切口。门套或转角也按这个做法核对。', 'Dry fit a short section of flat panel against the grille to check the face heights, colour match and trim coverage. Repeat at door frames and corners.'),
        },
      ],
    },
    art: {
      copy: local(
        '条形吸音板由聚酯纤维底层、MDF 或 WPC 条和表面饰层组成。直条木纹适合客厅、书房和会议室整面铺装。圆弧条在侧光下轮廓更柔和。方块、曲线和镂空款也可做接待区或展陈墙的局部图案。',
        'Slatted acoustic panels combine a polyester-fibre backing with MDF or WPC slats and a decorative face. Straight slats suit full walls in living rooms, studies and meeting rooms. Rounded slats give a softer profile in side light. Square, curved and carved designs work as accents at receptions or displays.'
      ),
      application: local(
        '选直条时可拿两块样板并排，比对板内和跨板接缝处的条间距。选方块模块时先排好纹路方向。项目有吸声或混响指标时，询样可一并提供目标、铺设面积和安装方式，便于核对对应构造。',
        'Place two straight-slat samples side by side to compare the gap across the joint with the gaps within each panel. Lay out square modules first to check the pattern direction. For projects with acoustic targets, include the target, coverage and mounting method in your enquiry.'
      ),
      highlights: [
        [local('长板长度', 'Long panel lengths'), local('2400 / 2700 / 3000 mm', '2400 / 2700 / 3000 mm')],
        [local('方形模块', 'Square modules'), local('600 × 600 × 21 mm', '600 × 600 × 21 mm')],
        [local('直条款图示截面宽', 'Straight-slat section widths'), local('405 / 605 mm', '405 / 605 mm')],
        [local('直条宽 × 条间净距', 'Straight slat width × clear gap'), local('25 × 15 mm / 27 × 13 mm', '25 × 15 mm / 27 × 13 mm')],
        [local('条形饰面', 'Slat finishes'), local('PVC 木纹膜 / 科技木皮 / 天然木皮', 'PVC wood-grain film / engineered veneer / natural veneer')],
      ],
      sections: [
        {
          title: local('方板与长板规格', 'Square and long panel formats'),
          headings: [local('板幅', 'Format'), local('画册标注（mm）', 'Catalogue dimensions (mm)')],
          rows: [
            [local('方形模块', 'Square module'), '600 × 600 × 21'],
            [local('长板', 'Long panel'), local('长度 2400 / 2700 / 3000，宽度和厚度按型号确认', 'Lengths 2400 / 2700 / 3000. Confirm width and thickness for the selected model.')],
          ],
          source: { document: 'product', pages: [40, 40] },
        },
        {
          title: local('直条、圆弧条的截面', 'Straight and rounded slat sections'),
          summary: local('条宽及条间净距取自截面图。两块板靠齐后，可核对跨板接缝与板内条间距是否一致。', 'Slat widths and clear gaps are taken from the drawings. Bring two sheets together to check whether the gap at the joint matches the gaps within each sheet.'),
          headings: [local('条形', 'Slat profile'), local('截面宽（mm）', 'Section width (mm)'), local('条宽 / 净距（mm）', 'Slat width / clear gap (mm)')],
          rows: [
            [local('直条', 'Straight'), '605', '25 / 15'],
            [local('直条', 'Straight'), '605', '27 / 13'],
            [local('直条', 'Straight'), '405', '25 / 15'],
            [local('直条', 'Straight'), '405', '27 / 13'],
            [local('圆弧条', 'Rounded'), '605', '25 / 15'],
          ],
          source: { document: 'product', pages: [40, 40] },
        },
        {
          title: local('直条的三种饰面', 'Three finishes for straight slats'),
          headings: [local('饰面', 'Face'), local('样板示例', 'Sample finishes')],
          rows: [
            [local('PVC 木纹膜', 'PVC wood-grain film'), local('皇家柚木、黄枫木、欧洲胡桃', 'Royal teak, yellow maple, European walnut')],
            [local('科技木皮', 'Engineered veneer'), local('美国橡木、洗白橡、烟熏橡木', 'American oak, washed white oak, smoked oak')],
            [local('天然木皮', 'Natural veneer'), local('红橡木、白橡木、胡桃木', 'Red oak, white oak, walnut')],
          ],
          source: { document: 'product', pages: [41, 43] },
        },
        {
          title: local('曲线、方块与镂空图案', 'Curved, square and cut-out designs'),
          headings: [local('造型', 'Design'), local('样板示例', 'Catalogue samples')],
          rows: [
            [local('曲线木纹条', 'Curved wood-look slats'), local('PVC 木纹膜款，含波浪线和交叉曲线两种示例', 'Two PVC wood-grain film examples with waves and crossing curves')],
            [local('方形模块', 'Square modules'), local('方形 1–4 为不同方向的直线，方形 5 为圆形线纹，方形 6 为波浪线', 'Squares 1–4 use straight lines in different directions. Square 5 uses circles and Square 6 uses waves.')],
            [local('镂空雕花', 'Carved cut-outs'), local('样品 1–10，包括格纹、几何镂空和人字纹，聚酯纤维底层上覆 WPC 饰面', 'Samples 1–10 show lattice, geometric cut-outs and chevron patterns, with a WPC face on a polyester-fibre backing.')],
          ],
          source: { document: 'product', pages: [44, 47] },
        },
      ],
      install: [
        {
          title: local('跨板对齐图案', 'Align the pattern across panels'),
          text: local('直条板先试拼两块，核对条间距、底毡颜色和饰面纹路。方形模块可先平铺试排，标好每块的方向再上墙。', 'Dry fit two slatted sheets to check the gap, backing colour and grain. Lay square modules out flat and mark their orientation before mounting.'),
        },
        {
          title: local('按板型核对固定方式', 'Check the mounting for the chosen panel'),
          text: local('确定板材厚度和墙面基层后，核对固定方式、开口及端头收边。在转角或插座附近，先比对裁切后的条纹完整度。', 'With the panel thickness and substrate known, check the fixings and the details at openings and exposed ends. Plan cuts at corners and outlets against the slat layout.'),
        },
        {
          title: local('有声学要求时', 'For rooms with acoustic targets'),
          text: local('询样时提供吸声或混响目标、拟铺面积和安装构造，以便核对对应构造的实测数据。', 'Include any absorption or reverberation target, the proposed coverage and the mounting assembly in your enquiry so the relevant test data can be checked.'),
        },
      ],
    },
  };
})();
