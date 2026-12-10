export interface FaqItem {
  id: string;
  q: string;
  a: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export interface FaqGroup {
  id: string;
  code: string;
  title: string;
  desc: string;
  items: FaqItem[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'selection',
    code: 'A',
    title: '机场节点选购',
    desc: '围绕机场与 VPN 差异、核心指标、15–25 元预算分配及新手避坑要点。',
    items: [
      {
        id: 'faq-01',
        q: '机场节点和 VPN 节点有什么区别？',
        a: '传统商业 VPN 多采用全局加密隧道且常走公网直连，开启后容易拖慢国内网站访问且晚高峰易波动；机场节点依托 Clash Verge Rev、Mihomo、Shadowrocket 等代理客户端，结合 IPLC/IEPL 专线或 BGP 中转与精细化国内外分流规则，日常浏览国内直连、海外走节点，延迟与性价比通常更有优势。',
        relatedHref: '/guides/airport-vs-vpn-difference/',
        relatedLabel: '机场节点与 VPN 区别详解',
      },
      {
        id: 'faq-02',
        q: '机场节点推荐应该看哪些指标？',
        a: '理性选择机场节点应综合考察六项核心指标：一是跨境线路架构（IPLC/IEPL 专线或 BGP 中转优于普通公网直连）；二是流量倍率是否透明（1x 标准倍率最直观）；三是晚高峰（20:00–23:30）丢包率与抖动表现；四是协议与客户端兼容性；五是月付试错门槛；六是官网公告与服务条款清晰度。',
        relatedHref: '/guides/airport-node-recommendation-guide/',
        relatedLabel: '2026–2027 机场节点推荐完整指南',
      },
      {
        id: 'faq-03',
        q: '高速稳定机场节点应该如何判断？',
        a: '不要只看单次测速峰值或宣传标语，而应在晚高峰 20:30–22:30 连续 3 天观察四项体感：常用海外网页是否秒开（TTFB 低）、高清视频拖动进度条能否迅速起播、AI 流式长回复或 SSH 会话是否中断，以及同品牌不同地区节点的整体连通率。低丢包与低抖动比极限低延迟更决定稳定性。',
        relatedHref: '/guides/how-to-choose-fast-stable-airport/',
        relatedLabel: '高速稳定机场节点判断方法',
      },
      {
        id: 'faq-04',
        q: '15–25 元预算应该如何选择机场？',
        a: '¥15/月档适合轻度查资料与新手试错（如快狸 50GB、可信云 60GB）；¥18/月档可入手 IPLC 专线与 100GB–110GB 1x 流量（极连云、光年梯）；¥22/月档可选全线 IPLC 与 120GB 1x 主力档（边缘节点，叠加 xk808 折后约 ¥17.6）；¥25/月档可覆盖 150GB 中高流量（速界、可信云基础版）。',
        relatedHref: '/guides/cost-effective-airport-guide/',
        relatedLabel: '15–25 元预算机场对比指南',
      },
      {
        id: 'faq-05',
        q: '新手选择机场节点应该注意什么？',
        a: '新手最容易踩的三个坑是：初次购买直接选高价年付、未确认客户端兼容性就下单、以及被“几元无限流量专线”吸引。建议先用 ¥15–¥22 买 1 个月月付，提前装好 Clash Verge Rev 或 Shadowrocket，在自家宽带晚高峰实测满意后再决定长期续费。',
        relatedHref: '/guide/',
        relatedLabel: '节点选购完整指南',
      },
    ],
  },
  {
    id: 'lines',
    code: 'B',
    title: '线路与协议',
    desc: '解析 IPLC、IEPL、BGP 中转、流量倍率与节点数量的真实含义。',
    items: [
      {
        id: 'faq-06',
        q: 'IPLC 与 IEPL 有什么区别？',
        a: 'IPLC（国际私用出租线路）基于传统物理电路点对点跨境传输，IEPL（国际以太网专线）基于二层以太网透传，带宽弹性扩容与多入口调度更灵活。对普通用户来说，两者均绕开公网国际出口拥堵段，同属高品质专线级别，实际差距更多取决于上游带宽冗余与负载控制。',
        relatedHref: '/guides/what-is-iepl/',
        relatedLabel: 'IPLC 与 IEPL 区别详解',
      },
      {
        id: 'faq-07',
        q: 'BGP 中转节点是什么？',
        a: 'BGP（边界网关协议）中转指机场租用同时接入电信、联通、移动三网的国内多线机房作为入口。不同宽带用户先通过最短路由接入国内 BGP 机房，再由机房转发至海外落地服务器，能够明显改善跨运营商绕路与第一公里丢包问题，常见于“BGP 入口 + 专线”组合架构。',
        relatedHref: '/guides/what-is-bgp-transit/',
        relatedLabel: 'BGP 中转与专线架构解析',
      },
      {
        id: 'faq-08',
        q: '全专线机场一定比中转机场稳定吗？',
        a: '不一定。专线虽然在跨境段避开了公共国际出口拥堵，但如果机场带宽采购不足、严重超售或国内入口仅有单线机房，晚高峰同样可能变慢；反之，带宽冗余充足、配备多站 BGP 入口与专线备份的优质中转机场在日常也能保持很高可用性。架构是上限，运维与负载控制同样关键。',
        relatedHref: '/node-lines/',
        relatedLabel: '节点线路技术知识库',
      },
      {
        id: 'faq-09',
        q: '节点倍率是什么意思？',
        a: '节点倍率是您实际传输流量与套餐扣减额度之间的乘数。1x 倍率代表用 1GB 扣 1GB；2x 倍率代表用 1GB 扣 2GB；0.5x 低倍率代表用 1GB 仅扣 0.5GB。选购时必须核对主力常用节点是否标注为 1x，避免标称大流量套餐因高倍率扣费而迅速耗尽。',
        relatedHref: '/guides/what-is-node-multiplier/',
        relatedLabel: '节点倍率完整计算说明',
      },
      {
        id: 'faq-10',
        q: '节点数量越多是否代表机场质量越好？',
        a: '并非越多越好。节点数量多确实有助于高峰分流和丰富地区选择，但部分机场会将同一台物理服务器拆分成多个端口或虚拟节点来凑数。比起单纯看总数，更应关注主流刚需地区（香港、日本、新加坡、台湾、美国）的有效可用节点数与晚高峰负载均衡情况。',
        relatedHref: '/rankings/',
        relatedLabel: '机场节点排行榜',
      },
    ],
  },
  {
    id: 'testing',
    code: 'C',
    title: '节点测试与质量评估',
    desc: '掌握延迟、丢包率、抖动与本地自测的科学方法，避开测速误区。',
    items: [
      {
        id: 'faq-11',
        q: '节点延迟越低速度一定越快吗？',
        a: '不一定。延迟（RTT/TCP Ping）只代表数据包往返一次的耗时，而实际下载与视频加载速度由端口带宽、当前并发人数、丢包率及拥塞控制算法共同决定。例如 35ms 的香港节点若晚高峰丢包 5%，体验会远差于 75ms 但 0% 丢包、带宽充裕的日本或新加坡节点。',
        relatedHref: '/guides/latency-packet-loss-stability/',
        relatedLabel: '延迟、丢包与抖动详解',
      },
      {
        id: 'faq-12',
        q: '节点丢包率应该怎么看？',
        a: '丢包率（Packet Loss）是影响上网流畅度的首要指标：0% 属于理想状态；1%–2% 时网页偶发重传；超过 3%–5% 后视频会频繁降画质、网页转圈甚至长连接断开。普通用户可在晚高峰连续做多次 URL Test 或观察高清视频缓冲曲线，若频繁超时即可判定链路存在明显丢包。',
        relatedHref: '/guides/airport-node-speed-test-guide/',
        relatedLabel: '机场节点测速完整教程',
      },
      {
        id: 'faq-13',
        q: '什么是网络抖动（Jitter）？',
        a: '网络抖动指相邻数据包往返延迟的变化幅度。例如连续探测结果始终在 55ms–62ms 之间属于低抖动，链路非常平稳；若结果在 50ms、240ms、90ms、410ms 之间剧烈波动，则属于高抖动，会直接导致语音视频会议卡顿、远程桌面掉帧与游戏操作延迟忽快忽慢。',
        relatedHref: '/node-testing/',
        relatedLabel: '节点测试与质量判断专题',
      },
      {
        id: 'faq-14',
        q: '如何自己测试机场节点速度？',
        a: '建议分三步在本机实测：第一步在客户端对目标节点执行 URL Test 观察首包响应；第二步在晚高峰 20:30–22:30 打开常用图文网站与 1080P/4K 视频，观察拖动进度条后的起播速度；第三步如需跑测速工具，务必同时查看“单线程速度”与“多线程速度”，单线程表现更贴近日常浏览与视频播放。',
        relatedHref: '/guides/airport-node-speed-test-guide/',
        relatedLabel: '节点测速步骤与常见误区',
      },
    ],
  },
  {
    id: 'plans',
    code: 'D',
    title: '套餐与流量管理',
    desc: '解答月付/年付决策、流量倍率核算、不限时流量包与超额处理。',
    items: [
      {
        id: 'faq-15',
        q: '机场月付和年付哪个更合适？',
        a: '首次使用任何新品牌都建议先选月付，用 ¥15–¥25 验证本地宽带在晚高峰的真实表现；连续使用 1–2 个月确认稳定且符合习惯后，再考虑年付降低月均成本。如果平时用量极少或仅作第二备用线路，不限时一次性流量包往往比锁定周期的年付更灵活。',
        relatedHref: '/guides/monthly-vs-annual-plan/',
        relatedLabel: '月付、年付、按量与不限时对比',
      },
      {
        id: 'faq-16',
        q: '机场流量倍率如何计算？',
        a: '计算公式为：套餐扣除流量 = 实际使用流量 × 节点倍率。例如购买 120GB 月套餐，全程使用 1x 节点（如边缘节点、极连云、光年梯标准节点）可用满 120GB；若改用 2x 节点，实际传输 60GB 即会扣完 120GB 额度；若使用 0.5x 节点，实际可传输 240GB。',
        relatedHref: '/guides/what-is-node-multiplier/',
        relatedLabel: '流量倍率 1x / 2x / 3x 详解',
      },
      {
        id: 'faq-17',
        q: '不限时流量套餐适合什么用户？',
        a: '不限时（一次性按量）套餐购买后流量不按月清零，直到用完为止（如边缘节点 ¥168/200GB、极连云 ¥399/600GB）。它非常适合两类人群：一是每月只用 5GB–15GB 的极轻度查资料用户；二是已经有一家主力月付机场，希望低维护成本配置一家容灾备用机场的办公用户。',
        relatedHref: '/plans/',
        relatedLabel: '12 家机场套餐横向对比表',
      },
      {
        id: 'faq-18',
        q: '机场套餐流量用完后怎么办？',
        a: '多数月付套餐会在每个计费周期重置日（通常按购买日每 30 天或自然月 1 日，以官网规则为准）自动恢复流量；若当月提前用尽，通常可在官网用户中心购买“流量重置包”、提前续费或升级更高流量档位。建议先检查客户端是否误开启了全局代理导致国内影音白白消耗流量。',
        relatedHref: '/guides/how-to-calculate-traffic/',
        relatedLabel: '机场套餐流量估算与省流技巧',
      },
    ],
  },
  {
    id: 'clients',
    code: 'E',
    title: '客户端与订阅配置',
    desc: '覆盖 Clash Verge Rev、Mihomo、Shadowrocket、sing-box 与多设备共用。',
    items: [
      {
        id: 'faq-19',
        q: 'Clash Verge Rev 如何导入机场订阅？',
        a: '安装对应系统的 Clash Verge Rev 后，登录机场官网用户中心复制 Clash/Mihomo 订阅链接；打开客户端进入“订阅（Profiles）”页面，粘贴 URL 并点击导入；切换到“代理（Proxies）”选择“规则（Rule）”模式与目标地区节点，最后在“设置”中开启“系统代理”即可生效。',
        relatedHref: '/guides/clash-verge-rev-guide/',
        relatedLabel: 'Clash Verge Rev 完整导入教程',
      },
      {
        id: 'faq-20',
        q: 'Mihomo 订阅更新失败怎么办？',
        a: '按四步排查：第一，确认系统时间已开启自动校准；第二，检查是否开启了无效代理导致订阅拉取被拦截，可先关闭系统代理或开启客户端“通过代理更新”重试；第三，登录官网核对订阅域名是否已更新；第四，确认 Mihomo 内核已升级至较新稳定版以支持 VLESS / Hysteria 2 语法。',
        relatedHref: '/guides/mihomo-subscription-guide/',
        relatedLabel: 'Mihomo 订阅配置与故障排查',
      },
      {
        id: 'faq-21',
        q: 'Shadowrocket 如何添加节点订阅？',
        a: '在 iPhone 或 iPad 上打开 Shadowrocket，点击右上角“+”号，将类型选为“Subscribe（订阅）”，在 URL 栏粘贴机场通用/小火箭订阅地址并填写备注后保存；随后将首页“全局路由”设为“配置（Config）”，点击顶部连接开关并允许添加 VPN 配置即可。',
        relatedHref: '/guides/shadowrocket-guide/',
        relatedLabel: 'Shadowrocket 小火箭使用教程',
      },
      {
        id: 'faq-22',
        q: 'sing-box 支持哪些常见订阅配置？',
        a: 'sing-box 支持 Shadowsocks、Trojan、VMess、VLESS、Hysteria 2、TUIC 等几乎全部现代代理协议。若机场面板直接提供 sing-box 专用订阅链接可直接导入；若仅提供通用或 Clash 订阅，可使用支持自动解析转换的图形化 sing-box 客户端导入，避免手写 JSON 配置出错。',
        relatedHref: '/guides/sing-box-guide/',
        relatedLabel: 'sing-box 订阅使用指南',
      },
      {
        id: 'faq-23',
        q: '一个机场订阅可以在手机和电脑同时使用吗？',
        a: '大多数主流机场支持多终端同时使用（例如边缘节点、极连云、光年梯、速界、快狸在参考资料中均标注不限同时在线设备数），但部分品牌或低价套餐可能限制同时在线 IP 数。建议购买前查看官网条款，并切勿将个人订阅链接公开发布或多人滥用，以免触发风控封禁。',
        relatedHref: '/clients/',
        relatedLabel: '全平台客户端配置专题',
      },
    ],
  },
  {
    id: 'ai-streaming',
    code: 'F',
    title: 'AI 工具与流媒体',
    desc: '解答 ChatGPT、Gemini、Claude、Netflix 与 YouTube 4K 的节点兼容要点。',
    items: [
      {
        id: 'faq-24',
        q: 'ChatGPT 节点选择需要注意什么？',
        a: '使用 ChatGPT 需注意两点：一是避开服务受限地区（常见香港节点无法直接访问，建议优先选择日本、新加坡、台湾或美国节点）；二是保持出口 IP 相对固定，在客户端规则中为 OpenAI 域名单独绑定一个稳定节点组，避免短时间内跨国频繁切换触发验证码或账号风控。',
        relatedHref: '/guides/ai-chatgpt-gemini-claude-node-guide/',
        relatedLabel: 'ChatGPT / Gemini / Claude 节点指南',
      },
      {
        id: 'faq-25',
        q: 'Gemini 无法正常连接应该怎么排查？',
        a: '若打开 Gemini 提示地区不支持或持续转圈，首先确认当前节点出口位于 Google AI 支持的地区（如日本、新加坡、美国等，避开香港）；其次检查客户端分流规则是否遗漏了 googleapis / gemini 相关域名导致走了直连；最后清理浏览器缓存或切换至低丢包专线节点重试。',
        relatedHref: '/guides/ai-chatgpt-gemini-claude-node-guide/',
        relatedLabel: 'AI 平台网络兼容性排查',
      },
      {
        id: 'faq-26',
        q: 'Netflix 解锁节点是否能够永久使用？',
        a: '没有任何机场能保证流媒体解锁永久 100% 不失效。流媒体平台会持续更新 IP 库与风控策略，解锁状态属于动态维护能力。选购时应选择节点地区丰富、运维响应及时的品牌，且以官网实时节点分组标注与个人月付实测为准。',
        relatedHref: '/guides/streaming-netflix-disney-youtube-node-guide/',
        relatedLabel: 'Netflix / Disney+ / YouTube 节点指南',
      },
      {
        id: 'faq-27',
        q: 'YouTube 4K 播放对网络有什么要求？',
        a: '流畅播放 YouTube 4K 60fps 视频通常需要 25–45Mbps 以上的持续稳定单线程吞吐以及极低的丢包率，否则容易自动降级至 1080P 或频繁缓冲。此外 4K 视频每小时约消耗 7GB–15GB 流量，重度观影用户建议优先选择 1x 倍率且月流量在 200GB–500GB 以上的专线套餐。',
        relatedHref: '/guides/streaming-netflix-disney-youtube-node-guide/',
        relatedLabel: '流媒体与 4K 播放网络指南',
      },
    ],
  },
  {
    id: 'regions',
    code: 'G',
    title: '地区节点选择',
    desc: '对比香港、日本、新加坡与美国出口节点的延迟特征与适用场景。',
    items: [
      {
        id: 'faq-28',
        q: '香港节点和日本节点有什么区别？',
        a: '香港节点距离中国大陆最近，华南/华东访问物理延迟最低，适合日常网页浏览、开发拉取与常规办公，但部分 AI 平台不支持香港地区；日本节点延迟略高于香港但整体依然优秀，且普遍兼容 ChatGPT、Gemini、Claude 及丰富的日区流媒体服务，综合通用性更强。',
        relatedHref: '/guides/region-hk-jp-sg-us-node-comparison/',
        relatedLabel: '港/日/新/美地区节点对比指南',
      },
      {
        id: 'faq-29',
        q: '新加坡节点和美国节点应该如何选择？',
        a: '新加坡节点是亚太国际互联枢纽，对国内华南和电信/移动用户延迟友好，兼顾 AI 访问与东南亚/国际业务；美国节点物理距离远、基础 RTT 较高，但拥有最全的北美 AI 功能首发与美区流媒体片库。日常主力优先新加坡/日本，特定美区业务再分流至美国节点。',
        relatedHref: '/guides/region-hk-jp-sg-us-node-comparison/',
        relatedLabel: '地区节点详细对比与分流策略',
      },
    ],
  },
  {
    id: 'security',
    code: 'H',
    title: '安全与故障排查',
    desc: '识别免费节点风险、排查 DNS 泄漏与区分连接失败和订阅失效。',
    items: [
      {
        id: 'faq-30',
        q: '免费机场节点有哪些风险？',
        a: '公开免费节点通常存在四大隐患：一是带宽拥堵严重，晚高峰几乎无法正常浏览；二是缺乏运维保障，随时可能失效断连；三是来路不明的节点存在流量审计、中间人劫持或恶意注入风险，切勿在免费节点下登录网银、邮箱主账号或外贸后台；四是部分所谓免费工具捆绑广告或恶意程序。',
        relatedHref: '/guides/free-airport-node-safety-guide/',
        relatedLabel: '免费机场安全风险与付费对比',
      },
      {
        id: 'faq-31',
        q: '如何判断节点是否存在 DNS 泄漏？',
        a: '开启代理后访问主流 DNS Leak 检测工具，查看检测结果中是否出现了中国大陆本地运营商的 DNS 服务器地址。如果出现本地 DNS，说明浏览器或系统未通过代理完成远程域名解析，建议在 Clash Verge Rev / Mihomo 中开启 Fake-IP 或合理的远程 DoH/DoT 分流 DNS 设置。',
        relatedHref: '/node-testing/',
        relatedLabel: '节点质量与 DNS 排查指南',
      },
      {
        id: 'faq-32',
        q: '节点连接失败和订阅失效有什么区别？',
        a: '“节点连接失败”通常指订阅列表仍存在，但个别或整组节点无法握手（可能因节点临时维护、本地时间误差、客户端内核不支持新协议或系统代理冲突引起）；“订阅失效”指拉取订阅 URL 返回 403/404 或空列表，通常源于套餐过期、流量耗尽、订阅链接被重置或官网更换了新订阅域名。',
        relatedHref: '/clients/',
        relatedLabel: '客户端订阅与故障排查教程',
      },
    ],
  },
];

export const ALL_FAQS: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);
