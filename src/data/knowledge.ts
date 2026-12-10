export interface CriteriaDimension {
  num: string;
  title: string;
  desc: string;
}

export const RECOMMENDATION_CRITERIA: CriteriaDimension[] = [
  { num: '01', title: '网络线路架构', desc: '区分 IPLC/IEPL 内网专线、BGP 三网优化中转与普通公网直连，跨境链路架构直接影响晚高峰上限。' },
  { num: '02', title: '节点延迟（RTT / TCP）', desc: '本地到入口再至海外出口的往返耗时，影响网页首屏与交互响应，但需结合丢包率综合看待。' },
  { num: '03', title: '丢包率（Packet Loss）', desc: '数据帧在传输中丢失的比例；即便延迟很低，高丢包也会导致 TCP 频繁重传、视频卡顿与断流。' },
  { num: '04', title: '延迟抖动（Jitter）', desc: '连续探测延迟的波动幅度，抖动越小说明路由调度越平稳，更适合视频会议与长连接任务。' },
  { num: '05', title: '晚高峰稳定性', desc: '重点关注每日 20:00–23:30 国际出口拥堵时段的连通率、起播速度与连续传输表现。' },
  { num: '06', title: '流量倍率', desc: '核对主力节点是否采用 1x 标准倍率，避免标称大流量却因 2x–3x 扣费导致实际可用流量缩水。' },
  { num: '07', title: '套餐价格与周期结构', desc: '优先考察月付起步门槛、大流量档位单价以及是否提供灵活的不限时一次性流量包。' },
  { num: '08', title: '协议兼容性', desc: '检查 Shadowsocks、Trojan、VLESS、Hysteria 2 等协议支持情况，匹配现代代理内核。' },
  { num: '09', title: '客户端支持', desc: '是否兼容 Clash Verge Rev、Mihomo、Shadowrocket、sing-box 等 Windows/macOS/iOS/Android 工具。' },
  { num: '10', title: '售后与服务政策', desc: '留意官网公告透明度、工单响应、订阅域名维护频率及套餐条款说明（未明确项以官网为准）。' },
];

export interface NetworkTerm {
  term: string;
  tag: string;
  desc: string;
  href: string;
}

export const NETWORK_TERMS: NetworkTerm[] = [
  { term: 'IPLC 专线', tag: '内网专线', desc: '国际私用出租线路，点对点物理通道跨境传输，避开公网国际出口拥堵段。', href: '/guides/what-is-iplc/' },
  { term: 'IEPL 专线', tag: '以太网专线', desc: '国际以太网专线，基于二层以太网透传，带宽扩容与多入口调度灵活。', href: '/guides/what-is-iepl/' },
  { term: 'BGP 中转', tag: '三网接入', desc: '通过国内多线 BGP 机房对接电信、联通、移动三网，优化第一公里接入质量。', href: '/guides/what-is-bgp-transit/' },
  { term: '普通公网中转', tag: '基础中转', desc: '借由国内普通服务器经公网转发至海外，成本较低但高峰期易受骨干网波动影响。', href: '/guides/airport-line-types/' },
  { term: '节点倍率', tag: '计费规则', desc: '套餐流量扣减乘数；1x 为等额扣除，2x 消耗 1GB 扣 2GB，0.5x 仅扣 0.5GB。', href: '/guides/what-is-node-multiplier/' },
  { term: 'TCP 延迟', tag: '连接耗时', desc: '完成 TCP 三次握手所需时间，比纯 ICMP Ping 更贴近真实网页与客户端建连体验。', href: '/guides/latency-packet-loss-stability/' },
  { term: 'RTT（往返时延）', tag: '链路指标', desc: '数据包从本地发出到收到目标响应的总往返时间，受物理距离与路由跳数共同决定。', href: '/guides/latency-packet-loss-stability/' },
  { term: 'TTFB（首字节时间）', tag: '网页响应', desc: '浏览器发起请求到收到第一个响应字节的耗时，直接决定打开网页是否“秒开”。', href: '/node-testing/' },
  { term: 'Jitter（延迟抖动）', tag: '稳定性', desc: '相邻数据包延迟的变化幅度；高抖动常见于晚高峰拥堵或弱网无线环境。', href: '/node-testing/' },
  { term: 'Packet Loss（丢包率）', tag: '核心指标', desc: '未能抵达目标的数据包比例，是造成网页转圈、视频降画质与断连的首要因素。', href: '/node-testing/' },
  { term: 'DNS 解析', tag: '路由分流', desc: '决定域名指向的 IP 地址；合理配置远程/分流 DNS 可避免解析污染与绕路问题。', href: '/node-lines/' },
  { term: '住宅 IP', tag: '出口属性', desc: '由当地居民宽带运营商分配的出口地址，风控敏感度通常低于常规数据中心 IP。', href: '/vpn-nodes/' },
  { term: '机房 IP', tag: '出口属性', desc: '云厂商或托管数据中心分配的常规出口地址，带宽充裕、成本可控，为主流节点形态。', href: '/vpn-nodes/' },
  { term: '海外出口节点', tag: '落地节点', desc: '流量最终访问目标网站的海外服务器（常见香港、日本、新加坡、台湾、美国等地区）。', href: '/vpn-nodes/' },
];

