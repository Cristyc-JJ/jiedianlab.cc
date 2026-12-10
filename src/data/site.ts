export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const SITE = {
  name: '节点兰博',
  enName: 'JiedianLab',
  domain: 'jiedianlab.cc',
  url: 'https://jiedianlab.cc',
  title: '节点兰博｜2026–2027 机场节点推荐、节点推荐、梯子节点与 VPN 节点指南',
  homeH1: '2026–2027 机场节点推荐：高速稳定、好用又高性价比的梯子节点与 VPN 节点指南',
  homeSubtitle:
    '节点兰博专注于机场节点推荐、梯子节点推荐及 VPN 节点选择，整理主流节点品牌、线路架构、套餐价格、客户端使用方法与选购知识，帮助用户了解不同机场节点的特点。',
  description:
    '节点兰博（JiedianLab）专注机场节点推荐、节点推荐、梯子节点推荐与高速稳定 VPN 节点指南。收录 12 家机场品牌档案、横向参数对比表、IPLC/IEPL 线路知识库与节点选购评测。',
  ogImage: '/images/brand/og-default.svg',
  logoLight: '/images/brand/logo-horizontal.svg',
  logoDark: '/images/brand/logo-horizontal-dark.svg',
  isDevNoIndex: false, // 正式上线：全面开放搜索引擎收录（index, follow）
  email: 'editorial@jiedianlab.cc',
  updatedAt: '2026-12-10',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '节点推荐榜', href: '/rankings/' },
  { label: '品牌评测', href: '/brands/' },
  { label: '高性价比节点', href: '/cheap-nodes/' },
  {
    label: '线路知识',
    href: '/node-lines/',
    children: [
      { label: '线路架构知识库', href: '/node-lines/' },
      { label: '节点测试与质量判断', href: '/node-testing/' },
      { label: 'VPN 节点专题', href: '/vpn-nodes/' },
    ],
  },
  {
    label: '选购指南',
    href: '/guide/',
    children: [
      { label: '节点选购完整指南', href: '/guide/' },
      { label: '客户端订阅教程', href: '/clients/' },
      { label: '全部专题文章（26 篇）', href: '/guides/' },
      { label: '常见问题 FAQ', href: '/faq/' },
    ],
  },
  { label: '关于节点兰博', href: '/about/' },
];
