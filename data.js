window.SITE_DATA = (function () {

  /* ---------- 分类定义（编号与顺序固定，不得更改） ---------- */
  const CATEGORIES = [
    {
      id: 'aigc',
      num: '01',
      name: { zh: 'AIGC 运营设计', en: 'AIGC & Operation' },
      accent: '#8b5cf6' // 紫色
    },
    {
      id: 'brand',
      num: '02',
      name: { zh: '品牌设计', en: 'Brand Design' },
      accent: '#e3cf7e' // 柔和黄
    },
    {
      id: 'app',
      num: '03',
      name: { zh: 'APP 设计', en: 'APP & UX' },
      accent: '#f0a24a' // 琥珀橙
    },
    {
      id: 'ip',
      num: '04',
      name: { zh: 'IP 设计', en: 'IP & Character' },
      accent: '#8fc7ee' // 浅蓝
    },
    {
      id: 'internship',
      num: '05',
      name: { zh: '实习作品', en: 'Internship Archive' },
      accent: '#9ed6a5' // 柔和绿
    }
  ];

  /* ---------- 项目数据 ----------
     tier: 'A' 核心案例(完整详情) | 'B' 补充案例(紧凑详情) | 'C' 实习档案
     featured: 1-4 为首页精选顺序，null 为仅档案收录
     thumb: [文件, object-position] —— 从长图拼版中取景，不修改原图
  ------------------------------------------------------------ */
  const PROJECTS = [
    {
      slug: 'ai-planet',
      num: '01',
      category: 'aigc',
      tier: 'A',
      featured: 1,
      title: { zh: 'AI星球计划', en: 'AI Planet Plan' },
      subtitle: {
        zh: 'AI 伙伴运营活动设计',
        en: 'AI Companion Campaign Design'
      },
      date: { zh: '2026.07 – 2026.08', en: 'Jul 2026 – Aug 2026' },
      role: { zh: '运营设计师', en: 'Operation Designer' },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      value: {
        zh: '从「AI 工具」到「AI 伙伴」——一次覆盖用户调研、增长策略、活动 KV、传播矩阵与数据复盘的完整运营设计。',
        en: 'From “AI tool” to “AI companion” — a full operation-design cycle covering research, growth strategy, key visuals, communication and data review.'
      },
      keywords: {
        zh: ['AIGC 生成', '运营策划', '用户调研', '活动 KV', '数据复盘'],
        en: ['AIGC', 'Campaign', 'User Research', 'Key Visual', 'Data Review']
      },
      boards: [
        'ai-planet/optimized/ai-planet-part-01.webp',
        'ai-planet/optimized/ai-planet-part-02.webp',
        'ai-planet/optimized/ai-planet-part-03.webp',
        'ai-planet/optimized/ai-planet-part-04.webp',
        'ai-planet/optimized/ai-planet-part-05.webp',
        'ai-planet/optimized/ai-planet-part-06.webp',
        'ai-planet/optimized/ai-planet-part-07.webp',
        'ai-planet/optimized/ai-planet-part-08.webp',
        'ai-planet/optimized/ai-planet-part-09.webp',
        'ai-planet/optimized/ai-planet-part-10.webp',
        'ai-planet/optimized/ai-planet-part-11.webp',
        'ai-planet/optimized/ai-planet-part-12.webp',
        'ai-planet/optimized/ai-planet-part-13.webp',
        'ai-planet/optimized/ai-planet-part-14.webp',
        'ai-planet/optimized/ai-planet-part-15.webp',
        'ai-planet/optimized/ai-planet-part-16.webp',
        'ai-planet/optimized/ai-planet-part-17.webp'
      ],
      thumb: { file: 'ai-planet/optimized/ai-planet-part-01.webp', pos: '50% 3%', parts: [
        'ai-planet/optimized/ai-planet-part-01.webp',
        'ai-planet/optimized/ai-planet-part-02.webp',
        'ai-planet/optimized/ai-planet-part-03.webp',
        'ai-planet/optimized/ai-planet-part-04.webp',
        'ai-planet/optimized/ai-planet-part-05.webp',
        'ai-planet/optimized/ai-planet-part-06.webp',
        'ai-planet/optimized/ai-planet-part-07.webp',
        'ai-planet/optimized/ai-planet-part-08.webp',
        'ai-planet/optimized/ai-planet-part-09.webp',
        'ai-planet/optimized/ai-planet-part-10.webp',
        'ai-planet/optimized/ai-planet-part-11.webp',
        'ai-planet/optimized/ai-planet-part-12.webp',
        'ai-planet/optimized/ai-planet-part-13.webp',
        'ai-planet/optimized/ai-planet-part-14.webp',
        'ai-planet/optimized/ai-planet-part-15.webp',
        'ai-planet/optimized/ai-planet-part-16.webp',
        'ai-planet/optimized/ai-planet-part-17.webp'
      ] },
      /* 以下章节标题均识别自原始长图，为真实信息；正文待作者补充 */
      sections: [
        { zh: '项目背景：从 AI 工具到 AI 伙伴', en: 'Background: From AI Tool to AI Companion' },
        { zh: '竞品分析', en: 'Competitive Analysis' },
        { zh: 'AI 情感化生态机会探索', en: 'Emotional AI Ecosystem Opportunities' },
        { zh: '用户调研', en: 'User Research' },
        { zh: '三类核心用户画像', en: 'Three Core Personas' },
        { zh: '用户旅程图', en: 'User Journey Map' },
        { zh: '三大核心洞察', en: 'Three Key Insights' },
        { zh: 'AI 星球增长策略', en: 'Growth Strategy' },
        { zh: '30 天 AI 星球探索计划', en: '30-Day Exploration Plan' },
        { zh: '主 KV：欢迎来到 AI 星球', en: 'Key Visual: Welcome to AI Planet' },
        { zh: 'AI 伙伴设计', en: 'AI Companion Design' },
        { zh: '品牌视觉系统', en: 'Visual Identity System' },
        { zh: '活动首页设计', en: 'Campaign Landing Page' },
        { zh: '任务成长体系', en: 'Task & Growth System' },
        { zh: 'UGC 传播设计', en: 'UGC Communication Design' },
        { zh: '运营传播矩阵', en: 'Communication Matrix' },
        { zh: '数据复盘', en: 'Data Review' },
        { zh: '项目总结', en: 'Conclusion' }
      ],
      todo: ['AI 及设计工具清单', 'Prompt 迭代记录', '成果数据', '项目视频（如有）']
    },

    {
      slug: 'spark-ai-video',
      num: '02',
      category: 'aigc',
      tier: 'A',
      featured: null,
      internshipRef: 'spark', // 与实习档案交叉引用，实习区不重复展示
      title: { zh: '火花思维 · AI 视频', en: 'Spark Thinking · AI Video' },
      subtitle: {
        zh: '实习项目 · AIGC 视频工作流',
        en: 'Internship · AIGC Video Workflow'
      },
      date: { zh: '2026.01 – 2026.04', en: 'Jan 2026 – Apr 2026' },
      role: { zh: 'UI 原画师', en: 'UI Original Painter' },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      value: {
        zh: '真实业务场景下的 AI 视频制作：从分镜规划、生成筛选到镜头控制与成片产出。',
        en: 'AI video production in a real business context — from storyboard planning and generation curation to shot control and final output.'
      },
      keywords: {
        zh: ['AI 视频', '分镜规划', '生成筛选', '镜头控制', '成片产出'],
        en: ['AI Video', 'Storyboard', 'Curation', 'Shot Control', 'Final Cut']
      },
      boards: [
        'spark-ai-video/optimized/spark-part-01.webp',
        'spark-ai-video/optimized/spark-part-02.webp',
        'spark-ai-video/optimized/spark-part-03.webp',
        'spark-ai-video/optimized/spark-part-04.webp',
        'spark-ai-video/optimized/spark-part-05.webp',
        'spark-ai-video/optimized/spark-part-06.webp',
        'spark-ai-video/optimized/spark-part-07.webp',
        'spark-ai-video/optimized/spark-part-08.webp',
        'spark-ai-video/optimized/spark-part-09.webp',
        'spark-ai-video/optimized/spark-part-10.webp',
        'spark-ai-video/optimized/spark-part-11.webp',
        'spark-ai-video/optimized/spark-part-12.webp',
        'spark-ai-video/optimized/spark-part-13.webp',
        'spark-ai-video/optimized/spark-part-14.webp',
        'spark-ai-video/optimized/spark-part-15.webp',
        'spark-ai-video/optimized/spark-part-16.webp',
        'spark-ai-video/optimized/spark-part-17.webp'
      ],
      thumb: { file: 'spark-ai-video/optimized/spark-part-01.webp', pos: '50% 38%', parts: [
        'spark-ai-video/optimized/spark-part-01.webp',
        'spark-ai-video/optimized/spark-part-02.webp',
        'spark-ai-video/optimized/spark-part-03.webp',
        'spark-ai-video/optimized/spark-part-04.webp',
        'spark-ai-video/optimized/spark-part-05.webp',
        'spark-ai-video/optimized/spark-part-06.webp',
        'spark-ai-video/optimized/spark-part-07.webp',
        'spark-ai-video/optimized/spark-part-08.webp',
        'spark-ai-video/optimized/spark-part-09.webp',
        'spark-ai-video/optimized/spark-part-10.webp',
        'spark-ai-video/optimized/spark-part-11.webp',
        'spark-ai-video/optimized/spark-part-12.webp',
        'spark-ai-video/optimized/spark-part-13.webp',
        'spark-ai-video/optimized/spark-part-14.webp',
        'spark-ai-video/optimized/spark-part-15.webp',
        'spark-ai-video/optimized/spark-part-16.webp',
        'spark-ai-video/optimized/spark-part-17.webp'
      ] },
      sections: [
        { zh: '项目背景', en: 'Background' },
        { zh: '使用群体', en: 'Target Users' },
        { zh: '体验地图', en: 'Experience Map' },
        { zh: '制作流程：分镜与生成', en: 'Workflow: Storyboard & Generation' },
        { zh: '问题解决：效率优化', en: 'Problem Solving: Efficiency' },
        { zh: '问题解决：沟通协作', en: 'Problem Solving: Collaboration' },
        { zh: '问题解决：镜头控制', en: 'Problem Solving: Shot Control' },
        { zh: '结果产出', en: 'Final Output' }
      ],
      todo: ['所属部门/业务方向', 'AI 及设计工具清单', '视频成片（mp4 或链接）', '可公开范围说明']
    },

    {
      slug: 'huiboyuntong',
      num: '02',
      category: 'aigc',
      tier: 'A',
      featured: 2,
      title: { zh: '慧博云通 · AI 电商视频', en: 'Hybotone · AI E-Commerce Video' },
      subtitle: {
        zh: '实习项目 · AI 电商视频与大模型测试',
        en: 'Internship · AI E-Commerce Video & LLM Testing'
      },
      date: { zh: '2026.05 – 2026.09', en: 'May 2026 – Sep 2026' },
      role: { zh: '视觉设计师', en: 'Visual Designer' },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      value: {
        zh: '独立使用 AI 工具进行商品电商展示视频生成，参与视频生成工作流与大模型测试，提炼可用共性提示词。',
        en: 'Used AI tools independently to generate e-commerce product videos, participated in workflow and LLM testing, distilled reusable prompt keywords.'
      },
      keywords: {
        zh: ['AI 视频', '电商展示', '大模型测试', '提示词工程', '工作流优化'],
        en: ['AI Video', 'E-Commerce', 'LLM Testing', 'Prompt Engineering', 'Workflow']
      },
      boards: [
        'huiboyuntong/optimized/huiboyuntong-part-01.webp',
        'huiboyuntong/optimized/huiboyuntong-part-02.webp',
        'huiboyuntong/optimized/huiboyuntong-part-03.webp',
        'huiboyuntong/optimized/huiboyuntong-part-04.webp',
        'huiboyuntong/optimized/huiboyuntong-part-05.webp',
        'huiboyuntong/optimized/huiboyuntong-part-06.webp',
        'huiboyuntong/optimized/huiboyuntong-part-07.webp',
        'huiboyuntong/optimized/huiboyuntong-part-08.webp',
        'huiboyuntong/optimized/huiboyuntong-part-09.webp',
        'huiboyuntong/optimized/huiboyuntong-part-10.webp',
        'huiboyuntong/optimized/huiboyuntong-part-11.webp',
        'huiboyuntong/optimized/huiboyuntong-part-12.webp',
        'huiboyuntong/optimized/huiboyuntong-part-13.webp',
        'huiboyuntong/optimized/huiboyuntong-part-14.webp',
        'huiboyuntong/optimized/huiboyuntong-part-15.webp',
        'huiboyuntong/optimized/huiboyuntong-part-16.webp',
        'huiboyuntong/optimized/huiboyuntong-part-17.webp'
      ],
      thumb: { file: 'huiboyuntong/optimized/huiboyuntong-part-01.webp', pos: '50% 50%', parts: [
        'huiboyuntong/optimized/huiboyuntong-part-01.webp',
        'huiboyuntong/optimized/huiboyuntong-part-02.webp',
        'huiboyuntong/optimized/huiboyuntong-part-03.webp',
        'huiboyuntong/optimized/huiboyuntong-part-04.webp',
        'huiboyuntong/optimized/huiboyuntong-part-05.webp',
        'huiboyuntong/optimized/huiboyuntong-part-06.webp',
        'huiboyuntong/optimized/huiboyuntong-part-07.webp',
        'huiboyuntong/optimized/huiboyuntong-part-08.webp',
        'huiboyuntong/optimized/huiboyuntong-part-09.webp',
        'huiboyuntong/optimized/huiboyuntong-part-10.webp',
        'huiboyuntong/optimized/huiboyuntong-part-11.webp',
        'huiboyuntong/optimized/huiboyuntong-part-12.webp',
        'huiboyuntong/optimized/huiboyuntong-part-13.webp',
        'huiboyuntong/optimized/huiboyuntong-part-14.webp',
        'huiboyuntong/optimized/huiboyuntong-part-15.webp',
        'huiboyuntong/optimized/huiboyuntong-part-16.webp',
        'huiboyuntong/optimized/huiboyuntong-part-17.webp'
      ] },
      sections: [
        { zh: '项目背景', en: 'Background' },
        { zh: 'AI 电商视频生成', en: 'AI E-Commerce Video Generation' },
        { zh: '视频生成工作流测试', en: 'Video Generation Workflow Testing' },
        { zh: '大模型测试与验证', en: 'Large Model Testing & Validation' },
        { zh: '共性提示词提炼', en: 'Common Prompt Distillation' },
        { zh: 'AI 打标协作', en: 'AI Data Labeling Collaboration' },
        { zh: '结果产出', en: 'Final Output' }
      ],
      todo: ['代表性成果数据', '可公开范围说明', '项目视频（mp4 或链接）'],
      videos: [
        { src: 'videos/optimized/dissolve-1.mp4', poster: 'videos/posters/dissolve-1.webp', title: { zh: '元素消散', en: 'Element Dissolve' } },
        { src: 'videos/optimized/dissolve-2.mp4', poster: 'videos/posters/dissolve-2.webp', title: { zh: '元素消散 2', en: 'Element Dissolve 2' } },
        { src: 'videos/optimized/light-carving.mp4', poster: 'videos/posters/light-carving.webp', title: { zh: '光源雕刻', en: 'Light Carving' } },
        { src: 'videos/optimized/body-wipe.mp4', poster: 'videos/posters/body-wipe.webp', title: { zh: '肢体遮挡过场', en: 'Body Wipe Transition' } }
      ]
    },

    {
      slug: 'meow-coffee',
      num: '03',
      category: 'brand',
      tier: 'A',
      featured: null,
      title: { zh: '猫咖啡 MEOW COFFEE', en: 'MEOW COFFEE' },
      subtitle: { zh: '咖啡品牌全案设计', en: 'Coffee Brand Identity' },
      date: { zh: '2026.07 – 2026.08', en: 'Jul 2026 – Aug 2026' },
      role: { zh: '品牌设计师', en: 'Brand Designer' },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      value: {
        zh: '一只猫的温度——从 LOGO 到门店空间、包装系统、菜单海报与小程序的完整咖啡品牌。',
        en: 'The warmth of a cat — a complete coffee brand from logo to storefront, packaging, menus and mini-app.'
      },
      keywords: {
        zh: ['品牌识别', '包装系统', '空间应用', '小程序', '节日 Campaign'],
        en: ['Identity', 'Packaging', 'Retail Space', 'Mini App', 'Campaign']
      },
      boards: [
        'meow-coffee/optimized/meow-coffee-part-01.webp',
        'meow-coffee/optimized/meow-coffee-part-02.webp',
        'meow-coffee/optimized/meow-coffee-part-03.webp',
        'meow-coffee/optimized/meow-coffee-part-04.webp',
        'meow-coffee/optimized/meow-coffee-part-05.webp',
        'meow-coffee/optimized/meow-coffee-part-06.webp',
        'meow-coffee/optimized/meow-coffee-part-07.webp',
        'meow-coffee/optimized/meow-coffee-part-08.webp',
        'meow-coffee/optimized/meow-coffee-part-09.webp',
        'meow-coffee/optimized/meow-coffee-part-10.webp',
        'meow-coffee/optimized/meow-coffee-part-11.webp',
        'meow-coffee/optimized/meow-coffee-part-12.webp',
        'meow-coffee/optimized/meow-coffee-part-13.webp',
        'meow-coffee/optimized/meow-coffee-part-14.webp',
        'meow-coffee/optimized/meow-coffee-part-15.webp',
        'meow-coffee/optimized/meow-coffee-part-16.webp',
        'meow-coffee/optimized/meow-coffee-part-17.webp'
      ],
      thumb: { file: 'meow-coffee/optimized/meow-coffee-part-01.webp', pos: '50% 10%', parts: [
        'meow-coffee/optimized/meow-coffee-part-01.webp',
        'meow-coffee/optimized/meow-coffee-part-02.webp',
        'meow-coffee/optimized/meow-coffee-part-03.webp',
        'meow-coffee/optimized/meow-coffee-part-04.webp',
        'meow-coffee/optimized/meow-coffee-part-05.webp',
        'meow-coffee/optimized/meow-coffee-part-06.webp',
        'meow-coffee/optimized/meow-coffee-part-07.webp',
        'meow-coffee/optimized/meow-coffee-part-08.webp',
        'meow-coffee/optimized/meow-coffee-part-09.webp',
        'meow-coffee/optimized/meow-coffee-part-10.webp',
        'meow-coffee/optimized/meow-coffee-part-11.webp',
        'meow-coffee/optimized/meow-coffee-part-12.webp',
        'meow-coffee/optimized/meow-coffee-part-13.webp',
        'meow-coffee/optimized/meow-coffee-part-14.webp',
        'meow-coffee/optimized/meow-coffee-part-15.webp',
        'meow-coffee/optimized/meow-coffee-part-16.webp',
        'meow-coffee/optimized/meow-coffee-part-17.webp'
      ] },
      sections: [
        { zh: '品牌概念', en: 'Brand Concept' },
        { zh: 'LOGO 与视觉识别', en: 'Logo & Visual Identity' },
        { zh: '色彩系统', en: 'Color System' },
        { zh: '门店空间应用', en: 'Storefront & Interior' },
        { zh: '菜单与海报', en: 'Menu & Posters' },
        { zh: '包装系统', en: 'Packaging System' },
        { zh: '图标系统', en: 'Icon System' },
        { zh: '小程序界面', en: 'Mini-App Interface' },
        { zh: '圣诞 Campaign', en: 'Christmas Campaign' },
        { zh: '周边延展', en: 'Merchandise' }
      ],
      todo: ['项目时间', '担任角色', '品牌定位与用户洞察正文', '工具清单', '项目背景说明']
    },

    {
      slug: 'muse-ai',
      num: '04',
      category: 'app',
      tier: 'A',
      featured: 4,
      title: { zh: 'Muse AI', en: 'Muse AI' },
      subtitle: { zh: 'APP / UIUX 设计', en: 'APP & UIUX Design' },
      date: { zh: '2026.06 – 2026.07', en: 'Jun 2026 – Jul 2026' },
      role: { zh: 'UIUX 设计师', en: 'UIUX Designer' },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      value: {
        zh: '深色语境下的 AI 应用界面——从用户研究到字体与界面规范的完整产品设计。',
        en: 'An AI application in a dark interface context — from user research to typography and UI specifications.'
      },
      keywords: {
        zh: ['UI / UX', '深色界面', '设计规范', '交互设计'],
        en: ['UI / UX', 'Dark UI', 'Design Specs', 'Interaction']
      },
      boards: [
        'muse-ai/optimized/muse-ai-part-01.webp',
        'muse-ai/optimized/muse-ai-part-02.webp',
        'muse-ai/optimized/muse-ai-part-03.webp',
        'muse-ai/optimized/muse-ai-part-04.webp',
        'muse-ai/optimized/muse-ai-part-05.webp',
        'muse-ai/optimized/muse-ai-part-06.webp',
        'muse-ai/optimized/muse-ai-part-07.webp',
        'muse-ai/optimized/muse-ai-part-08.webp',
        'muse-ai/optimized/muse-ai-part-09.webp',
        'muse-ai/optimized/muse-ai-part-10.webp',
        'muse-ai/optimized/muse-ai-part-11.webp',
        'muse-ai/optimized/muse-ai-part-12.webp',
        'muse-ai/optimized/muse-ai-part-13.webp',
        'muse-ai/optimized/muse-ai-part-14.webp',
        'muse-ai/optimized/muse-ai-part-15.webp',
        'muse-ai/optimized/muse-ai-part-16.webp',
        'muse-ai/optimized/muse-ai-part-17.webp'
      ],
      thumb: { file: 'muse-ai/optimized/muse-ai-part-01.webp', pos: '50% 4%', parts: [
        'muse-ai/optimized/muse-ai-part-01.webp',
        'muse-ai/optimized/muse-ai-part-02.webp',
        'muse-ai/optimized/muse-ai-part-03.webp',
        'muse-ai/optimized/muse-ai-part-04.webp',
        'muse-ai/optimized/muse-ai-part-05.webp',
        'muse-ai/optimized/muse-ai-part-06.webp',
        'muse-ai/optimized/muse-ai-part-07.webp',
        'muse-ai/optimized/muse-ai-part-08.webp',
        'muse-ai/optimized/muse-ai-part-09.webp',
        'muse-ai/optimized/muse-ai-part-10.webp',
        'muse-ai/optimized/muse-ai-part-11.webp',
        'muse-ai/optimized/muse-ai-part-12.webp',
        'muse-ai/optimized/muse-ai-part-13.webp',
        'muse-ai/optimized/muse-ai-part-14.webp',
        'muse-ai/optimized/muse-ai-part-15.webp',
        'muse-ai/optimized/muse-ai-part-16.webp',
        'muse-ai/optimized/muse-ai-part-17.webp'
      ] },
      sections: [
        { zh: '产品定位', en: 'Product Positioning' },
        { zh: '用户研究', en: 'User Research' },
        { zh: '信息架构与用户流程', en: 'IA & User Flow' },
        { zh: '设计规范：Inter Display 字体系统', en: 'Design Specs: Inter Display Typography' },
        { zh: '核心页面', en: 'Key Screens' },
        { zh: '组件与交互', en: 'Components & Interaction' },
        { zh: '设计复盘', en: 'Retrospective' }
      ],
      todo: ['产品定位正文（长图小字待确认）', '工具清单', '演示录屏（如有）']
    },

    {
      slug: 'melora',
      num: '03',
      category: 'brand',
      tier: 'A',
      featured: 3,
      title: { zh: 'MELORA', en: 'MELORA' },
      subtitle: { zh: '烘焙品牌设计', en: 'Bakery Brand Design' },
      date: { zh: '2026.07 – 2026.08', en: 'Jul 2026 – Aug 2026' },
      role: { zh: '品牌设计师', en: 'Brand Designer' },
      value: {
        zh: '以 Curiosity / Creativity / Warmth / Joy 为品牌价值的烘焙品牌视觉系统。',
        en: 'A bakery brand system built on the values of Curiosity, Creativity, Warmth and Joy.'
      },
      keywords: {
        zh: ['品牌价值观', '包装系统', '色彩规范', '海报', 'APP 界面'],
        en: ['Brand Values', 'Packaging', 'Color System', 'Posters', 'App UI']
      },
      boards: [
        'melora/optimized/melora-part-01.webp',
        'melora/optimized/melora-part-02.webp',
        'melora/optimized/melora-part-03.webp',
        'melora/optimized/melora-part-04.webp',
        'melora/optimized/melora-part-05.webp',
        'melora/optimized/melora-part-06.webp',
        'melora/optimized/melora-part-07.webp',
        'melora/optimized/melora-part-08.webp',
        'melora/optimized/melora-part-09.webp',
        'melora/optimized/melora-part-10.webp',
        'melora/optimized/melora-part-11.webp',
        'melora/optimized/melora-part-12.webp',
        'melora/optimized/melora-part-13.webp',
        'melora/optimized/melora-part-14.webp',
        'melora/optimized/melora-part-15.webp',
        'melora/optimized/melora-part-16.webp',
        'melora/optimized/melora-part-17.webp'
      ],
      thumb: { file: 'melora/optimized/melora-part-01.webp', pos: '50% 2%', parts: [
        'melora/optimized/melora-part-01.webp',
        'melora/optimized/melora-part-02.webp',
        'melora/optimized/melora-part-03.webp',
        'melora/optimized/melora-part-04.webp',
        'melora/optimized/melora-part-05.webp',
        'melora/optimized/melora-part-06.webp',
        'melora/optimized/melora-part-07.webp',
        'melora/optimized/melora-part-08.webp',
        'melora/optimized/melora-part-09.webp',
        'melora/optimized/melora-part-10.webp',
        'melora/optimized/melora-part-11.webp',
        'melora/optimized/melora-part-12.webp',
        'melora/optimized/melora-part-13.webp',
        'melora/optimized/melora-part-14.webp',
        'melora/optimized/melora-part-15.webp',
        'melora/optimized/melora-part-16.webp',
        'melora/optimized/melora-part-17.webp'
      ] },
      sections: [
        { zh: '品牌价值观：Curiosity / Creativity / Warmth / Joy', en: 'Brand Values' },
        { zh: '色彩系统：Brown / Butter / Orange / Cream', en: 'Color System' },
        { zh: '品牌字体：MiSans', en: 'Brand Typeface: MiSans' },
        { zh: '包装系统', en: 'Packaging System' },
        { zh: '海报与物料', en: 'Posters & Collateral' },
        { zh: 'APP 界面', en: 'App Interface' }
      ],
      todo: ['品牌定位与市场洞察正文', '工具清单']
    },

    {
      slug: 'pajama-party',
      num: '06',
      category: 'ip',
      tier: 'B',
      featured: null,
      title: { zh: '睡衣派对', en: 'Pajama Party' },
      subtitle: {
        zh: '「嘘，是奇幻世界的睡衣派对」IP 形象设计',
        en: '“A Pajama Party in a Fantasy World” Character IP'
      },
      date: { zh: '2026.07 – 2026.08', en: 'Jul 2026 – Aug 2026' },
      role: { zh: 'IP 设计师', en: 'IP Designer' },
      value: {
        zh: '一套奇幻世界观下的角色 IP 系统：角色设定、三视图、表情服装体系与周边场景延展。',
        en: 'A character IP system in a fantasy world — character sheets, three-view turnarounds, expressions, outfits and merchandise extensions.'
      },
      keywords: {
        zh: ['角色设定', '三视图', '表情系统', '盲盒周边', '场景应用'],
        en: ['Character Design', 'Turnaround', 'Expressions', 'Blind Box', 'Applications']
      },
      boards: [
        'pajama-party/optimized/IP1-part-01.webp',
        'pajama-party/optimized/IP1-part-02.webp',
        'pajama-party/optimized/IP1-part-03.webp',
        'pajama-party/optimized/IP1-part-04.webp',
        'pajama-party/optimized/IP1-part-05.webp',
        'pajama-party/optimized/IP1-part-06.webp',
        'pajama-party/optimized/IP1-part-07.webp',
        'pajama-party/optimized/IP1-part-08.webp',
        'pajama-party/optimized/IP1-part-09.webp',
        'pajama-party/optimized/IP1-part-10.webp',
        'pajama-party/optimized/IP1-part-11.webp',
        'pajama-party/optimized/IP1-part-12.webp',
        'pajama-party/optimized/IP1-part-13.webp',
        'pajama-party/optimized/IP1-part-14.webp',
        'pajama-party/optimized/IP1-part-15.webp',
        'pajama-party/optimized/IP1-part-16.webp',
        'pajama-party/optimized/IP1-part-17.webp',
        'pajama-party/optimized/IP2-part-01.webp',
        'pajama-party/optimized/IP2-part-02.webp',
        'pajama-party/optimized/IP2-part-03.webp',
        'pajama-party/optimized/IP2-part-04.webp',
        'pajama-party/optimized/IP2-part-05.webp',
        'pajama-party/optimized/IP2-part-06.webp',
        'pajama-party/optimized/IP2-part-07.webp',
        'pajama-party/optimized/IP2-part-08.webp',
        'pajama-party/optimized/IP2-part-09.webp',
        'pajama-party/optimized/IP2-part-10.webp',
        'pajama-party/optimized/IP2-part-11.webp',
        'pajama-party/optimized/IP2-part-12.webp',
        'pajama-party/optimized/IP2-part-13.webp',
        'pajama-party/optimized/IP2-part-14.webp',
        'pajama-party/optimized/IP2-part-15.webp',
        'pajama-party/optimized/IP2-part-16.webp',
        'pajama-party/optimized/IP2-part-17.webp'
      ],
      thumb: { file: 'pajama-party/optimized/IP2-part-01.webp', pos: '50% 5%', parts: [
        'pajama-party/optimized/IP2-part-01.webp',
        'pajama-party/optimized/IP2-part-02.webp',
        'pajama-party/optimized/IP2-part-03.webp',
        'pajama-party/optimized/IP2-part-04.webp',
        'pajama-party/optimized/IP2-part-05.webp',
        'pajama-party/optimized/IP2-part-06.webp',
        'pajama-party/optimized/IP2-part-07.webp',
        'pajama-party/optimized/IP2-part-08.webp',
        'pajama-party/optimized/IP2-part-09.webp',
        'pajama-party/optimized/IP2-part-10.webp',
        'pajama-party/optimized/IP2-part-11.webp',
        'pajama-party/optimized/IP2-part-12.webp',
        'pajama-party/optimized/IP2-part-13.webp',
        'pajama-party/optimized/IP2-part-14.webp',
        'pajama-party/optimized/IP2-part-15.webp',
        'pajama-party/optimized/IP2-part-16.webp',
        'pajama-party/optimized/IP2-part-17.webp'
      ] },
      sections: [
        { zh: 'IP 背景与角色定位', en: 'IP Background & Positioning' },
        { zh: '角色设定（含「天使云云」等角色）', en: 'Character Sheets (incl. “Angel Yunyun”)' },
        { zh: '三视图与造型推导', en: 'Turnarounds & Form Development' },
        { zh: '表情与服装系统', en: 'Expression & Outfit System' },
        { zh: '主 KV：嘘，是奇幻世界的睡衣派对', en: 'Key Visual' },
        { zh: '周边延展：水杯 / 帆布包 / 盲盒 / 贴纸卡牌', en: 'Merchandise: Cups / Tote / Blind Box / Stickers' },
        { zh: '户外场景应用', en: 'Outdoor Applications' }
      ],
      todo: ['项目时间', '担任角色', '各角色名称与设定正文（长图小字待确认）', '工具清单']
    }
  ];

  /* ---------- 实习档案（C级，不制作长篇案例页） ---------- */
  const INTERNSHIPS = [
    {
      id: 'spark',
      company: { zh: '火花思维', en: 'Spark Thinking' },
      companyFull: { zh: '火花思维教育科技有限公司', en: 'Spark Thinking Education Technology Co., Ltd.' },
      period: { zh: '2026.01 – 2026.04', en: 'Jan 2026 – Apr 2026' },
      role: { zh: 'UI 原画设计师', en: 'UI Original Painter Designer' },
      department: { zh: 'AI 教学视频 / 课件设计 / 物料制作', en: 'AI Educational Video / Courseware / Marketing Material' },
      duties: {
        zh: ['独立使用 AI 工具辅助完成 AI 教学视频的制作', '独立制作多个单元课程教材封面封底等的设计并落地', '配合设计师进行素材的日常切图与美工', '独立制作教学内容所需的场景原画设计'],
        en: ['Used AI tools independently to produce AI educational videos', 'Designed and delivered textbook covers and back covers for multiple course units', 'Collaborated with designers on daily asset slicing and image refinement', 'Created scene original paintings for educational content independently']
      },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      outcomes: { zh: 'TODO · 代表性成果待补充', en: 'TODO · Key outcomes TBC' },
      disclosure: { zh: 'TODO · 可公开范围说明待补充', en: 'TODO · Disclosure notes TBC' },
      thumb: { file: 'spark-ai-video/optimized/spark-part-01.webp', pos: '50% 8%', parts: [
        'spark-ai-video/optimized/spark-part-01.webp',
        'spark-ai-video/optimized/spark-part-02.webp',
        'spark-ai-video/optimized/spark-part-03.webp',
        'spark-ai-video/optimized/spark-part-04.webp',
        'spark-ai-video/optimized/spark-part-05.webp',
        'spark-ai-video/optimized/spark-part-06.webp',
        'spark-ai-video/optimized/spark-part-07.webp',
        'spark-ai-video/optimized/spark-part-08.webp',
        'spark-ai-video/optimized/spark-part-09.webp',
        'spark-ai-video/optimized/spark-part-10.webp',
        'spark-ai-video/optimized/spark-part-11.webp',
        'spark-ai-video/optimized/spark-part-12.webp',
        'spark-ai-video/optimized/spark-part-13.webp',
        'spark-ai-video/optimized/spark-part-14.webp',
        'spark-ai-video/optimized/spark-part-15.webp',
        'spark-ai-video/optimized/spark-part-16.webp',
        'spark-ai-video/optimized/spark-part-17.webp'
      ] },
      /* AI 视频已作为 AIGC 核心案例展示，此处仅保留链接，不重复建页 */
      linkedProject: 'spark-ai-video'
    },
    {
      id: 'tech-ai-video',
      company: { zh: '慧博云通', en: 'Hybotone' },
      companyFull: { zh: '慧博云通科技有限公司', en: 'Hybotone Technology Co., Ltd.' },
      period: { zh: '2026.05 – 2026.09', en: 'May 2026 – Sep 2026' },
      role: { zh: '视觉设计师', en: 'Visual Designer' },
      department: { zh: 'AI 电商视频 / 大模型测试', en: 'AI E-Commerce Video / LLM Testing' },
      duties: {
        zh: ['独立使用 AI 工具进行商品电商展示视频的生成', '参与公司内部视频生成工作流与大模型的测试', '在测试过程中验证并总结提炼出可用的共性提示词', '配合设计师进行 AI 的打标'],
        en: ['Used AI tools independently to generate e-commerce product display videos', 'Participated in internal video generation workflow and large model testing', 'Verified and distilled reusable common prompt keywords during testing', 'Collaborated with designers on AI data labeling']
      },
      tools: { zh: 'PS · AI · Figma · ChatGPT', en: 'PS · AI · Figma · ChatGPT' },
      outcomes: { zh: 'TODO · 代表性成果待补充', en: 'TODO · Key outcomes TBC' },
      disclosure: { zh: 'TODO · 可公开范围说明待补充', en: 'TODO · Disclosure notes TBC' },
      thumb: { file: 'huiboyuntong/optimized/huiboyuntong-part-01.webp', pos: '50% 50%', parts: [
        'huiboyuntong/optimized/huiboyuntong-part-01.webp',
        'huiboyuntong/optimized/huiboyuntong-part-02.webp',
        'huiboyuntong/optimized/huiboyuntong-part-03.webp',
        'huiboyuntong/optimized/huiboyuntong-part-04.webp',
        'huiboyuntong/optimized/huiboyuntong-part-05.webp',
        'huiboyuntong/optimized/huiboyuntong-part-06.webp',
        'huiboyuntong/optimized/huiboyuntong-part-07.webp',
        'huiboyuntong/optimized/huiboyuntong-part-08.webp',
        'huiboyuntong/optimized/huiboyuntong-part-09.webp',
        'huiboyuntong/optimized/huiboyuntong-part-10.webp',
        'huiboyuntong/optimized/huiboyuntong-part-11.webp',
        'huiboyuntong/optimized/huiboyuntong-part-12.webp',
        'huiboyuntong/optimized/huiboyuntong-part-13.webp',
        'huiboyuntong/optimized/huiboyuntong-part-14.webp',
        'huiboyuntong/optimized/huiboyuntong-part-15.webp',
        'huiboyuntong/optimized/huiboyuntong-part-16.webp',
        'huiboyuntong/optimized/huiboyuntong-part-17.webp'
      ] },
      linkedProject: 'huiboyuntong'
    }
  ];

  /* ---------- 全站文案（中英文独立配置） ---------- */
  const I18N = {
    zh: {
      nav: { works: '精选作品', archive: '作品档案', about: '关于我', contact: '联系' },
      hero: {
        tagA: 'AIGC CREATIVE DESIGNER',
        tagB: 'VISUAL STORYTELLER',
        intro: '探索生成式 AI 如何重塑视觉概念、动态影像与创意工作流。',
        ctaWorks: '探索精选作品',
        ctaAbout: '关于我 ↗',
        cloud: 'CREATIVE ARCHIVE CLOUD'
      },
      sections: {
        works: { num: '01', title: 'SELECTED WORKS', zh: '精选作品' },
        workflow: { num: '02', title: 'CREATIVE WORKFLOW', zh: '创意工作流' },
        archive: { num: '03', title: 'WORK ARCHIVE', zh: '作品档案' },
        about: { num: '04', title: 'ABOUT', zh: '关于我' },
        experience: { num: '05', title: 'EXPERIENCE', zh: '实习经历' },
        contact: { num: '06', title: 'CONTACT', zh: '联系' }
      },
      workflow: [
        { t: '需求与策划', d: '明确目标、受众与内容方向' },
        { t: 'Prompt 设计与迭代', d: '关键词结构设计 · 多轮测试' },
        { t: '生成与筛选', d: '批量生成 · 审美与标准筛选' },
        { t: '人工修整', d: '细节修正 · 视觉统一' },
        { t: '剪辑与动态', d: '节奏 · 动效 · 成片' },
        { t: '发布与复盘', d: '上线 · 数据 · 工作流优化' }
      ],
      labels: {
        date: '时间', role: '角色', tools: '工具', keywords: '关键词', phone: '电话',
        viewCase: '查看案例 ↗', projects: '个项目', backHome: '← 返回首页',
        nextProject: '下一个项目', todo: '待补充', fullBoard: '项目完整长图',
        outline: '项目结构', linkedCase: '查看完整案例 ↗', company: '公司',
        period: '时间', department: '部门', duties: '核心职责', outcomes: '代表成果',
        disclosure: '公开说明', more: '了解更多 ↗', expandHint: '悬停或点击展开'
      },
      about: {
        lead: '你好，我是姜懿珊，一名以 AIGC 创意设计为核心的视觉设计师。',
        photo: 'jiangyishan.webp',
        bio: '我关注生成式 AI 如何参与创意构思、图像与视频生产，以及最终的视觉交付。通过 Prompt 迭代、内容筛选、人工精修与动态设计，我将 AI 生成能力转化为完整且统一的视觉表达。除 AIGC 内容创作外，我也具备品牌、APP 与 IP 设计经验，希望在技术与设计之间创造更具辨识度的视觉体验。',
        capsTitle: '能力范围',
        caps: ['AIGC 图像与视频生成', '运营视觉与内容策划', '脚本与分镜', 'Prompt 设计与迭代', '人工修整与视觉统一', '视频剪辑与动态设计', '品牌视觉识别', 'APP / UIUX 设计', 'IP 角色设计', 'IP 设计', '品牌设计', 'UI 设计'],
        toolsTitle: '工具',
        tools: 'Figma · Adobe Creative Suite (PS / AI / PR / AE) · ComfyUI · Stable Diffusion WebUI',
        eduTitle: '教育背景',
        edu: '湖北工业大学 · 艺术设计学院 · 视觉传达设计 · 2027 届本科'
      },
      contact: {
        title: 'LET’S CREATE',
        sub: '正在寻找 AIGC 创意 / AI 视频 / 视觉设计方向的机会。',
        email: '1063814724@qq.com',
        phone: '18971693270',
        socials: 'TODO · 社交链接（Behance / 站酷 / 小红书等）'
      },
      footer: '© 2026 Jiang Yishan 姜懿珊 · Creative Intelligence Archive',
      langBtn: 'EN'
    },

    en: {
      nav: { works: 'Works', archive: 'Archive', about: 'About', contact: 'Contact' },
      hero: {
        tagA: 'AIGC CREATIVE DESIGNER',
        tagB: 'VISUAL STORYTELLER',
        intro: 'Exploring how generative AI transforms visual concepts, moving images and creative workflows.',
        ctaWorks: 'Explore Selected Works',
        ctaAbout: 'About Me ↗',
        cloud: 'CREATIVE ARCHIVE CLOUD'
      },
      sections: {
        works: { num: '01', title: 'SELECTED WORKS', zh: 'Selected Works' },
        workflow: { num: '02', title: 'CREATIVE WORKFLOW', zh: 'Creative Workflow' },
        archive: { num: '03', title: 'WORK ARCHIVE', zh: 'Work Archive' },
        about: { num: '04', title: 'ABOUT', zh: 'About' },
        experience: { num: '05', title: 'EXPERIENCE', zh: 'Experience' },
        contact: { num: '06', title: 'CONTACT', zh: 'Contact' }
      },
      workflow: [
        { t: 'Brief & Planning', d: 'Goals, audience, direction' },
        { t: 'Prompt Design', d: 'Keyword structure · iteration' },
        { t: 'Generate & Curate', d: 'Batch output · curation' },
        { t: 'Human Refinement', d: 'Detail fixes · consistency' },
        { t: 'Edit & Motion', d: 'Rhythm · motion · final cut' },
        { t: 'Publish & Review', d: 'Launch · data · optimize' }
      ],
      labels: {
        date: 'Date', role: 'Role', tools: 'Tools', keywords: 'Keywords', phone: 'Phone',
        viewCase: 'View Case ↗', projects: ' Projects', backHome: '← Back to Home',
        nextProject: 'Next Project', todo: 'TBC', fullBoard: 'Full Project Board',
        outline: 'Project Outline', linkedCase: 'View Full Case ↗', company: 'Company',
        period: 'Period', department: 'Department', duties: 'Responsibilities', outcomes: 'Outcomes',
        disclosure: 'Disclosure', more: 'Read More ↗', expandHint: 'Hover or tap to open'
      },
      about: {
        lead: "Hi, I'm Jiang Yishan, a visual designer centered on AIGC creative design.",
        photo: 'jiangyishan.webp',
        bio: 'I focus on how generative AI participates in creative ideation, image and video production, and final visual delivery. Through prompt iteration, content curation, human refinement and motion design, I transform AI generation capabilities into complete and unified visual expressions. Beyond AIGC content creation, I also have experience in brand, APP and IP design — aiming to create more distinctive visual experiences at the intersection of technology and design.',
        capsTitle: 'Capabilities',
        caps: ['AIGC Image & Video', 'Campaign Visuals & Content', 'Script & Storyboard', 'Prompt Design & Iteration', 'Human Refinement', 'Video Editing & Motion', 'Brand Identity', 'APP / UIUX Design', 'IP Character Design', 'IP Design', 'Brand Design', 'UI Design'],
        toolsTitle: 'Tools',
        tools: 'Figma · Adobe Creative Suite (PS / AI / PR / AE) · ComfyUI · Stable Diffusion WebUI',
        eduTitle: 'Education',
        edu: 'Hubei University of Technology · School of Art & Design · Visual Communication Design · Class of 2027'
      },
      contact: {
        title: 'LET’S CREATE',
        sub: 'Open to AIGC creative / AI video / visual design opportunities.',
        email: '1063814724@qq.com',
        phone: '18971693270',
        socials: 'TODO · Socials (Behance / Zcool / RED etc.)'
      },
      footer: '© 2026 Jiang Yishan · Creative Intelligence Archive',
      langBtn: '中'
    }
  };

  return { CATEGORIES, PROJECTS, INTERNSHIPS, I18N };
})();
