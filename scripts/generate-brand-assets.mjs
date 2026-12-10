import fs from 'node:fs';
import path from 'node:path';

const brands = [
  {
    slug: 'edgenova',
    cn: '边缘节点',
    en: 'EdgeNova',
    monogram: 'EN',
    lineTag: '全线 IPLC 专线',
    nodesTag: '参考 200+ 节点 · 1x 倍率',
    bg1: '#071520',
    bg2: '#0D2A3A',
    accent: '#06B6D4',
    highlight: '#B8F527',
    pattern: 'hex-mesh',
    rankLabel: 'NO.01 主推专线',
  },
  {
    slug: 'jilianyun',
    cn: '极连云',
    en: 'JiLianYun',
    monogram: 'JL',
    lineTag: '全 IPLC + 多站 BGP',
    nodesTag: '参考 150+ 节点 · 1x 倍率',
    bg1: '#0B1829',
    bg2: '#132C4A',
    accent: '#38BDF8',
    highlight: '#2DD4BF',
    pattern: 'orbit-rings',
    rankLabel: 'NO.02 梯度优选',
  },
  {
    slug: 'lightyear',
    cn: '光年梯',
    en: 'Lightyear',
    monogram: 'LY',
    lineTag: '全程 IPLC 物理专线',
    nodesTag: '参考 120+ 节点 · VLESS / Hy2',
    bg1: '#121526',
    bg2: '#1F2544',
    accent: '#818CF8',
    highlight: '#34D399',
    pattern: 'light-beams',
    rankLabel: 'NO.03 协议前沿',
  },
  {
    slug: 'speedworld',
    cn: '速界',
    en: 'SpeedWorld',
    monogram: 'SW',
    lineTag: 'IEPL 企业级专线',
    nodesTag: '参考 160+ 节点 · 多周期',
    bg1: '#0C1A1E',
    bg2: '#14333C',
    accent: '#14B8A6',
    highlight: '#FACC15',
    pattern: 'speed-tracks',
    rankLabel: 'NO.04 企业专线',
  },
  {
    slug: 'kuaili',
    cn: '快狸',
    en: 'KuaiLi',
    monogram: 'KL',
    lineTag: 'BGP 三网优化 + 专线备份',
    nodesTag: '参考 140+ 节点 · ¥15 起',
    bg1: '#1C1612',
    bg2: '#33251B',
    accent: '#F59E0B',
    highlight: '#38BDF8',
    pattern: 'tri-grid',
    rankLabel: 'NO.05 轻量入门',
  },
  {
    slug: 'kosing',
    cn: '可信云',
    en: 'Kosing Cloud',
    monogram: 'KC',
    lineTag: 'IEPL 专线 · VLESS / Trojan',
    nodesTag: '参考 110+ 节点 · ¥15 起',
    bg1: '#0F1B18',
    bg2: '#18342C',
    accent: '#10B981',
    highlight: '#A3E635',
    pattern: 'shield-nodes',
    rankLabel: 'NO.06 均衡性价比',
  },
  {
    slug: 'yunjiexian',
    cn: '云界线',
    en: 'YunJieXian',
    monogram: 'YJ',
    lineTag: 'IEPL 基础专线',
    nodesTag: '参考 120+ 节点 · SS / Trojan',
    bg1: '#0F172A',
    bg2: '#1E293B',
    accent: '#60A5FA',
    highlight: '#22D3EE',
    pattern: 'horizon-waves',
    rankLabel: 'NO.07 稳定日常',
  },
  {
    slug: 'dalaoyun',
    cn: '大佬云',
    en: 'DaLaoYun',
    monogram: 'DL',
    lineTag: '多线 IEPL + 多地 BGP',
    nodesTag: '参考 180+ 节点 · 多入口',
    bg1: '#161422',
    bg2: '#292440',
    accent: '#A78BFA',
    highlight: '#38BDF8',
    pattern: 'multi-hub',
    rankLabel: 'NO.08 大规模节点',
  },
  {
    slug: 'huanqiuti',
    cn: '环球梯',
    en: 'HuanQiuTi',
    monogram: 'HQ',
    lineTag: 'BGP 中转 + IEPL 专线',
    nodesTag: '参考 100+ 节点 · 混合路由',
    bg1: '#0B1D26',
    bg2: '#14394A',
    accent: '#0EA5E9',
    highlight: '#FDE047',
    pattern: 'globe-arcs',
    rankLabel: 'NO.09 全球路由',
  },
  {
    slug: 'shandianshu',
    cn: '闪电鼠',
    en: 'ShanDianShu',
    monogram: 'SD',
    lineTag: 'IEPL 双入口专线',
    nodesTag: '参考 110+ 节点 · 双入口冗余',
    bg1: '#1A1610',
    bg2: '#332B19',
    accent: '#EAB308',
    highlight: '#22D3EE',
    pattern: 'bolt-links',
    rankLabel: 'NO.10 双入口专线',
  },
  {
    slug: 'liulianyun',
    cn: '榴莲云',
    en: 'LiuLianYun',
    monogram: 'LL',
    lineTag: 'IPLC / IEPL 组合线路',
    nodesTag: '参考 120+ 节点 · 双专线组合',
    bg1: '#141B12',
    bg2: '#24351E',
    accent: '#84CC16',
    highlight: '#2DD4BF',
    pattern: 'facet-mesh',
    rankLabel: 'NO.11 组合专线',
  },
  {
    slug: 'shenxing',
    cn: '神行加速',
    en: 'ShenXing',
    monogram: 'SX',
    lineTag: 'IEPL 专线网络',
    nodesTag: '参考 100+ 节点 · 低延迟优化',
    bg1: '#1A1219',
    bg2: '#331E30',
    accent: '#F43F5E',
    highlight: '#38BDF8',
    pattern: 'pulse-vector',
    rankLabel: 'NO.12 敏捷加速',
  },
];

