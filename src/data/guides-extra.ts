import type { GuideArticle } from './guide-types';

export const EXTRA_EXISTING_GUIDES: GuideArticle[] = [
  {
    slug: 'ladder-node-selection-guide',
    title: '梯子节点推荐与选择方法：适合日常使用的性价比方案',
    category: '机场节点专题',
    description: '面向日常查资料、跨区办公与流媒体用户，拆解梯子节点推荐逻辑与高性价比梯子节点的筛选步骤。',
    answerFirst:
      '挑选梯子节点的核心是“按场景定流量，按运营商选入口”。日常查资料与办公每月 50GB–120GB 已足够，优先选择 ¥15–¥22/月、支持 1x 倍率且兼容全平台客户端的专线或 BGP 优化机场。',
    publishedAt: '2026-11-16',
    updatedAt: '2026-12-08',
    readMinutes: 5,
    keywords: ['梯子节点推荐', '性价比高的梯子节点', '适合日常使用的机场节点'],
    relatedBrands: ['edgenova', 'jilianyun', 'kuaili'],
    relatedGuideSlugs: ['airport-node-recommendation-guide', 'cost-effective-airport-guide', 'monthly-vs-annual-plan'],
    relatedTopics: [{ label: '机场节点排行榜', href: '/rankings/' }, { label: '便宜与高性价比节点', href: '/cheap-nodes/' }],
    sections: [
      {
        heading: '一、明确自己的日常使用强度',
        paragraphs: [
          '很多用户一上来就买 500GB 甚至 1TB 套餐，结果每月实际只用掉 40GB。先估算自身场景：纯网页检索、AI 对话与收发邮件，每月 50GB–100GB 绰绰有余；如果叠加日常 1080P/4K 流媒体观看与远程同步，建议选择 120GB–250GB 档位。',
        ],
      },
      {
        heading: '二、三步筛出适合自己的梯子节点',
        paragraphs: ['按照以下顺序筛选，可以大幅降低踩坑概率：'],
        bullets: [
          '第一步看线路：晚高峰（20:00–23:30）要用得顺畅，优先选择 IPLC、IEPL 或 BGP+专线组合架构。',
          '第二步看客户端：Windows/macOS 推荐 Clash Verge Rev，iPhone 推荐 Shadowrocket，下单前确认支持通用订阅。',
          '第三步看月付实测：先买 1 个月，重点观察白天和晚高峰的网页首屏打开速度与是否频繁断连。',
        ],
      },
    ],
  },
  {
    slug: 'vpn-node-recommendation-guide',
    title: 'VPN 节点推荐指南：高速稳定 VPN 节点怎么选择',
    category: '机场节点专题',
    description: '解答 VPN 节点怎么选择、ChatGPT 可用节点选择要点，以及如何区分专线机场节点与传统商业 VPN。',
    answerFirst:
      '在中文网络环境下追求低延迟与晚高峰稳定，优先考虑采用 IPLC/IEPL 专线架构的订阅制节点服务（俗称机场）；选节点时需兼顾延迟、丢包率以及 AI/流媒体落地地区兼容性。',
    publishedAt: '2026-11-17',
    updatedAt: '2026-12-08',
    readMinutes: 5,
    keywords: ['VPN 节点推荐', 'VPN 节点怎么选择', 'ChatGPT 可用节点选择'],
    relatedBrands: ['edgenova', 'lightyear', 'kosing'],
    relatedGuideSlugs: ['airport-vs-vpn-difference', 'ai-chatgpt-gemini-claude-node-guide', 'region-hk-jp-sg-us-node-comparison'],
    relatedTopics: [{ label: 'VPN 节点与海外出口专题', href: '/vpn-nodes/' }, { label: '节点选购完整指南', href: '/guide/' }],
    sections: [
      {
        heading: '一、选 VPN 节点时最容易忽略的三个因素',
        paragraphs: [
          '许多用户只看“有多少个国家”，却忽略了跨境传输路径。如果服务器全在公网直连，晚高峰即便节点再多也会大面积卡顿。',
        ],
        bullets: [
          '跨境传输方式：内网专线（IPLC/IEPL）能有效绕开公网国际出口拥堵。',
          '落地 IP 纯净度与地区：使用 ChatGPT、Claude 或流媒体服务时，需避开受限地区并选择落地干净的节点。',
          '分流规则支持：通过客户端规则仅代理海外流量，国内网站直连，能显著提升整体上网效率。',
        ],
      },
      {
        heading: '二、ChatGPT 等 AI 工具节点选择要点',
        paragraphs: [
          '访问 AI 服务对 IP 所在地和风控信誉较为敏感。建议在客户端中为 AI 域名单独指定稳定的日本、新加坡、台湾或美国落地节点，并避免频繁在多个国家之间秒切，减少触发账号风控的概率。',
        ],
      },
    ],
  },
  {
    slug: 'airport-line-types',
    title: '机场节点线路分类介绍：直连、中转、CN2 GIA、IPLC 与 IEPL 全解析',
    category: '网络线路专题',
    description: '全面科普五大机场线路分类的底层原理、成本结构与晚高峰表现差异。',
    answerFirst:
      '机场线路按跨境路径可分为普通公网直连、优化公网直连（如 CN2 GIA）、国内 BGP 中转以及内网专线（IPLC/IEPL）。日常主力推荐优先选 IPLC/IEPL 专线或 BGP+专线组合。',
    publishedAt: '2026-11-21',
    updatedAt: '2026-12-08',
    readMinutes: 6,
    keywords: ['机场线路推荐', '机场节点线路有什么区别'],
    relatedBrands: ['edgenova', 'jilianyun', 'speedworld', 'kuaili'],
    relatedGuideSlugs: ['what-is-iepl', 'what-is-bgp-transit', 'what-is-iplc', 'why-evening-peak-slows-down'],
    relatedTopics: [{ label: '节点线路技术知识库', href: '/node-lines/' }],
    diagram: {
      src: '/images/diagrams/iplc-iepl-architecture.svg',
      alt: 'IPLC 专线、IEPL 专线、BGP 中转与普通公网直连线路架构对比图',
      caption: '图：机场节点主流线路跨境架构差异',
    },
    sections: [
      {
        heading: '一、公网直连与 CN2 GIA',
        paragraphs: [
          '普通直连从用户宽带直接连接海外 VPS，价格低但晚高峰极易绕路和丢包。CN2 GIA 是中国电信的高等级精品公网路由，对电信宽带直连友好，但在跨运营商（移动/联通）场景下表现不及多线 BGP 入口。',
        ],
      },
      {
        heading: '二、BGP 中转与 IPLC/IEPL 内网专线',
        paragraphs: [
          'BGP 中转先通过国内三网优化机房接入，再转发海外，能大幅降低跨网波动；IPLC 与 IEPL 则通过点对点物理或以太网专线直通海外落地，绕开公网拥堵，是当前高端高速稳定机场的核心基建。',
        ],
      },
    ],
  },
  {
    slug: 'what-is-iplc',
    title: 'IPLC 专线是什么？为什么高端机场主打 IPLC 节点',
    category: '网络线路专题',
    description: '深入解释 IPLC 国际私用出租线路的技术含义、优势、成本特征与典型代表品牌。',
    answerFirst:
      'IPLC（International Private Leased Circuit，国际私用出租线路）是点对点的跨境物理内网专线。由于流量不经过拥堵的公网国际出口，延迟更低、抖动更小，晚高峰稳定性显著高于普通直连。',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-09',
    readMinutes: 5,
    keywords: ['IPLC 机场推荐', 'IPLC 专线是什么'],
    relatedBrands: ['edgenova', 'jilianyun', 'lightyear', 'liulianyun'],
    relatedGuideSlugs: ['what-is-iepl', 'what-is-bgp-transit', 'airport-line-types'],
    relatedTopics: [{ label: '节点线路技术知识库', href: '/node-lines/' }, { label: '机场节点排行榜', href: '/rankings/' }],
    sections: [
      {
        heading: '一、IPLC 的传输路径特点',
        paragraphs: [
          '普通公网流量出海需要经过运营商骨干网的公共国际出口，每逢晚上 20:00 后带宽争抢激烈；而 IPLC 在国内入口机房与海外落地机房之间建立了专用通道，端到端路径固定且跳数极少。',
        ],
      },
      {
        heading: '二、选购 IPLC 机场时要注意什么',
        paragraphs: [
          '需要关注两点：一是国内入口是否对电信、联通、移动三网都有良好接入（如配合多站 BGP 入口）；二是节点流量倍率是否为 1x，避免因为专线成本高而被迫承受 3x–5x 的隐性扣费。',
        ],
      },
    ],
  },
  {
    slug: 'sing-box-guide',
    title: 'sing-box 订阅使用指南：轻量高效的跨平台统一代理核心',
    category: '客户端专题',
    description: '面向进阶与多平台用户的 sing-box 入门介绍，涵盖内存优势、协议支持与订阅导入方式。',
    answerFirst:
      'sing-box 是新一代跨平台通用代理平台，覆盖 Windows、macOS、iOS 与 Android，以低内存占用和前沿协议支持著称，适合追求轻量化和跨端统一配置的用户。',
    publishedAt: '2026-11-30',
    updatedAt: '2026-12-08',
    readMinutes: 5,
    keywords: ['sing-box 订阅使用指南', 'sing-box 客户端', 'sing-box 节点推荐'],
    relatedBrands: ['lightyear', 'kosing', 'edgenova'],
    relatedGuideSlugs: ['clash-verge-rev-guide', 'mihomo-subscription-guide', 'shadowrocket-guide'],
    relatedTopics: [{ label: '全平台客户端教程专题', href: '/clients/' }],
    sections: [
      {
        heading: '一、sing-box 的核心适用人群',
        paragraphs: [
          '如果你希望在电脑和手机上使用同一套底层协议引擎，或者经常使用 VLESS、Hysteria 2 等现代协议且希望客户端后台占用更低，sing-box（及其图形化客户端如 SFI/SFA、Hiddify、GUI.for.SingBox）是理想选择。',
        ],
      },
      {
        heading: '二、导入机场订阅时的注意事项',
        paragraphs: [
          '部分机场面板直接提供 sing-box 专用订阅链接；若仅提供通用/Clash 订阅，请使用支持自动解析的图形化 sing-box 客户端导入，避免手写 JSON 出错。',
        ],
      },
    ],
  },
  {
    slug: 'how-to-calculate-traffic',
    title: '机场套餐流量怎么计算？不同使用场景月流量估算表',
    category: '选购专题',
    description: '帮助用户准确估算网页浏览、AI 工具、高清视频与远程开发每月所需的机场流量配额。',
    answerFirst:
      '在 1x 标准倍率下：轻度图文与 AI 对话约需 30GB–60GB/月；日常工作加适度 1080P 视频约需 100GB–200GB/月；高频 4K 流媒体与大文件同步建议准备 300GB–500GB/月以上。',
    publishedAt: '2026-12-02',
    updatedAt: '2026-12-08',
    readMinutes: 4,
    keywords: ['机场套餐流量怎么计算', '100GB 流量够用吗'],
    relatedBrands: ['jilianyun', 'edgenova', 'speedworld'],
    relatedGuideSlugs: ['what-is-node-multiplier', 'cost-effective-airport-guide', 'monthly-vs-annual-plan'],
    relatedTopics: [{ label: '12 家机场套餐横向对比', href: '/plans/' }],
    sections: [
      {
        heading: '一、常见场景单位流量消耗参考',
        paragraphs: [
          '网页检索、文档阅读与 ChatGPT 文字对话非常省流量，每天高强度使用数小时，一个月往往也不超过 30GB；真正吃流量的是高清视频与云端大文件同步：1080P 视频每小时约消耗 1.5GB–3GB，4K 视频每小时可达 7GB–15GB。',
        ],
      },
      {
        heading: '二、开启正确分流可节省 50% 以上流量',
        paragraphs: [
          '务必使用客户端的“规则分流模式（Rule）”，确保国内影音、网盘与系统更新直接走本地宽带，避免白白消耗机场套餐流量。',
        ],
      },
    ],
  },
  {
    slug: 'how-to-judge-node-stability',
    title: '如何判断机场节点是否稳定？普通用户可落地的 4 项自测法',
    category: '选购专题',
    description: '不依赖夸张测速图，教你用 4 个简单日常动作亲自检验机场节点的真实稳定性。',
    answerFirst:
      '判断节点稳定与否，只需连续 3 天在晚高峰 20:30–22:30 观察四件事：常用网页是否秒开、高清视频拖动进度条是否迅速起播、AI 对话长回复是否中断、以及不同地区节点切换后连通率是否一致。',
    publishedAt: '2026-12-03',
    updatedAt: '2026-12-08',
    readMinutes: 5,
    keywords: ['如何判断机场节点是否稳定', '稳定机场测试'],
    relatedBrands: ['edgenova', 'jilianyun', 'dalaoyun'],
    relatedGuideSlugs: ['how-to-choose-fast-stable-airport', 'airport-node-speed-test-guide', 'why-evening-peak-slows-down'],
    relatedTopics: [{ label: '节点测试与质量判断', href: '/node-testing/' }],
    sections: [
      {
        heading: '一、避开“白天测速很好、晚上没法用”的误区',
        paragraphs: [
          '工作日上午网络空闲时，绝大多数机场都能跑出不错的成绩。真正拉开差距的是晚高峰和周末夜间，测试时一定要把重心放在晚上八点到十一点半。',
        ],
      },
      {
        heading: '二、观察节点群组健康度而非单一节点',
        paragraphs: [
          '偶尔单个节点维护属于正常运维，但如果一个地区整组节点连续数日大面积超时且无公告说明，就需要及时准备备用订阅了。',
        ],
      },
    ],
  },
  {
    slug: 'airport-vs-vpn-difference',
    title: '机场节点与传统 VPN 有什么区别？一篇讲清原理与选型',
    category: '选购专题',
    description: '对比订阅制机场节点与传统海外商业 VPN 在协议、跨境线路、分流精细度与价格上的核心区别。',
    answerFirst:
      '传统商业 VPN 多采用全局加密隧道与公网直连，在复杂跨境网络环境下易受晚高峰干扰；而机场节点依托 Clash/Mihomo/Shadowrocket 等工具与 IPLC/IEPL 专线，具备更精细的国内外分流能力、更低延迟和更高性价比。',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-08',
    readMinutes: 5,
    keywords: ['机场节点与 VPN 有什么区别', 'VPN 节点推荐'],
    relatedBrands: ['edgenova', 'jilianyun', 'kosing'],
    relatedGuideSlugs: ['vpn-node-recommendation-guide', 'free-airport-node-safety-guide', 'airport-node-recommendation-guide'],
    relatedTopics: [{ label: 'VPN 节点专题', href: '/vpn-nodes/' }],
    sections: [
      {
        heading: '一、分流体验的巨大差异',
        paragraphs: [
          '传统 VPN 一旦开启，往往把国内外所有流量统一接管，导致访问本地网站变慢；机场节点结合规则分流，可以实现“国内直连秒开、海外自动走最优专线”，长期挂在后台几乎无感。',
        ],
      },
      {
        heading: '二、什么时候选机场节点更合适',
        paragraphs: [
          '对于绝大多数需要高频检索资料、使用 AI 工具、观看跨区视频以及在多台设备上流畅切换的中文用户，采用专线架构且月付 ¥15–¥25 起步的机场节点方案在速度、稳定性与成本上综合优势明显。',
        ],
      },
    ],
  },
];
