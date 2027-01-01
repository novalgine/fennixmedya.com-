const blogPosts = require('./src/data/blog-posts.json');

// Blog yazıları için gerçek tarihler; diğer sayfalarda lastmod hiç yazılmaz
// (her build'de "bugün" damgalamak, arama motorlarının lastmod'u yok saymasına yol açar)
const lastmodByPath = Object.fromEntries(
  blogPosts.map((p) => [
    `/blog/${p.slug}`,
    `${p.dateModified || p.date}T00:00:00+03:00`,
  ])
);

// Elle güncellenen statik sayfalar — yalnızca içerik gerçekten değiştiğinde tarih girilir
Object.assign(lastmodByPath, {
  '/hizmetler/sosyal-medya-video': '2027-01-02T00:00:00+03:00',
  '/hizmetler/sosyal-medya-video/klinikler': '2027-01-01T00:00:00+03:00',
  '/hizmetler/sosyal-medya-video/koclar-ve-egitmenler': '2027-01-02T00:00:00+03:00',
  '/hizmetler/sosyal-medya-video/tiyatrolar': '2027-01-02T00:00:00+03:00',
  '/hizmetler/sosyal-medya-video/butik-markalar': '2026-12-29T00:00:00+03:00',
  '/portfolyo': '2027-01-01T00:00:00+03:00',
  '/': '2027-01-02T00:00:00+03:00',
  '/fiyatlar': '2027-01-01T00:00:00+03:00',
});

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://fennixmedya.com',
  generateRobotsTxt: false,
  // opengraph-image bir sayfa değil, üretilen görsel rotası — dizinde yeri yok
  exclude: ['/opengraph-image', '/icon', '/apple-icon'],
  changefreq: 'weekly',
  priority: 0.7,
  transform: async (config, path) => {
    // Higher priority for homepage and service pages
    let priority = 0.7;
    let changefreq = 'weekly';
    
    if (path === '/') {
      priority = 1.0;
      changefreq = 'daily';
    } else if (path === '/hizmetler' || path.startsWith('/hizmetler/')) {
      priority = 0.9;
    } else if (path === '/fiyatlar') {
      priority = 0.9;
    } else if (path === '/portfolyo') {
      priority = 0.8;
    } else if (path.startsWith('/blog/') && path !== '/blog') {
      priority = 0.7;
      changefreq = 'monthly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: lastmodByPath[path],
    };
  },
};
