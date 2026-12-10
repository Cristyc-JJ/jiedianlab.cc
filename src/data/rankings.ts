import { BRANDS, type Brand } from './brands';

export interface RankingBoard {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  criteria: string;
  brandSlugs: string[];
}

export const RANKING_BOARDS: RankingBoard[] = [
  {
    id: 'overall',
    title: '综合机场节点推荐榜',
    shortTitle: '综合推荐',
    subtitle: '以线路架构、套餐梯度完整性、流量倍率透明度与多端兼容性综合排序',
    criteria: '筛选依据：优先纳入 IPLC / IEPL 专线品牌，综合评估参考节点规模、1x 倍率透明度和套餐梯度完整度（不含任何虚构测速评分）。',
    brandSlugs: ['edgenova', 'jilianyun', 'lightyear', 'speedworld', 'kuaili', 'kosing'],
  },
  {
    id: 'highspeed',
    title: '高速机场节点推荐榜',
    shortTitle: '高速节点',
    subtitle: '聚焦 IPLC / IEPL 专线与现代低开销协议栈的跨境高速通道',
    criteria: '筛选依据：优先筛选全线 IPLC/IEPL 物理或以太网专线，并关注 VLESS / Hysteria 2 现代协议与多线冗余能力。',
    brandSlugs: ['edgenova', 'jilianyun', 'lightyear', 'speedworld', 'dalaoyun', 'shenxing'],
  },
  {
    id: 'stable',
    title: '稳定机场节点推荐榜',
    shortTitle: '稳定推荐',
    subtitle: '侧重晚高峰抗拥堵架构：专线直通、多站 BGP 入口与双入口冗余',
    criteria: '筛选依据：重点考察内网专线承载能力、多地 BGP 接入及双入口/组合专线等抗单点波动结构。',
    brandSlugs: ['edgenova', 'jilianyun', 'lightyear', 'dalaoyun', 'shandianshu', 'liulianyun'],
  },
  {
    id: 'value',
    title: '高性价比机场推荐榜',
    shortTitle: '高性价比',
    subtitle: '在专线与三网优化中转之间寻找单位流量价格与起步门槛的平衡点',
    criteria: '筛选依据：对比月付起步价、每 100GB 参考成本、1x 标准倍率及可用参考优惠码。',
    brandSlugs: ['jilianyun', 'lightyear', 'edgenova', 'kuaili', 'kosing', 'yunjiexian'],
  },
  {
    id: 'cheap',
    title: '便宜机场节点推荐榜',
    shortTitle: '便宜入门',
    subtitle: '¥15–¥18/月低门槛起步，适合学生党、轻度浏览与初次体验用户',
    criteria: '筛选依据：按已知月付参考起步价升序筛选，优先保留 ¥15–¥18/月档位清晰的品牌。',
    brandSlugs: ['kuaili', 'kosing', 'jilianyun', 'lightyear', 'edgenova'],
  },
  {
    id: 'iplc',
    title: 'IPLC 专线节点推荐榜',
    shortTitle: 'IPLC 专线',
    subtitle: '专门汇总明确标注采用 IPLC 国际私用出租线路的品牌',
    criteria: '筛选依据：仅收录参考资料明确标注 IPLC 专线或 IPLC 组合线路的品牌。',
    brandSlugs: ['edgenova', 'jilianyun', 'lightyear', 'liulianyun'],
  },
  {
    id: 'iepl',
    title: 'IEPL 专线节点推荐榜',
    shortTitle: 'IEPL 专线',
    subtitle: '专门汇总采用 IEPL 国际以太网专线的品牌阵列',
    criteria: '筛选依据：仅收录参考资料明确标注 IEPL 专线、多线 IEPL 或双入口 IEPL 的品牌。',
    brandSlugs: ['speedworld', 'kosing', 'dalaoyun', 'yunjiexian', 'shandianshu', 'huanqiuti', 'liulianyun', 'shenxing'],
  },
  {
    id: 'beginner',
    title: '新手机场推荐榜',
    shortTitle: '新手友好',
    subtitle: '套餐结构清晰、月付试错成本低、主流客户端导入顺畅',
    criteria: '筛选依据：优先筛选月付起步清晰（¥15–¥22）、1x 倍率或经典协议易于上手的品牌。',
    brandSlugs: ['edgenova', 'jilianyun', 'lightyear', 'kuaili', 'kosing'],
  },
];

export function resolveRankingBrands(board: RankingBoard): Brand[] {
  return board.brandSlugs
    .map((slug) => BRANDS.find((b) => b.slug === slug))
    .filter((b): b is Brand => Boolean(b));
}
