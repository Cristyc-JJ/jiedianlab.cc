<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>网站地图 (XML Sitemap)｜节点兰博 JiedianLab</title>
        <style>
          body { font-family: 'PingFang SC','Microsoft YaHei',-apple-system,sans-serif; background:#f7f9fc; color:#0f172a; margin:0; padding:32px 20px; }
          .wrap { max-width:980px; margin:0 auto; background:#fff; border:1px solid #e2e8f0; border-radius:14px; padding:28px 32px; }
          h1 { margin:0 0 8px; font-size:22px; }
          p { margin:0 0 18px; color:#475569; font-size:14px; }
          a { color:#0b6e8c; text-decoration:none; }
          a:hover { text-decoration:underline; }
          table { width:100%; border-collapse:collapse; font-size:13.5px; }
          th, td { text-align:left; padding:10px 12px; border-bottom:1px solid #e2e8f0; }
          th { background:#f8fafc; font-weight:700; color:#334155; }
          tr:hover td { background:#f8fafc; }
          .mono { font-family:ui-monospace,Consolas,monospace; color:#64748b; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>节点兰博 JiedianLab · XML 网站地图</h1>
          <p>
            共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个正式可索引 URL（面向 Google Search Console 与 Bing Webmaster Tools）。
            <a href="https://jiedianlab.cc/">返回首页 →</a>
          </p>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>页面 URL</th>
                <th>最近更新 (lastmod)</th>
                <th>权重</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td class="mono"><xsl:value-of select="position()"/></td>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td class="mono"><xsl:value-of select="sitemap:lastmod"/></td>
                  <td class="mono"><xsl:value-of select="sitemap:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