function renderPattern(pattern, accent, highlight) {
  switch (pattern) {
    case 'hex-mesh':
      return `
        <g opacity="0.32" stroke="${accent}" stroke-width="1.3">
          <polygon points="560,70 615,102 615,166 560,198 505,166 505,102" fill="${accent}" fill-opacity="0.08"/>
          <polygon points="670,134 725,166 725,230 670,262 615,230 615,166" fill="${highlight}" fill-opacity="0.08"/>
          <polygon points="560,198 615,230 615,294 560,326 505,294 505,230" fill="none"/>
          <line x1="440" y1="220" x2="560" y2="134" stroke="${highlight}" stroke-width="2"/>
          <line x1="560" y1="134" x2="670" y2="198" stroke="${accent}" stroke-width="2"/>
        </g>
        <circle cx="560" cy="134" r="7" fill="${highlight}"/>
        <circle cx="670" cy="198" r="6" fill="${accent}"/>
        <circle cx="440" cy="220" r="5" fill="#F8FAFC"/>
      `;
    case 'orbit-rings':
      return `
        <g opacity="0.36" fill="none">
          <ellipse cx="615" cy="215" rx="150" ry="62" transform="rotate(-18 615 215)" stroke="${accent}" stroke-width="1.6"/>
          <ellipse cx="615" cy="215" rx="108" ry="108" stroke="${highlight}" stroke-width="1.2" stroke-dasharray="6 6"/>
          <circle cx="615" cy="215" r="42" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.8"/>
        </g>
        <circle cx="515" cy="165" r="6" fill="${highlight}"/>
        <circle cx="718" cy="252" r="7" fill="${accent}"/>
        <circle cx="615" cy="215" r="8" fill="#F8FAFC"/>
      `;
    case 'light-beams':
      return `
        <g opacity="0.4">
          <line x1="430" y1="360" x2="760" y2="60" stroke="${accent}" stroke-width="2.5"/>
          <line x1="470" y1="380" x2="780" y2="120" stroke="${highlight}" stroke-width="1.8" stroke-dasharray="8 6"/>
          <line x1="520" y1="400" x2="790" y2="200" stroke="${accent}" stroke-width="1.3"/>
          <circle cx="660" cy="150" r="38" fill="${accent}" fill-opacity="0.18" stroke="${highlight}" stroke-width="1.5"/>
        </g>
        <circle cx="660" cy="150" r="7" fill="${highlight}"/>
        <circle cx="550" cy="250" r="5" fill="#F8FAFC"/>
      `;
    case 'speed-tracks':
      return `
        <g opacity="0.38" stroke-linecap="round">
          <path d="M440 130H720" stroke="${accent}" stroke-width="3"/>
          <path d="M480 180H760" stroke="${highlight}" stroke-width="2.2" stroke-dasharray="18 10"/>
          <path d="M450 230H700" stroke="${accent}" stroke-width="2"/>
          <path d="M510 280H750" stroke="${accent}" stroke-width="1.4" opacity="0.6"/>
        </g>
        <circle cx="720" cy="130" r="7" fill="${highlight}"/>
        <circle cx="700" cy="230" r="6" fill="${accent}"/>
      `;
    case 'tri-grid':
      return `
        <g opacity="0.35" stroke="${accent}" stroke-width="1.5" fill="none">
          <polygon points="610,85 735,300 485,300" fill="${accent}" fill-opacity="0.08"/>
          <polygon points="610,135 690,275 530,275" stroke="${highlight}" stroke-width="1.3"/>
          <line x1="610" y1="85" x2="610" y2="300" stroke-dasharray="4 4"/>
        </g>
        <circle cx="610" cy="85" r="7" fill="${highlight}"/>
        <circle cx="735" cy="300" r="6" fill="${accent}"/>
        <circle cx="485" cy="300" r="6" fill="${accent}"/>
      `;
    case 'shield-nodes':
      return `
        <g opacity="0.36" fill="none">
          <path d="M620 88L716 128V224C716 286 672 332 620 352C568 332 524 286 524 224V128L620 88Z" fill="${accent}" fill-opacity="0.1" stroke="${accent}" stroke-width="2"/>
          <path d="M620 128L682 154V218C682 260 654 292 620 306C586 292 558 260 558 218V154L620 128Z" stroke="${highlight}" stroke-width="1.4" stroke-dasharray="5 5"/>
        </g>
        <circle cx="620" cy="212" r="8" fill="${highlight}"/>
      `;
    case 'horizon-waves':
      return `
        <g opacity="0.38" fill="none">
          <path d="M410 260C490 190 560 300 640 220C700 160 740 210 790 170" stroke="${accent}" stroke-width="2.5"/>
          <path d="M410 300C500 230 570 340 650 260C710 200 750 250 790 210" stroke="${highlight}" stroke-width="1.8" stroke-dasharray="6 5"/>
        </g>
        <circle cx="640" cy="220" r="7" fill="${highlight}"/>
        <circle cx="520" cy="245" r="5" fill="${accent}"/>
      `;
    case 'multi-hub':
      return `
        <g opacity="0.38" stroke="${accent}" stroke-width="1.6">
          <line x1="620" y1="215" x2="510" y2="120"/>
          <line x1="620" y1="215" x2="735" y2="125"/>
          <line x1="620" y1="215" x2="505" y2="310"/>
          <line x1="620" y1="215" x2="740" y2="305"/>
          <circle cx="620" cy="215" r="52" fill="${accent}" fill-opacity="0.12"/>
        </g>
        <circle cx="620" cy="215" r="9" fill="${highlight}"/>
        <circle cx="510" cy="120" r="6" fill="${accent}"/>
        <circle cx="735" cy="125" r="6" fill="${accent}"/>
        <circle cx="505" cy="310" r="6" fill="${accent}"/>
        <circle cx="740" cy="305" r="6" fill="${accent}"/>
      `;
    case 'globe-arcs':
      return `
        <g opacity="0.36" fill="none" stroke="${accent}" stroke-width="1.5">
          <circle cx="625" cy="220" r="112" fill="${accent}" fill-opacity="0.07"/>
          <ellipse cx="625" cy="220" rx="54" ry="112"/>
          <ellipse cx="625" cy="220" rx="112" ry="44" stroke="${highlight}"/>
          <line x1="513" y1="220" x2="737" y2="220"/>
        </g>
        <circle cx="675" cy="180" r="7" fill="${highlight}"/>
        <circle cx="570" cy="255" r="6" fill="#F8FAFC"/>
      `;
    case 'bolt-links':
      return `
        <g opacity="0.4" fill="none">
          <polyline points="540,95 650,95 585,205 685,205 550,350" stroke="${accent}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
          <polyline points="585,205 735,140" stroke="${highlight}" stroke-width="2" stroke-dasharray="6 5"/>
        </g>
        <circle cx="585" cy="205" r="8" fill="${highlight}"/>
        <circle cx="735" cy="140" r="6" fill="${accent}"/>
      `;
    case 'facet-mesh':
      return `
        <g opacity="0.36" stroke="${accent}" stroke-width="1.5" fill="none">
          <polygon points="620,86 730,175 688,325 552,325 510,175" fill="${accent}" fill-opacity="0.09"/>
          <line x1="620" y1="86" x2="688" y2="325" stroke="${highlight}"/>
          <line x1="620" y1="86" x2="552" y2="325"/>
          <line x1="510" y1="175" x2="730" y2="175" stroke-dasharray="4 4"/>
        </g>
        <circle cx="620" cy="86" r="7" fill="${highlight}"/>
        <circle cx="730" cy="175" r="6" fill="${accent}"/>
      `;
    default:
      return `
        <g opacity="0.4" fill="none">
          <polyline points="430,245 505,245 545,145 595,305 645,175 690,245 775,245" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="645" cy="175" r="36" stroke="${highlight}" stroke-width="1.4" stroke-dasharray="5 5"/>
        </g>
        <circle cx="645" cy="175" r="7" fill="${highlight}"/>
        <circle cx="545" cy="145" r="6" fill="#F8FAFC"/>
      `;
  }
}