export const TESTING_TOPICS = [
  { title: '机场节点测速完整教程', desc: '说明单线程/多线程测速、URL Test 与常见跑分误区，掌握本地自测方法。', href: '/guides/airport-node-speed-test-guide/' },
  { title: '节点延迟、丢包率与抖动解析', desc: '对比 TCP 延迟、RTT、TTFB、Packet Loss 与 Jitter 的真实体验权重。', href: '/guides/latency-packet-loss-stability/' },
  { title: '为什么晚高峰节点容易变慢', desc: '剖析 20:00–23:30 国际出口拥堵、超售与跨网 QoS 成因及排查步骤。', href: '/guides/why-evening-peak-slows-down/' },
  { title: '高速稳定机场节点怎么判断', desc: '从线路架构、丢包与晚高峰连续表现出发的客观评估框架。', href: '/guides/how-to-choose-fast-stable-airport/' },
  { title: 'ChatGPT / Gemini / Claude 节点指南', desc: '面向 AI 平台的地区选择、固定出口与分流排错建议。', href: '/guides/ai-chatgpt-gemini-claude-node-guide/' },
  { title: 'Netflix / Disney+ / YouTube 节点指南', desc: '面向流媒体与 4K 播放的地区兼容性、持续带宽与流量估算。', href: '/guides/streaming-netflix-disney-youtube-node-guide/' },
  { title: '香港 / 日本 / 新加坡 / 美国节点对比', desc: '四大热门地区出口延迟、运营商路由与适用场景横向比较。', href: '/guides/region-hk-jp-sg-us-node-comparison/' },
  { title: '外贸与跨境办公网络节点指南', desc: '围绕稳定长连接、多设备办公与主备双订阅容灾的选型分析。', href: '/guides/cross-border-trade-office-node-guide/' },
];

export const BUYING_GUIDE_TOPICS = [
  { title: '机场节点怎么选：从需求到架构完整步骤', href: '/guide/' },
  { title: '梯子节点怎么选：适合日常使用的性价比方案', href: '/guides/ladder-node-selection-guide/' },
  { title: 'VPN 节点怎么选：传统 VPN 与机场节点差异', href: '/guides/vpn-node-recommendation-guide/' },
  { title: '高速稳定节点如何判断：5 项客观观察维度', href: '/guides/how-to-choose-fast-stable-airport/' },
  { title: 'IPLC 与 IEPL 怎么选：两类专线核心区别', href: '/guides/what-is-iepl/' },
  { title: '月付和年付怎么选：降低试错成本的决策框架', href: '/guides/monthly-vs-annual-plan/' },
  { title: '机场套餐流量如何选择：不同场景月流量估算', href: '/guides/how-to-calculate-traffic/' },
  { title: '新手如何选择节点：首次订阅与客户端入门', href: '/clients/' },
  { title: '如何识别不合理低价套餐：避开超售与隐性倍率', href: '/cheap-nodes/' },
  { title: '如何判断服务是否可靠：官网条款与长期维护观察', href: '/guides/how-to-judge-node-stability/' },
];

export interface ClientGuideCard {
  name: string;
  platforms: string[];
  protocols: string;
  highlight: string;
  href: string;
}

