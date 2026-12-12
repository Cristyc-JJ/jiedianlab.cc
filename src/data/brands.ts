export type LineCategory = 'IPLC' | 'IEPL' | 'BGP' | 'HYBRID';
export type PlanBillingCycle = 'monthly' | 'quarterly' | 'semiannual' | 'annual' | 'onetime';

export interface BrandPlan {
  name: string;
  cycle: PlanBillingCycle;
  cycleLabel: string;
  priceDisplay: string;
  priceSort: number;
  traffic: string;
  multiplier: string;
  quarterlyRef?: string;
  semiannualRef?: string;
  annualRef?: string;
  note?: string;
  needsVerification?: boolean;
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface Brand {
  id: string;
  slug: string;
  order: number;
  featuredTier: 'primary' | 'secondary' | 'tertiary' | 'standard';
  tierBadge: string;
  name: string;
  enName: string;
  tagline: string;
  positioning: string;
  summary: string;
  detailedIntro: string[];
  lineType: string;
  lineCategories: LineCategory[];
  protocols: string[];
  protocolNote?: string;
  nodeCountRef: string;
  multiplier: string;
  deviceSupport: string;
  clients: string[];
  startingMonthlyPrice: number;
  startingMonthlyDisplay: string;
  startingTrafficDisplay: string;
  annualRefDisplay?: string;
  onetimeRefDisplay?: string;
  promoCode: string;
  promoNote: string;
  officialUrl: string;
  logoPath: string;
  coverPath: string;
  bannerPath: string;
  logoDisclaimer: string;
  verificationStatus: 'partially_verified' | 'reference_only';
  verificationNote: string;
  highlights: string[];
  scenarios: string[];
  selectionAdvice: string;
  plans: BrandPlan[];
  faqs: BrandFaq[];
  rankingTags: string[];
}

export const BRANDS: Brand[] = [
  {
    id: 'edgenova',
    slug: 'edgenova',
    order: 1,
    featuredTier: 'primary',
    tierBadge: '本站第一主推 · 全线 IPLC 专线',
    name: '边缘节点',
    enName: 'EdgeNova',
    tagline: '全线 IPLC 专线架构，统一 1x 流量倍率、200+ 全球节点与不限同时在线设备数',
    positioning: '全线 IPLC 专线节点主力机场',
    summary:
      '边缘节点（EdgeNova）主打全线 IPLC 专线与统一 1x 流量倍率，支持 V2Ray / Trojan / Shadowsocks，200+ 全球节点且不限同时在线设备数；标准月付 ¥22/120GB（8 折码 xk808 折后约 ¥17.6），另有限时年付 ¥89 与不限时一次性 200GB/¥168。',
    detailedIntro: [
      '边缘节点（EdgeNova）位列节点兰博综合推荐顺位第一，核心优势在于全线采用 IPLC 内网专线承载跨境流量，全节点统一 1x 流量倍率，且不限制同时在线设备数，非常适合同时拥有手机、电脑与平板的多端主力用户。',
      '协议层面支持 V2Ray、Trojan 与 Shadowsocks，能够顺畅导入 Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box 等主流客户端。200+ 全球参考节点覆盖香港、日本、新加坡、美国等主流地区，兼顾日常办公、跨区资料检索与流媒体访问。',
      '套餐形态覆盖完整：极界·标准套餐月付 ¥22（120GB/月，叠加 8 折优惠码 xk808 约 ¥17.6/月），另有限时年付套餐参考 ¥89/年（注：历史渠道亦存在 ¥98 记录，下单请以官网结算页为准）以及不限时流量套餐 ¥168/200GB，方便主力与备用灵活搭配。',
    ],
    lineType: '全线 IPLC 专线',
    lineCategories: ['IPLC'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    nodeCountRef: '200+ 全球节点（含港/日/新/美等主流地区）',
    multiplier: '1x（全节点统一 1x）',
    deviceSupport: '不限同时在线设备数',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 22,
    startingMonthlyDisplay: '¥22 / 月（8折约¥17.6）',
    startingTrafficDisplay: '120GB / 月',
    annualRefDisplay: '¥89 / 年（限时年付参考）',
    onetimeRefDisplay: '¥168 / 200GB（不限时）',
    promoCode: 'xk808',
    promoNote: '限时 8 折优惠码（月付 ¥22 折后约 ¥17.6/月，实际适用以官网结算页为准）',
    officialUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    logoPath: '/images/brands/edgenova/logo.webp',
    coverPath: '/images/brands/edgenova/cover.svg',
    bannerPath: '/images/brands/edgenova/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote:
      '已核对极界·标准套餐 ¥22/120GB、限时年付 ¥89/年、不限时 ¥168/200GB、V2Ray/Trojan/SS 协议、不限设备数与 8 折优惠码 xk808（具体实时价格以官网结算页为准）。',
    highlights: [
      '全线 IPLC 专线架构，全节点统一 1x 倍率，流量透明直观',
      '不限同时在线设备数，200+ 全球节点覆盖香港、日本、新加坡、美国等主流地区',
      '支持 V2Ray / Trojan / Shadowsocks，兼容桌面与移动端主流客户端',
      '兼顾月付（¥22/120GB）、限时年付（¥89）与不限时 200GB（¥168）三种周期形态',
    ],
    scenarios: [
      '需要长期稳定 IPLC 主力节点的上班族、开发者与跨境资料检索用户',
      '同时使用手机、电脑、平板且希望不限设备数与 1x 倍率透明计费的用户',
      '希望先月付实测，或直接入手 200GB 不限时流量包作备用线路的用户',
    ],
    selectionAdvice:
      '初次体验推荐选择极界·标准套餐（月付 ¥22/120GB，结账输入 8 折优惠码 xk808 折后约 ¥17.6/月）实测本地晚高峰表现；确认符合预期后再按需选购限时年付 ¥89 或不限时 200GB 流量包。',
    plans: [
      {
        name: '极界·标准套餐',
        cycle: 'monthly',
        cycleLabel: '月付',
        priceDisplay: '¥22 / 月（8折约¥17.6）',
        priceSort: 22,
        traffic: '120 GB / 月',
        multiplier: '1x',
        note: '全线 IPLC 1x 倍率，优惠码 xk808',
      },
      {
        name: '限时年付套餐',
        cycle: 'annual',
        cycleLabel: '年付',
        priceDisplay: '¥89 / 年',
        priceSort: 89,
        traffic: '以官网实时页为准',
        multiplier: '1x',
        note: '限时年付参考 ¥89/年（历史记录另见 ¥98，以官网结算页为准）',
      },
      {
        name: '不限时流量套餐',
        cycle: 'onetime',
        cycleLabel: '一次性',
        priceDisplay: '¥168',
        priceSort: 168,
        traffic: '200 GB（不限时）',
        multiplier: '1x',
        note: '一次性购买、不按月重置流量',
      },
    ],
    faqs: [
      {
        q: '边缘节点支持哪些协议与设备数？',
        a: '支持 V2Ray、Trojan 与 Shadowsocks 协议，且不限同时在线设备数，适配 Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box。',
      },
      {
        q: '边缘节点限时年付套餐和极界·标准套餐怎么选？',
        a: '初次使用建议先选极界·标准月付套餐（120GB/月，叠加 xk808 8 折约 ¥17.6）测试本地宽带晚高峰表现；轻度长期使用可在官网确认实时流量后选择 ¥89 限时年付。',
      },
      {
        q: '1x 流量倍率是什么意思？',
        a: '1x 表示实际消耗 1GB 流量即扣除 1GB 套餐额度，不存在高倍率加倍扣费。',
      },
    ],
    rankingTags: ['overall', 'highspeed', 'stable', 'value', 'iplc', 'beginner'],
  },
  {
    id: 'jilianyun',
    slug: 'jilianyun',
    order: 2,
    featuredTier: 'secondary',
    tierBadge: '本站第二推荐 · IPLC + BGP 多梯度',
    name: '极连云',
    enName: 'JiLianYun',
    tagline: '全 IPLC 专线结合多站 BGP 中转，100GB 至 1TB 完整月付/年付梯度且不限设备数',
    positioning: '全 IPLC 专线 + 多站 BGP 中转全梯度机场',
    summary:
      '极连云（JiLianYun）采用全 IPLC 专线与多站 BGP 中转架构，150+ 节点、1x 倍率且不限客户端数量；提供基础/进阶/旗舰/尊享（100GB–1TB）四档月付及对应年付，另有限时年付体验 ¥96（60GB/月）与不限时 600GB/¥399。',
    detailedIntro: [
      '极连云（JiLianYun）位列节点兰博第二推荐，核心竞争力在于“全 IPLC 专线 + 多站 BGP 中转”架构以及覆盖 100GB 到 1TB 的清晰全梯度套餐体系。国内电信、联通、移动用户先通过多站 BGP 就近接入，再经由 IPLC 专线出海，有效提升跨运营商接入体验。',
      '协议兼容 V2Ray、Trojan 与 Shadowsocks，全线维持 1x 标准倍率且不限制同时使用客户端数量。无论是轻度浏览还是重度 4K 视频与多端共享，都能清晰规划流量开销。',
      '套餐选择极为丰富：常规月付从 ¥18/100GB（基础套餐）到 ¥122/1TB（尊享套餐），长周期支持 1 年 8 折、2 年 7 折、3 年 6 折；此外还设有轻量限时年付 ¥96（60GB/月）与 ¥399/600GB 不限时大额按量包。',
    ],
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    lineCategories: ['IPLC', 'BGP', 'HYBRID'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    nodeCountRef: '150+ 全球主流地区节点',
    multiplier: '1x（晚高峰不限速）',
    deviceSupport: '不限同时使用客户端数量',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 18,
    startingMonthlyDisplay: '¥18 / 月起',
    startingTrafficDisplay: '100GB / 月起',
    annualRefDisplay: '¥96 / 年（60GB/月体验档）',
    onetimeRefDisplay: '¥399 / 600GB（不限时）',
    promoCode: 'JLY888',
    promoNote: '专享优惠码 JLY888；长周期支持 1 年 8 折 / 2 年 7 折 / 3 年 6 折',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    logoPath: '/images/brands/jilianyun/logo.webp',
    coverPath: '/images/brands/jilianyun/cover.svg',
    bannerPath: '/images/brands/jilianyun/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote:
      '已核对基础/进阶/旗舰/尊享四档月付与年付价格、¥96 年付体验档（60GB/月）、¥399/600GB 不限时包、V2Ray/Trojan/SS 协议及优惠码 JLY888（以官网实时页面为准）。',
    highlights: [
      '全 IPLC 专线叠加多站 BGP 中转，三网接入适应性均衡',
      '基础 100GB / 进阶 200GB / 旗舰 500GB / 尊享 1TB 四档梯度完整，均支持年付折上折',
      '1x 标准流量倍率且不限同时在线设备数，150+ 节点覆盖主流地区',
      '同时提供 ¥96/年（60GB/月）轻量体验档与 ¥399/600GB 不限时按量包',
    ],
    scenarios: [
      '每月流量需求在 100GB–1TB 之间、需要按需升降级套餐的个人与多端用户',
      '希望借助多站 BGP 优化电信/联通/移动三网接入体验的日常主力用户',
      '预算 ¥18/月起步或需要 600GB 大容量不限时备用包的用户',
    ],
    selectionAdvice:
      '常规浏览与办公选基础套餐 ¥18/100GB 或进阶套餐 ¥32/200GB 即可；有大流量视频或同步需求建议直接看旗舰 ¥61/500GB 或尊享 ¥122/1TB。结账时可使用优惠码 JLY888。',
    plans: [
      { name: '极连云·基础套餐', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥18 / 月', priceSort: 18, traffic: '100 GB / 月', multiplier: '1x', annualRef: '¥172.8/年', note: '1x 倍率，优惠码 JLY888' },
      { name: '极连云·进阶套餐', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥32 / 月', priceSort: 32, traffic: '200 GB / 月', multiplier: '1x', annualRef: '¥307.2/年', note: '适合日常办公与高清流媒体' },
      { name: '极连云·旗舰套餐', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥61 / 月', priceSort: 61, traffic: '500 GB / 月', multiplier: '1x', annualRef: '¥585.6/年', note: '大流量高性价比档位' },
      { name: '极连云·尊享套餐', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥122 / 月', priceSort: 122, traffic: '1.0 TB / 月', multiplier: '1x', annualRef: '¥1171.2/年', note: '重度多端共享与影音下载' },
      { name: '限时年付套餐体验', cycle: 'annual', cycleLabel: '年付', priceDisplay: '¥96 / 年', priceSort: 96, traffic: '60 GB / 月', multiplier: '1x', note: '轻量年付体验档' },
      { name: '极连云·不限时套餐', cycle: 'onetime', cycleLabel: '一次性', priceDisplay: '¥399', priceSort: 399, traffic: '600 GB（不限时）', multiplier: '1x', note: '一次性大额按量包，不自动重置' },
    ],
    faqs: [
      {
        q: '极连云支持退款或免费试用吗？',
        a: '参考资料标注无免费试用且不接受退款服务，建议初次使用先选 ¥18/月基础套餐进行本地实测。',
      },
      {
        q: '极连云的长周期折扣规则是什么？',
        a: '基础/进阶/旗舰/尊享四档常规套餐均支持长周期折扣（参考 1 年 8 折、2 年 7 折、3 年 6 折），并可核对优惠码 JLY888 抵扣情况。',
      },
    ],
    rankingTags: ['overall', 'highspeed', 'stable', 'value', 'cheap', 'iplc', 'beginner'],
  },
  {
    id: 'lightyear',
    slug: 'lightyear',
    order: 3,
    featuredTier: 'tertiary',
    tierBadge: '本站第三推荐 · 多协议物理专线',
    name: '光年梯',
    enName: 'Lightyear',
    tagline: '全程 IPLC 物理专线，支持 VLESS / Trojan / Hysteria 2 三大现代协议与独享专线',
    positioning: '多协议支持的全程 IPLC 物理专线机场',
    summary:
      '光年梯（Lightyear）采用全程 IPLC 物理专线并支持 VLESS / Trojan / Hysteria 2 协议，120+ 节点、1x 倍率且不限设备数；入门版 ¥18/110GB 起，设年付限时 ¥89（50GB/月）及独享私人专线 ¥680/月。',
    detailedIntro: [
      '光年梯（Lightyear）在节点兰博位居第三推荐，最鲜明的技术优势是“全程 IPLC 物理专线 + VLESS / Trojan / Hysteria 2 全现代协议栈”。对于使用 Clash Verge Rev（Mihomo 内核）、sing-box 或新版 Shadowrocket 的用户，可根据网络状况自由切换 TCP 与 QUIC/UDP 协议。',
      '全线维持 1x 标准流量倍率且不限制同时在线客户端数量。入门版 ¥18 即提供 110GB/月流量（略高于同价位常见的 100GB），向上提供晋级版 220GB、专业版 450GB 与至尊版 900GB 四档月付/年付方案。',
      '此外，光年梯还提供面向轻度长期用户的年付限时套餐（¥89/年，每月 50GB）以及面向高阶团队/定制用户的独享私人专线节点（¥680/月，500GB/月独享带宽）。',
    ],
    lineType: '全程 IPLC 物理专线',
    lineCategories: ['IPLC'],
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    nodeCountRef: '120+ 全球主流地区节点',
    multiplier: '1x（晚高峰不限速）',
    deviceSupport: '不限同时在线客户端数量',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 18,
    startingMonthlyDisplay: '¥18 / 月起',
    startingTrafficDisplay: '110GB / 月起',
    annualRefDisplay: '¥89 / 年（50GB/月限时档）',
    onetimeRefDisplay: '独享私人专线 ¥680 / 月',
    promoCode: 'GNT80',
    promoNote: '8 折优惠码 GNT80，支持叠加 1 年 8 折 / 2 年 7 折 / 3 年 6 折长周期优惠',
    officialUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    logoPath: '/images/brands/lightyear/logo.webp',
    coverPath: '/images/brands/lightyear/cover.svg',
    bannerPath: '/images/brands/lightyear/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote:
      '已核对入门/晋级/专业/至尊四档月付与年付价格、¥89/年限时档（50GB/月）、独享专线 ¥680/500GB、VLESS/Trojan/Hysteria 2 协议及 8 折码 GNT80。',
    highlights: [
      '同时支持 VLESS、Trojan 与 Hysteria 2 协议，弱网抗丢包与现代内核兼容领先',
      '全程 IPLC 物理专线配合 1x 倍率，不限设备数，入门 ¥18 即享 110GB/月',
      '110GB / 220GB / 450GB / 900GB 四档梯度完整，支持叠加长周期折扣',
      '提供 ¥89/年（50GB/月）轻量年付及 ¥680/月（500GB 独享）私人专线选项',
    ],
    scenarios: [
      '使用 Mihomo、Clash Verge Rev、sing-box 且希望体验 VLESS / Hysteria 2 的用户',
      '预算 ¥18/月起步、希望同价位拿到更高月流量（110GB）的日常用户',
      '需要独享私人专线带宽的高阶专业或小型团队用户',
    ],
    selectionAdvice:
      '建议先升级客户端至 Mihomo 内核或 sing-box，从入门版 ¥18/110GB 月付起步（叠加 8 折码 GNT80）；轻度长期使用可考虑 ¥89/年（50GB/月）限时档。',
    plans: [
      { name: '光年梯 入门版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥18 / 月', priceSort: 18, traffic: '110 GB / 月', multiplier: '1x', annualRef: '¥172.8/年', note: '1x 倍率，8 折码 GNT80' },
      { name: '光年梯 晋级版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥34 / 月', priceSort: 34, traffic: '220 GB / 月', multiplier: '1x', annualRef: '¥326.4/年', note: '可叠加长周期折扣' },
      { name: '光年梯 专业版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥68 / 月', priceSort: 68, traffic: '450 GB / 月', multiplier: '1x', annualRef: '¥652.8/年', note: '高流量办公与 4K 影音' },
      { name: '光年梯 至尊版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥130 / 月', priceSort: 130, traffic: '900 GB / 月', multiplier: '1x', annualRef: '¥1248/年', note: '重度多端流量档' },
      { name: '年付限时套餐', cycle: 'annual', cycleLabel: '年付', priceDisplay: '¥89 / 年', priceSort: 89, traffic: '50 GB / 月', multiplier: '1x', note: '每 30 天按购买日重置' },
      { name: '独享私人专线节点', cycle: 'onetime', cycleLabel: '独享/月', priceDisplay: '¥680 / 月', priceSort: 680, traffic: '500 GB / 月（独享）', multiplier: '1x', note: '私人专线独享带宽' },
    ],
    faqs: [
      {
        q: '使用光年梯的 Hysteria 2 协议需要什么客户端？',
        a: '建议使用 Clash Verge Rev（Mihomo 内核）、sing-box 或新版 Shadowrocket；已停更的旧版原版 Clash 内核不支持 Hysteria 2 与 VLESS。',
      },
      {
        q: '年付限时套餐 ¥89 的流量如何重置？',
        a: '参考资料标注为每月 50GB 流量，每 30 天按购买日周期重置，具体条款请以官网商店页为准。',
      },
    ],
    rankingTags: ['overall', 'highspeed', 'stable', 'value', 'cheap', 'iplc', 'beginner'],
  },
  {
    id: 'speedworld',
    slug: 'speedworld',
    order: 4,
    featuredTier: 'standard',
    tierBadge: 'IEPL 企业级专线 · 全周期大流量',
    name: '速界',
    enName: 'SpeedWorld',
    tagline: 'IEPL 企业级专线架构，极速/超速/光速/跃迁四档（150GB–1200GB）与月/季/半年/年全周期',
    positioning: 'IEPL 企业级专线大流量机场',
    summary:
      '速界（SpeedWorld）主打 IEPL 企业级专线，支持 V2Ray / Trojan，160+ 亚太与欧美节点且不限设备数（含主机）；提供极速版 ¥25/150GB 至跃迁版 ¥200/1200GB 四档，完整公布月付、季付、半年付与年付价格。',
    detailedIntro: [
      '速界（SpeedWorld）定位企业级 IEPL 专线高速通道，参考 160+ 主流亚太与欧美节点，不限制同时在线设备数（含 PS/Xbox 等游戏主机多端接入），协议支持 V2Ray 与 Trojan。',
      '其套餐设计面向中高流量需求，起步档“极速版”即提供 150GB/月（¥25/月、¥71/季、¥135/半年、¥255/年），向上提供 300GB 超速版、600GB 光速版与 1200GB 跃迁版，全周期标价透明。',
      '下单时可尝试使用专享优惠码 sujie888，具体折扣比例与客户端导入说明以官网结算页与用户中心公告为准。',
    ],
    lineType: 'IEPL 企业级专线',
    lineCategories: ['IEPL'],
    protocols: ['V2Ray', 'Trojan'],
    nodeCountRef: '160+ 主流亚太与欧美节点',
    multiplier: '以官网实时节点标注为准',
    deviceSupport: '不限同时在线设备数（含 PS/Xbox）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', '官方客户端'],
    startingMonthlyPrice: 25,
    startingMonthlyDisplay: '¥25 / 月起',
    startingTrafficDisplay: '150GB / 月起',
    annualRefDisplay: '¥255 / 年（极速版 150GB/月）',
    promoCode: 'sujie888',
    promoNote: '专享优惠码 sujie888（具体折扣比例以官网结算页为准）',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    logoPath: '/images/brands/speedworld/logo.webp',
    coverPath: '/images/brands/speedworld/cover.svg',
    bannerPath: '/images/brands/speedworld/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote:
      '已核对极速/超速/光速/跃迁四档月/季/半年/年价格、V2Ray/Trojan 协议、不限设备数及优惠码 sujie888（实时活动与客户端兼容以官网为准）。',
    highlights: [
      'IEPL 企业级专线，160+ 亚太与欧美节点且不限同时在线设备数',
      '极速 150GB / 超速 300GB / 光速 600GB / 跃迁 1200GB 大流量梯度清晰',
      '月付、季付、半年付、年付多周期标价完整透明',
    ],
    scenarios: [
      '每月流量需求 150GB–1200GB、需要稳定 IEPL 专线的中重度与多端用户',
      '需要同时覆盖桌面、手机与主机设备的家庭多终端用户',
    ],
    selectionAdvice:
      '建议先按极速版 ¥25/月（150GB）体验本地宽带表现，并确认官网当前客户端支持方式；稳定后按需选择季付、半年付或年付。',
    plans: [
      { name: '极速版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥25 / 月', priceSort: 25, traffic: '150 GB / 月', multiplier: '以官网为准', quarterlyRef: '¥71', semiannualRef: '¥135', annualRef: '¥255', note: '季¥71 / 半年¥135 / 年¥255' },
      { name: '超速版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥50 / 月', priceSort: 50, traffic: '300 GB / 月', multiplier: '以官网为准', quarterlyRef: '¥142', semiannualRef: '¥270', annualRef: '¥510', note: '季¥142 / 半年¥270 / 年¥510' },
      { name: '光速版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥100 / 月', priceSort: 100, traffic: '600 GB / 月', multiplier: '以官网为准', quarterlyRef: '¥285', semiannualRef: '¥540', annualRef: '¥1020', note: '季¥285 / 半年¥540 / 年¥1020' },
      { name: '跃迁版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥200 / 月', priceSort: 200, traffic: '1200 GB / 月', multiplier: '以官网为准', quarterlyRef: '¥570', annualRef: '¥2040', note: '季¥570 / 年¥2040，超大流量档' },
    ],
    faqs: [
      {
        q: '速界的季付和年付比月付划算吗？',
        a: '以极速版 150GB/月为例，月付 ¥25，季付 ¥71，半年付 ¥135，年付 ¥255（折合约 ¥21.25/月），长周期单价更低；建议先月付体验后再升级。',
      },
    ],
    rankingTags: ['overall', 'highspeed', 'stable', 'iepl'],
  },
  {
    id: 'kuaili',
    slug: 'kuaili',
    order: 5,
    featuredTier: 'standard',
    tierBadge: '¥15 低门槛 · BGP 三网优化',
    name: '快狸',
    enName: 'KuaiLi',
    tagline: 'BGP 三网优化中转叠加专线备份，月猩小包 ¥15/50GB 低门槛起步且不限设备数',
    positioning: '高性价比 BGP 三网优化中转机场',
    summary:
      '快狸（KuaiLi）采用 BGP 三网优化中转并配备专线备份，支持 V2Ray / Shadowsocks，140+ 节点且不限同时在线设备数；提供月猩小包 ¥15/50GB 至夜狸强化版 ¥95/500GB 四档月付。',
    detailedIntro: [
      '快狸（KuaiLi）面向高性价比与低门槛入门用户，采用“BGP 三网优化中转 + 专线备份”架构，140+ 节点覆盖美国、日本、新加坡等主流地区，协议支持 V2Ray 与 Shadowsocks 且不限同时在线设备数。',
      '四档月付定位分明：月猩小包 ¥15/50GB 极适合新手试错与轻度查资料；小狸基础版 ¥22/100GB 适合日常办公；灵狸标准版 ¥35/250GB 在单位流量成本上性价比极为突出；夜狸强化版 ¥95/500GB 覆盖高频影音需求。',
    ],
    lineType: 'BGP 三网优化中转 + 专线备份',
    lineCategories: ['BGP', 'HYBRID'],
    protocols: ['V2Ray', 'Shadowsocks'],
    nodeCountRef: '140+ 节点（含美/日/新等主流地区）',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '不限同时在线设备数',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 15,
    startingMonthlyDisplay: '¥15 / 月起',
    startingTrafficDisplay: '50GB / 月起',
    promoCode: 'kl888',
    promoNote: '专享优惠码 kl888（具体折扣以官网结算页为准）',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    logoPath: '/images/brands/kuaili/logo.webp',
    coverPath: '/images/brands/kuaili/cover.svg',
    bannerPath: '/images/brands/kuaili/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对四档月付名称与价格、V2Ray/SS 协议、不限设备数与优惠码 kl888（季/年付以官网为准）。',
    highlights: [
      '月猩小包 ¥15/50GB 低门槛入门，适合新手试错与轻度浏览',
      '灵狸标准版 ¥35/250GB 中档性价比突出，单位流量单价低',
      'BGP 三网优化中转结合专线备份，不限同时在线设备数',
    ],
    scenarios: [
      '预算 ¥15–¥35/月 的学生党、轻度日常用户与多设备备用用户',
      '每月需要 200GB+ 流量且追求低月费支出的高性价比用户',
    ],
    selectionAdvice:
      '初次体验可选月猩小包 ¥15/50GB 实测三网延迟；打算作为日常主力则优先考虑灵狸标准版 ¥35/250GB。',
    plans: [
      { name: '月猩小包', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥15 / 月', priceSort: 15, traffic: '50 GB / 月', multiplier: '以官网为准', note: '低预算新手入门档，优惠码 kl888' },
      { name: '小狸基础版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥22 / 月', priceSort: 22, traffic: '100 GB / 月', multiplier: '以官网为准', note: '日常办公与 AI 查询' },
      { name: '灵狸标准版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥35 / 月', priceSort: 35, traffic: '250 GB / 月', multiplier: '以官网为准', note: '性价比中大流量主力档' },
      { name: '夜狸强化版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥95 / 月', priceSort: 95, traffic: '500 GB / 月', multiplier: '以官网为准', note: '高频高清影音档' },
    ],
    faqs: [
      {
        q: 'BGP 三网优化中转和纯专线有什么区别？',
        a: 'BGP 中转通过国内多线机房优化电信/联通/移动接入再转发海外，价格更亲民；快狸配备专线备份以提升高峰时段韧性。',
      },
    ],
    rankingTags: ['overall', 'value', 'cheap', 'beginner'],
  },
  {
    id: 'kosing',
    slug: 'kosing',
    order: 6,
    featuredTier: 'standard',
    tierBadge: '¥15 IEPL 专线 · VLESS / Trojan',
    name: '可信云',
    enName: 'Kosing Cloud',
    tagline: 'IEPL 专线配合 VLESS / Trojan 协议，月付 ¥15/60GB 起并设 ¥96 年付小流量包',
    positioning: '低门槛 IEPL 专线与现代协议机场',
    summary:
      '可信云（Kosing Cloud）采用 IEPL 专线与 VLESS / Trojan 协议，110+ 节点；月付小流量包 ¥15/60GB 起，向上至专业版 ¥100/600GB，并设年付小流量包 ¥96（60GB/月），优惠码 kxy80 享 8 折。',
    detailedIntro: [
      '可信云（Kosing Cloud）将 IEPL 专线门槛下探至 ¥15/月（60GB），并明确支持 VLESS 与 Trojan 两大现代协议，在入门预算段兼具专线路由与协议效率优势。',
      '套餐覆盖月付小流量包（¥15/60GB）、基础版（¥25/150GB）、标准版（¥50/300GB）与专业版（¥100/600GB），同时为轻度长期用户保留了 ¥96/年（每月 60GB）的年付小流量包。结账时可核对 8 折优惠码 kxy80。',
    ],
    lineType: 'IEPL 专线',
    lineCategories: ['IEPL'],
    protocols: ['VLESS', 'Trojan'],
    nodeCountRef: '110+ 节点（含美/日/新等主流地区）',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '全平台支持（具体并发数以官网条款为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 15,
    startingMonthlyDisplay: '¥15 / 月起',
    startingTrafficDisplay: '60GB / 月起',
    annualRefDisplay: '¥96 / 年（60GB/月小流量包）',
    promoCode: 'kxy80',
    promoNote: '8 折优惠码 kxy80（下单前请核对适用套餐档位）',
    officialUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    logoPath: '/images/brands/kosing/logo.webp',
    coverPath: '/images/brands/kosing/cover.svg',
    bannerPath: '/images/brands/kosing/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对四档月付、¥96/年（60GB/月）年付小流量包、VLESS/Trojan 协议及 8 折码 kxy80。',
    highlights: [
      '¥15/月即可接入 IEPL 专线，配合 8 折码 kxy80 入门成本友好',
      '支持 VLESS 与 Trojan 协议，兼容新版 Mihomo / sing-box / Shadowrocket',
      '60GB 至 600GB 四档月付搭配 ¥96/年（60GB/月）轻量年付',
    ],
    scenarios: [
      '希望以 ¥15–¥25/月 体验 IEPL 专线与 VLESS 协议的用户',
      '寻找低成本 ¥96/年轻量备用节点的用户',
    ],
    selectionAdvice:
      '轻量用户先选月付小流量包 ¥15/60GB 验证本地线路质量，满意后可按需切换基础版 ¥25/150GB 或 ¥96/年小流量包。',
    plans: [
      { name: '月付小流量包', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥15 / 月', priceSort: 15, traffic: '60 GB / 月', multiplier: '以官网为准', note: '8 折优惠码 kxy80' },
      { name: '基础版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥25 / 月', priceSort: 25, traffic: '150 GB / 月', multiplier: '以官网为准', note: '日常办公与 AI 访问' },
      { name: '标准版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥50 / 月', priceSort: 50, traffic: '300 GB / 月', multiplier: '以官网为准', note: '中高流量主力档' },
      { name: '专业版', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥100 / 月', priceSort: 100, traffic: '600 GB / 月', multiplier: '以官网为准', note: '大流量专业档' },
      { name: '小流量包（年付）', cycle: 'annual', cycleLabel: '年付', priceDisplay: '¥96 / 年', priceSort: 96, traffic: '60 GB / 月', multiplier: '以官网为准', note: '折合 ¥8/月轻量年付' },
    ],
    faqs: [
      {
        q: '可信云的 VLESS 和 Trojan 怎么选？',
        a: '新版 Clash Verge Rev（Mihomo）、sing-box 与 Shadowrocket 均可优先使用 VLESS；旧版客户端推荐使用兼容性更广的 Trojan。',
      },
    ],
    rankingTags: ['overall', 'value', 'cheap', 'iepl', 'beginner'],
  },
  {
    id: 'yunjiexian',
    slug: 'yunjiexian',
    order: 7,
    featuredTier: 'standard',
    tierBadge: 'IEPL 基础专线 · 7 折约 ¥15.4 起',
    name: '云界线',
    enName: 'YunJieXian',
    tagline: 'IEPL 基础专线搭配 Shadowsocks / Trojan 协议，7 折码 yjx888 折后 ¥15.40/月起',
    positioning: '高兼容性 IEPL 基础专线机场',
    summary:
      '云界线（YunJieXian）采用 IEPL 基础专线与 Shadowsocks / Trojan 经典协议，120+ 节点；IEPL 基础方案月付 ¥22，使用 7 折优惠码 yjx888 折后 ¥15.40/月起。',
    detailedIntro: [
      '云界线（YunJieXian）主打稳健的 IEPL 基础专线与经典全平台协议（Shadowsocks、Trojan），120+ 节点覆盖美国、日本、新加坡等主流地区，从软路由到手机客户端均能开箱即用。',
      '参考月付起步价 ¥22，叠加 7 折优惠码 yjx888 后折后仅 ¥15.40/月起，具体实时流量档位与长周期价格以官网商店页面为准。',
    ],
    lineType: 'IEPL 基础专线',
    lineCategories: ['IEPL'],
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCountRef: '120+ 节点（含美/日/新等主流地区）',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '全平台支持（并发数以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 22,
    startingMonthlyDisplay: '¥22 / 月（7折 ¥15.40起）',
    startingTrafficDisplay: '以官网实时档位为准',
    promoCode: 'yjx888',
    promoNote: '7 折优惠码 yjx888（月付 ¥22 折后 ¥15.40/月起）',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    logoPath: '/images/brands/yunjiexian/logo.webp',
    coverPath: '/images/brands/yunjiexian/cover.svg',
    bannerPath: '/images/brands/yunjiexian/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对 IEPL 基础方案月付 ¥22（7 折码 yjx888 折后 ¥15.40起）及 SS/Trojan 协议；完整流量档位以官网为准。',
    highlights: [
      'IEPL 基础专线架构，120+ 节点覆盖常见地区',
      'Shadowsocks + Trojan 经典协议，全平台客户端与软路由兼容广',
      '配备 7 折优惠码 yjx888，折后 ¥15.40/月起性价比良好',
    ],
    scenarios: [
      '使用 OpenWrt 软路由、传统代理工具或全平台设备的日常用户',
      '预算 ¥15–¥22/月、希望接入 IEPL 专线稳定浏览的用户',
    ],
    selectionAdvice: '注册后先核对官网各档月付流量，结账输入 7 折优惠码 yjx888，优先月付测试本地晚高峰表现。',
    plans: [
      { name: 'IEPL 基础方案', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥22 / 月（7折 ¥15.40起）', priceSort: 22, traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '优惠码 yjx888（7折）' },
    ],
    faqs: [
      {
        q: '为什么只列出 IEPL 基础方案起步价？',
        a: '本站坚持不编造未核实档位，仅展示已核对的起步月付与 7 折码信息，完整流量配置请登录官网商店查看。',
      },
    ],
    rankingTags: ['iepl', 'stable', 'value'],
  },
  {
    id: 'dalaoyun',
    slug: 'dalaoyun',
    order: 8,
    featuredTier: 'standard',
    tierBadge: '多线 IEPL + 多地 BGP · 180+ 节点',
    name: '大佬云',
    enName: 'DaLaoYun',
    tagline: '多线 IEPL 专线叠加多地 BGP 入口，180+ 全球节点支持多端共享，7 折 ¥16.10/月起',
    positioning: '多入口冗余的多线 IEPL 专线机场',
    summary:
      '大佬云（DaLaoYun）采用多线 IEPL 专线与多地 BGP 接入，180+ 全球节点且支持多终端同时在线共享；多线 IEPL 起步档月付 ¥23，使用 7 折码 dly88 折后 ¥16.10/月起。',
    detailedIntro: [
      '大佬云（DaLaoYun）拥有 180+ 全球主流参考节点，并通过“多线 IEPL 专线 + 多地 BGP”实现多入口负载分担，在跨运营商波动或单点机房维护时具备更高容灾能力。',
      '协议采用通用性极强的 Shadowsocks 与 Trojan，支持家庭多端同时在线共享。月付起步 ¥23，配合 7 折优惠码 dly88 折后 ¥16.10/月起。',
    ],
    lineType: '多线 IEPL 专线 + 多地 BGP',
    lineCategories: ['IEPL', 'BGP', 'HYBRID'],
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCountRef: '180+ 全球主流节点',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '支持多终端同时在线使用（家庭多端共享）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 23,
    startingMonthlyDisplay: '¥23 / 月（7折 ¥16.10起）',
    startingTrafficDisplay: '以官网实时档位为准',
    promoCode: 'dly88',
    promoNote: '7 折优惠码 dly88（月付 ¥23 折后 ¥16.10/月起）',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    logoPath: '/images/brands/dalaoyun/logo.webp',
    coverPath: '/images/brands/dalaoyun/cover.svg',
    bannerPath: '/images/brands/dalaoyun/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对多线 IEPL 起步档 ¥23（7 折码 dly88 折后 ¥16.10起）、180+ 节点与多端共享特性；完整流量以官网为准。',
    highlights: [
      '180+ 全球主流节点，节点规模在 12 家品牌中位居前列',
      '多线 IEPL 专线结合多地 BGP 入口，抗单点故障与跨网适应性好',
      '支持家庭多端同时在线共享，7 折优惠码 dly88 折后 ¥16.10/月起',
    ],
    scenarios: [
      '看重多入口冗余、希望拥有丰富可切换节点资源的日常与办公用户',
      '需要家庭多设备同时在线共享订阅的用户',
    ],
    selectionAdvice: '若本地单一入口晚高峰容易波动，建议月付测试其多地 BGP + 多线 IEPL 节点表现，结账使用 dly88。',
    plans: [
      { name: '多线 IEPL 起步档', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥23 / 月（7折 ¥16.10起）', priceSort: 23, traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '优惠码 dly88（7折），支持多端共享' },
    ],
    faqs: [
      {
        q: '节点数量多有什么实际好处？',
        a: '节点数量更充裕意味着高峰期单节点负载更分散，切换不同地区落地 IP 时选择空间更大。',
      },
    ],
    rankingTags: ['highspeed', 'stable', 'iepl'],
  },
  {
    id: 'huanqiuti',
    slug: 'huanqiuti',
    order: 9,
    featuredTier: 'standard',
    tierBadge: 'BGP 中转 + IEPL 专线 · 7 折 ¥15.4 起',
    name: '环球梯',
    enName: 'HuanQiuTi',
    tagline: 'BGP 中转与 IEPL 专线混合部署，覆盖港/日/新/美热门地区，7 折 ¥15.40/月起',
    positioning: 'BGP 中转与 IEPL 混合线路机场',
    summary:
      '环球梯（HuanQiuTi）融合 BGP 中转与 IEPL 专线，100+ 热门地区节点，支持 Shadowsocks / Trojan；BGP+IEPL 入门档月付 ¥22，使用 7 折码 HQ66 折后 ¥15.40/月起。',
    detailedIntro: [
      '环球梯（HuanQiuTi）将 BGP 中转与 IEPL 专线结合部署，100+ 节点聚焦香港、日本、新加坡、美国等高频刚需地区（冷门小众国家覆盖较少），支持 Shadowsocks 与 Trojan 协议。',
      '入门档月付 ¥22，叠加 7 折优惠码 HQ66 折后 ¥15.40/月起，适合追求主流热门地区稳定访问的日常用户。',
    ],
    lineType: 'BGP 中转 + IEPL 专线',
    lineCategories: ['BGP', 'IEPL', 'HYBRID'],
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCountRef: '100+ 主流热门地区节点（港/日/新/美为主）',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '全平台客户端支持（并发数以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 22,
    startingMonthlyDisplay: '¥22 / 月（7折 ¥15.40起）',
    startingTrafficDisplay: '以官网实时档位为准',
    promoCode: 'HQ66',
    promoNote: '7 折优惠码 HQ66（月付 ¥22 折后 ¥15.40/月起）',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    logoPath: '/images/brands/huanqiuti/logo.webp',
    coverPath: '/images/brands/huanqiuti/cover.svg',
    bannerPath: '/images/brands/huanqiuti/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对 BGP+IEPL 入门档 ¥22（7 折码 HQ66 折后 ¥15.40起）与 SS/Trojan 协议；具体流量以官网为准。',
    highlights: [
      'BGP 中转 + IEPL 专线混合部署，灵活适配日常与高峰场景',
      '100+ 节点聚焦港/日/新/美热门刚需地区，SS/Trojan 全端即插即用',
      '7 折优惠码 HQ66 折后 ¥15.40/月起，试错门槛低',
    ],
    scenarios: [
      '主要使用港/日/新/美主流地区节点的日常浏览与办公用户',
      '希望在主力专线外配置混合路由备用的多机场用户',
    ],
    selectionAdvice: '下单前请核对官网最新月付流量档位与 HQ66 折扣条件，优先按月实测。',
    plans: [
      { name: 'BGP+IEPL 入门档', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥22 / 月（7折 ¥15.40起）', priceSort: 22, traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '优惠码 HQ66（7折）' },
    ],
    faqs: [
      {
        q: '环球梯的 BGP 和 IEPL 节点日常怎么搭配？',
        a: '白天普通浏览可使用 BGP 节点，晚高峰对延迟抖动敏感时手动切换至 IEPL 专线节点组即可。',
      },
    ],
    rankingTags: ['iepl', 'value'],
  },
  {
    id: 'shandianshu',
    slug: 'shandianshu',
    order: 10,
    featuredTier: 'standard',
    tierBadge: 'IEPL 双入口冗余专线 · 7 折 ¥15.4 起',
    name: '闪电鼠',
    enName: 'ShanDianShu',
    tagline: 'IEPL 双入口冗余专线架构，降低单入口波动风险，7 折码 sd88 折后 ¥15.40/月起',
    positioning: 'IEPL 双入口冗余专线机场',
    summary:
      '闪电鼠（ShanDianShu）采用 IEPL 双入口冗余专线与 Shadowsocks / Trojan 协议，110+ 主流节点；IEPL 双入口主线档月付 ¥22，使用 7 折码 sd88 折后 ¥15.40/月起。',
    detailedIntro: [
      '闪电鼠（ShanDianShu）主打 IEPL 双入口冗余架构，在某一路国内入口维护或出现局部波动时可快速切至备用入口通道，维持持续在线率。',
      '110+ 主流地区节点兼容 Shadowsocks 与 Trojan 协议，月付原价 ¥22，配合 7 折优惠码 sd88 折后 ¥15.40/月起。',
    ],
    lineType: 'IEPL 双入口专线',
    lineCategories: ['IEPL'],
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCountRef: '110+ 主流热门地区节点',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '全平台客户端支持（并发数以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 22,
    startingMonthlyDisplay: '¥22 / 月（7折 ¥15.40起）',
    startingTrafficDisplay: '以官网实时档位为准',
    promoCode: 'sd88',
    promoNote: '7 折优惠码 sd88（月付 ¥22 折后 ¥15.40/月起）',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    logoPath: '/images/brands/shandianshu/logo.webp',
    coverPath: '/images/brands/shandianshu/cover.svg',
    bannerPath: '/images/brands/shandianshu/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对 IEPL 双入口主线档 ¥22（7 折码 sd88 折后 ¥15.40起）与 SS/Trojan 协议；完整流量以官网为准。',
    highlights: [
      'IEPL 双入口冗余设计，降低单一入口波动带来的断连影响',
      '110+ 主流地区节点，支持 Shadowsocks 与 Trojan 通用协议',
      '7 折优惠码 sd88 折后 ¥15.40/月起',
    ],
    scenarios: [
      '重视入口冗余与持续连接可用性的日常与办公用户',
      '习惯使用 Shadowsocks / Trojan 经典协议的全端用户',
    ],
    selectionAdvice: '建议月付入手后分别测试两组入口在本地宽带下的延迟表现，日常固定延迟更低的入口组。',
    plans: [
      { name: 'IEPL 双入口主线档', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥22 / 月（7折 ¥15.40起）', priceSort: 22, traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '优惠码 sd88（7折），双入口冗余' },
    ],
    faqs: [
      {
        q: '双入口冗余对普通用户有什么感知？',
        a: '主要体现为一条入口波动或维护时，只需切换到另一组入口节点即可无缝恢复，减少等待时间。',
      },
    ],
    rankingTags: ['iepl', 'stable'],
  },
  {
    id: 'liulianyun',
    slug: 'liulianyun',
    order: 11,
    featuredTier: 'standard',
    tierBadge: 'IPLC / IEPL 组合专线 · 7 折 ¥16.8 起',
    name: '榴莲云',
    enName: 'LiuLianYun',
    tagline: 'IPLC 与 IEPL 双专线组合路由，120+ 均衡节点，7 折码 ll88 折后 ¥16.80/月起',
    positioning: 'IPLC / IEPL 双专线组合机场',
    summary:
      '榴莲云（LiuLianYun）整合 IPLC 与 IEPL 组合专线，120+ 均衡分布节点，支持 Shadowsocks / Trojan；IPLC/IEPL 组合档月付 ¥24，使用 7 折码 ll88 折后 ¥16.80/月起。',
    detailedIntro: [
      '榴莲云（LiuLianYun）同时部署 IPLC 与 IEPL 两类跨境专线通道，120+ 节点覆盖美国、日本、新加坡等主流地区，兼顾物理专线低抖动与以太网专线扩展性。',
      '协议采用高兼容的 Shadowsocks 与 Trojan，组合档月付原价 ¥24，叠加 7 折优惠码 ll88 后折后 ¥16.80/月起。',
    ],
    lineType: 'IPLC / IEPL 组合专线',
    lineCategories: ['IPLC', 'IEPL', 'HYBRID'],
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCountRef: '120+ 均衡分布节点（含美/日/新等）',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '全平台客户端支持（并发数以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 24,
    startingMonthlyDisplay: '¥24 / 月（7折 ¥16.80起）',
    startingTrafficDisplay: '以官网实时档位为准',
    promoCode: 'll88',
    promoNote: '7 折优惠码 ll88（月付 ¥24 折后 ¥16.80/月起）',
    officialUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    logoPath: '/images/brands/liulianyun/logo.webp',
    coverPath: '/images/brands/liulianyun/cover.svg',
    bannerPath: '/images/brands/liulianyun/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对 IPLC/IEPL 组合档 ¥24（7 折码 ll88 折后 ¥16.80起）与 SS/Trojan 协议；完整流量以官网为准。',
    highlights: [
      'IPLC 与 IEPL 双专线组合路由，丰富上游专线容灾选择',
      '120+ 均衡分布节点，Shadowsocks 与 Trojan 全平台兼容',
      '7 折优惠码 ll88 折后 ¥16.80/月起',
    ],
    scenarios: [
      '希望在同一订阅中同时体验 IPLC 与 IEPL 两类专线节点的用户',
      '注重晚高峰稳定性且偏好经典协议客户端的日常用户',
    ],
    selectionAdvice: '建议先月付体验并核验 ll88 折扣，对比本地宽带下 IPLC 与 IEPL 两组节点的实际表现。',
    plans: [
      { name: 'IPLC/IEPL 组合档', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥24 / 月（7折 ¥16.80起）', priceSort: 24, traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '优惠码 ll88（7折）' },
    ],
    faqs: [
      {
        q: 'IPLC 和 IEPL 组合线路有什么优势？',
        a: '两者同属跨境专线级别，组合部署可以减少单一上游线路波动的影响，切换余地更大。',
      },
    ],
    rankingTags: ['iplc', 'iepl', 'stable'],
  },
  {
    id: 'shenxing',
    slug: 'shenxing',
    order: 12,
    featuredTier: 'standard',
    tierBadge: 'IEPL 智能选路专线 · 7 折 ¥16.1 起',
    name: '神行加速',
    enName: 'ShenXing',
    tagline: 'IEPL 智能选路专线与移动端切换优化，100+ 热门节点，7 折码 sx0077 折后 ¥16.10/月起',
    positioning: 'IEPL 智能选路日常加速机场',
    summary:
      '神行加速（ShenXing）采用 IEPL 智能选路专线，100+ 主流热门地区节点并注重手机/平板移动切换体验；IEPL 智能选路档月付 ¥23，使用 7 折码 sx0077 折后 ¥16.10/月起。',
    detailedIntro: [
      '神行加速（ShenXing）采用 IEPL 智能选路专线网络，100+ 节点聚焦主流热门地区，并在手机、平板与桌面多端网络切换场景上做了针对性优化。',
      '支持 Shadowsocks 与 Trojan 经典协议，月付原价 ¥23，叠加 7 折优惠码 sx0077 后折后 ¥16.10/月起。',
    ],
    lineType: 'IEPL 智能选路专线',
    lineCategories: ['IEPL'],
    protocols: ['Shadowsocks', 'Trojan'],
    nodeCountRef: '100+ 主流热门地区节点',
    multiplier: '以官网节点实时标注为准',
    deviceSupport: '手机、平板与桌面全平台支持（并发以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
    startingMonthlyPrice: 23,
    startingMonthlyDisplay: '¥23 / 月（7折 ¥16.10起）',
    startingTrafficDisplay: '以官网实时档位为准',
    promoCode: 'sx0077',
    promoNote: '7 折优惠码 sx0077（月付 ¥23 折后 ¥16.10/月起）',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    logoPath: '/images/brands/shenxing/logo.webp',
    coverPath: '/images/brands/shenxing/cover.svg',
    bannerPath: '/images/brands/shenxing/brand-banner.svg',
    logoDisclaimer: '品牌 Logo 为对应品牌图标；封面与横幅为节点兰博原创编辑配图',
    verificationStatus: 'partially_verified',
    verificationNote: '已核对 IEPL 智能选路档 ¥23（7 折码 sx0077 折后 ¥16.10起）与 SS/Trojan 协议；完整流量以官网为准。',
    highlights: [
      'IEPL 智能选路专线，兼顾日常办公与移动端切换体验',
      '100+ 主流热门地区节点，Shadowsocks / Trojan 全端兼容',
      '7 折优惠码 sx0077 折后 ¥16.10/月起',
    ],
    scenarios: [
      '经常在手机蜂窝网络与 Wi-Fi 之间切换的移动高频用户',
      '需要主流热门地区 IEPL 专线备用订阅的用户',
    ],
    selectionAdvice: '注册后先查看官网最新流量配额与 sx0077 折扣规则，优先按月体验移动与桌面双端表现。',
    plans: [
      { name: 'IEPL 智能选路档', cycle: 'monthly', cycleLabel: '月付', priceDisplay: '¥23 / 月（7折 ¥16.10起）', priceSort: 23, traffic: '以官网实时档位为准', multiplier: '以官网为准', note: '优惠码 sx0077（7折），移动端切换优化' },
    ],
    faqs: [
      {
        q: '神行加速支持哪些主流客户端？',
        a: '支持 Shadowsocks 与 Trojan 协议，可在 Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box 中直接导入订阅。',
      },
    ],
    rankingTags: ['iepl', 'highspeed'],
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export const TOP_THREE_BRANDS = BRANDS.slice(0, 3);
export const OTHER_NINE_BRANDS = BRANDS.slice(3);

export const BILLING_ORDER: Record<PlanBillingCycle, number> = {
  monthly: 1,
  quarterly: 2,
  semiannual: 3,
  annual: 4,
  onetime: 5,
};