for (const b of brands) {
  const dir = path.join(process.cwd(), 'public', 'images', 'brands', b.slug);
  fs.mkdirSync(dir, { recursive: true });

  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80" fill="none" role="img" aria-label="${b.cn} ${b.en} 原创品牌标识">
  <defs>
    <linearGradient id="g-${b.slug}" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${b.bg1}"/>
      <stop offset="100%" stop-color="${b.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="80" height="80" rx="18" fill="url(#g-${b.slug})" stroke="${b.accent}" stroke-opacity="0.45" stroke-width="1.5"/>
  <circle cx="61" cy="19" r="5" fill="${b.highlight}"/>
  <path d="M16 61H64" stroke="${b.accent}" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
  <text x="40" y="47" text-anchor="middle" font-family="'Inter','Segoe UI',sans-serif" font-size="25" font-weight="800" fill="#F8FAFC" letter-spacing="1">${b.monogram}</text>
  <text x="40" y="72" text-anchor="middle" font-family="'Inter',monospace" font-size="7.5" font-weight="700" fill="${b.accent}" letter-spacing="1.2">${b.en.slice(0, 10).toUpperCase()}</text>
</svg>
`;

  const coverSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450" fill="none" role="img" aria-label="${b.cn}（${b.en}）品牌视觉封面图">
  <defs>
    <linearGradient id="cov-${b.slug}" x1="0" y1="0" x2="800" y2="450" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${b.bg1}"/>
      <stop offset="100%" stop-color="${b.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#cov-${b.slug})"/>
  <g opacity="0.1" stroke="${b.accent}" stroke-width="1">
    <path d="M0 90H800M0 180H800M0 270H800M0 360H800"/>
    <path d="M100 0V450M200 0V450M300 0V450M400 0V450M500 0V450M600 0V450M700 0V450"/>
  </g>
  ${renderPattern(b.pattern, b.accent, b.highlight)}
  <rect x="42" y="42" width="166" height="32" rx="16" fill="#0B131B" fill-opacity="0.7" stroke="${b.accent}" stroke-opacity="0.7"/>
  <text x="125" y="63" text-anchor="middle" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="13" font-weight="700" fill="${b.highlight}">${b.rankLabel}</text>
  <text x="42" y="168" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="54" font-weight="800" fill="#F8FAFC">${b.cn}</text>
  <text x="44" y="210" font-family="'Inter','Segoe UI',monospace" font-size="22" font-weight="700" fill="${b.accent}" letter-spacing="2">${b.en.toUpperCase()}</text>
  <rect x="42" y="254" width="330" height="44" rx="10" fill="#0B131B" fill-opacity="0.65" stroke="${b.accent}" stroke-opacity="0.4"/>
  <text x="60" y="281" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="16" font-weight="600" fill="#E2E8F0">${b.lineTag}</text>
  <text x="44" y="336" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="15" fill="#9FB3C8">${b.nodesTag}</text>
  <line x1="42" y1="388" x2="758" y2="388" stroke="${b.accent}" stroke-opacity="0.25"/>
  <text x="42" y="418" font-family="'Inter',monospace" font-size="12" font-weight="700" fill="${b.accent}" letter-spacing="1.5">JIEDIANLAB.CC · ORIGINAL EDITORIAL VISUAL</text>
</svg>
`;

  const bannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 380" width="1200" height="380" fill="none" role="img" aria-label="${b.cn}（${b.en}）品牌横幅图">
  <defs>
    <linearGradient id="ban-${b.slug}" x1="0" y1="0" x2="1200" y2="380" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${b.bg1}"/>
      <stop offset="100%" stop-color="${b.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="380" rx="20" fill="url(#ban-${b.slug})"/>
  <g opacity="0.1" stroke="${b.accent}" stroke-width="1">
    <path d="M0 76H1200M0 152H1200M0 228H1200M0 304H1200"/>
    <path d="M120 0V380M240 0V380M360 0V380M480 0V380M600 0V380M720 0V380M840 0V380M960 0V380M1080 0V380"/>
  </g>
  <g transform="translate(360,-30)">
    ${renderPattern(b.pattern, b.accent, b.highlight)}
  </g>
  <rect x="56" y="46" width="176" height="32" rx="16" fill="#0B131B" fill-opacity="0.72" stroke="${b.accent}" stroke-opacity="0.7"/>
  <text x="144" y="67" text-anchor="middle" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="13" font-weight="700" fill="${b.highlight}">${b.rankLabel}</text>
  <text x="56" y="164" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="56" font-weight="800" fill="#F8FAFC">${b.cn} · ${b.en}</text>
  <text x="56" y="216" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="22" font-weight="600" fill="${b.accent}">${b.lineTag} ｜ ${b.nodesTag}</text>
  <text x="56" y="276" font-family="'PingFang SC','Microsoft YaHei',sans-serif" font-size="16" fill="#CBD5E1">节点兰博 JiedianLab 品牌档案 · 线路架构、协议兼容、套餐参考与选购分析</text>
  <text x="56" y="340" font-family="'Inter',monospace" font-size="12" font-weight="700" fill="${b.accent}" letter-spacing="1.6">JIEDIANLAB.CC / BRANDS / ${b.slug.toUpperCase()} · EDITORIAL VISUAL</text>
</svg>
`;

  fs.writeFileSync(path.join(dir, 'logo.svg'), logoSvg, 'utf8');
  fs.writeFileSync(path.join(dir, 'cover.svg'), coverSvg, 'utf8');
  fs.writeFileSync(path.join(dir, 'brand-banner.svg'), bannerSvg, 'utf8');
}

console.log(`Generated assets for ${brands.length} brands.`);