export const CLIENT_CARDS: ClientGuideCard[] = [
  {
    name: 'Clash Verge Rev',
    platforms: ['Windows', 'macOS', 'Linux'],
    protocols: 'VLESS / Trojan / SS / Hysteria 2',
    highlight: '桌面端开源主力客户端，内置 Mihomo 内核，规则分流与订阅管理完善。',
    href: '/guides/clash-verge-rev-guide/',
  },
  {
    name: 'Mihomo',
    platforms: ['Windows', 'macOS', 'Android', '路由器'],
    protocols: '全现代协议栈（含 Hy2 / VLESS）',
    highlight: '新一代 Clash Meta 演进内核，驱动多款桌面、移动端及软路由客户端。',
    href: '/guides/mihomo-subscription-guide/',
  },
  {
    name: 'Shadowrocket',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    protocols: 'SS / Trojan / VLESS / Hysteria 2',
    highlight: 'iPhone 与 iPad 生态最常用的小火箭工具，扫码导入节点订阅快捷省心。',
    href: '/guides/shadowrocket-guide/',
  },
  {
    name: 'sing-box',
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    protocols: '通用下一代统一代理核心',
    highlight: '内存占用低、协议扩展快，适合跨平台统一配置与进阶路由规则。',
    href: '/guides/sing-box-guide/',
  },
];

export const HOME_FAQS = [
  {
    q: '2026–2027 年选择机场节点最核心的判断标准是什么？',
    a: '优先关注三点：第一是线路架构（IPLC / IEPL 专线与多站 BGP 入口在晚高峰通常更稳）；第二是流量倍率与套餐透明度（1x 标准倍率更易于规划月度用量）；第三是协议与客户端兼容性，确保顺畅支持 Windows、macOS、iOS 或 Android 常用工具。',
  },
  {
    q: '初次选择梯子节点，建议月付还是直接买年付？',
    a: '建议初次接触某品牌时优先选择月付（¥15–¥25 门槛），在自己的电信/联通/移动宽带下连续观察晚高峰（20:00–23:30）表现 1 个月；确认稳定且符合预期后，再决定续费或切换年付、一次性流量包。',
  },
  {
    q: 'IPLC 节点和 IEPL 节点有什么区别？应该怎么选？',
    a: 'IPLC 属于传统点对点物理跨境专线，IEPL 是基于以太网技术的国际专线。对日常使用者而言，两者都绕开了拥堵的公网国际出口，实际体验差异更多取决于各品牌的带宽冗余、国内入口布局与负载控制。',
  },
  {
    q: '为什么节点延迟很低，但打开网页或看视频依然卡顿？',
    a: '客户端显示的延迟通常只是单次探测耗时，真正决定流畅度的是丢包率（Packet Loss）与延迟抖动（Jitter）。如果链路存在明显丢包，TCP 协议会反复重传并降速，因此低丢包比单纯低 Ping 更重要。',
  },
  {
    q: '使用 ChatGPT、Gemini、Claude 或 Netflix 时如何挑选节点？',
    a: '建议在客户端规则中为 AI 与流媒体服务单独指定地区节点（如日本、新加坡、台湾或美国等常见可用地区），避免频繁跨国切换出口 IP；同时优先选择晚高峰抖动小、长连接稳定的专线节点。',
  },
  {
    q: '边缘节点、极连云、光年梯三家主力机场分别适合什么人群？',
    a: '边缘节点（EdgeNova）主打全线 IPLC 专线与 200+ 参考节点、1x 倍率，适合作为综合主力与多设备日常方案；极连云（JiLianYun）兼具全 IPLC 与多站 BGP 入口及 100GB–1TB 完整月付梯度；光年梯（Lightyear）明确支持 VLESS / Trojan / Hysteria 2 三协议且 ¥18 起享 110GB，适合现代内核用户。',
  },
  {
    q: '节点兰博展示的套餐价格和优惠码为什么提示以官网结算页为准？',
    a: '各品牌官网会随节点扩容或周期活动调整实时标价与优惠码条件。本站坚持不编造未核实参数，例如边缘节点年付在现有记录中存在 ¥89 与 ¥98 两种参考价，因此明确提示用户下单前以官网结算页为准。',
  },
  {
    q: '订阅导入 Clash Verge Rev 或 Shadowrocket 失败怎么排查？',
    a: '请按顺序检查：1）系统时间是否自动同步；2）客户端内核是否为新版 Mihomo/sing-box（旧版 Clash 不支持 VLESS 与 Hysteria 2）；3）官网是否更新了订阅域名；4）本地网络或已有代理是否拦截了订阅拉取。',
  },
];
