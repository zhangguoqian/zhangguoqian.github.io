'use strict';

/**
 * Warm minimal redesign for the Hexo blog.
 * Replaces the Butterfly header/footer/homepage with a custom editorial layout
 * and decorates post / archive pages, inspired by the reference prototype.
 */

const BRAND = 'Zheaven';

const ICONS = {
  search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  moon: '<svg class="icon-moon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  sun: '<svg class="icon-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  menu: '<svg class="icon-menu" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><svg class="icon-close" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

const NAV = [
  { key: 'home', label: '首页', href: '/' },
  { key: 'posts', label: '文章', href: '/archives/' },
  { key: 'categories', label: '分类', href: '/categories/' },
  { key: 'tags', label: '标签', href: '/tags/' },
  { key: 'about', label: '关于', href: '/about/' }
];

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toArray(query) {
  if (!query) return [];
  if (Array.isArray(query)) return query;
  if (typeof query.toArray === 'function') return query.toArray();
  if (typeof query.forEach === 'function') {
    const arr = [];
    query.forEach(item => arr.push(item));
    return arr;
  }
  return [];
}

function linkFor(rawPath) {
  const p = String(rawPath || '').replace(/^\/+/, '');
  return encodeURI('/' + p);
}

function plainText(html) {
  return String(html || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-zA-Z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function readingTime(content) {
  const text = plainText(content).replace(/\s+/g, '');
  return Math.max(1, Math.ceil(text.length / 400));
}

function formatDate(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return '';
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    }).formatToParts(d);
    const pick = type => (parts.find(p => p.type === type) || {}).value;
    return `${pick('year')} 年 ${pick('month')} 月 ${pick('day')} 日`;
  } catch (e) {
    return d.toISOString().slice(0, 10);
  }
}

function categoriesOf(post) {
  return toArray(post && post.categories).map(cat => ({
    name: cat.name,
    href: linkFor(cat.path || ('categories/' + cat.name + '/'))
  }));
}

function tagsOf(post) {
  return toArray(post && post.tags).map(tag => ({
    name: tag.name,
    href: linkFor(tag.path || ('tags/' + tag.name + '/'))
  }));
}

function pillsHtml(items) {
  return items.map(item =>
    `<a class="tag" href="${esc(item.href)}">${esc(item.name)}</a>`
  ).join('');
}

function headerHtml(active) {
  const links = NAV.map(item =>
    `<a href="${item.href}"${item.key === active ? ' class="active" aria-current="page"' : ''}>${item.label}</a>`
  ).join('');
  return `<header class="site-header" id="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="首页">${esc(BRAND)}<span class="brand-dot">.</span></a>
    <nav class="site-nav" id="site-nav" aria-label="主导航">${links}</nav>
    <div class="header-actions">
      <button class="icon-btn" id="search-button" type="button" title="搜索" aria-label="搜索"><span class="search icon-btn-inner">${ICONS.search}</span></button>
      <button class="icon-btn theme-toggle" id="theme-toggle" type="button" title="切换日间/夜间模式" aria-label="切换日间/夜间模式">${ICONS.moon}${ICONS.sun}</button>
      <button class="icon-btn nav-toggle" id="nav-toggle" type="button" aria-label="打开导航" aria-expanded="false">${ICONS.menu}</button>
    </div>
  </div>
</header>`;
}

function footerHtml() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer" id="footer">
  <div class="container footer-inner">
    <p>&copy; ${year} ${esc(BRAND)} Blog · 用 Hexo 构建</p>
    <div class="footer-links">
      <a href="/">首页</a>
      <a href="/archives/">文章</a>
      <a href="/about/">关于</a>
    </div>
  </div>
</footer>`;
}

function postHeaderHtml(post) {
  const cats = categoriesOf(post);
  const mins = readingTime(post.content);
  return `<header class="post-header">
  <a class="back-link" href="/archives/">← 返回文章列表</a>
  ${cats.length ? `<div class="post-tags">${pillsHtml(cats)}</div>` : ''}
  <h1 class="post-title">${esc(post.title)}</h1>
  <div class="post-meta">
    <time datetime="${esc(new Date(post.date).toISOString())}">${esc(formatDate(post.date))}</time>
    <span class="dot"></span>
    <span>约 ${mins} 分钟阅读</span>
  </div>
</header>`;
}

function homeMainHtml(posts) {
  const categories = [];
  const seen = new Set();
  posts.forEach(post => {
    categoriesOf(post).forEach(cat => {
      if (!seen.has(cat.name)) {
        seen.add(cat.name);
        categories.push(cat.name);
      }
    });
  });

  const filters = ['全部'].concat(categories).map((name, index) =>
    `<button type="button" data-filter="${esc(name)}"${index === 0 ? ' class="is-active"' : ''}>${esc(name)}</button>`
  ).join('');

  const cards = posts.map(post => {
    const cats = categoriesOf(post);
    const catName = cats.length ? cats.map(c => c.name).join(' ') : '未分类';
    const excerpt = post.description ? plainText(post.description) : plainText(post.excerpt || post.content).slice(0, 96);
    const href = linkFor(post.path);
    return `<article class="post-card" data-cat="${esc(catName)}">
  <div class="post-meta">
    <time datetime="${esc(new Date(post.date).toISOString())}">${esc(formatDate(post.date))}</time>
    <span class="dot"></span>
    <span>约 ${readingTime(post.content)} 分钟阅读</span>
  </div>
  <h3><a href="${esc(href)}">${esc(post.title)}</a></h3>
  <p class="post-excerpt">${esc(excerpt)}</p>
  <div class="post-footer">
    <div class="post-tags">${pillsHtml(cats)}</div>
    <a class="read-more" href="${esc(href)}">阅读 →</a>
  </div>
</article>`;
  }).join('\n');

  return `<main class="home-main" id="main-content">
  <section class="hero">
    <div class="container hero-inner">
      <div class="hero-copy">
        <p class="hero-kicker">Hello, world</p>
        <h1>写代码，也写<em>生活</em>。</h1>
        <p class="hero-lead">这里记录我在前端开发、技术学习与日常思考中的点滴。保持好奇，持续输出。</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#posts">阅读文章</a>
          <a class="btn btn-ghost" href="/about/">关于我</a>
        </div>
      </div>
      <div class="hero-visual">
        <img src="/picture/th.jpg" alt="漂浮在海面上的海獭" width="720" height="540" loading="eager">
      </div>
    </div>
  </section>

  <section class="section home-posts" id="posts">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="section-title">最新文章</h2>
          <p class="section-sub">共 ${posts.length} 篇 · 持续更新中</p>
        </div>
        <div class="tag-filter" role="group" aria-label="按分类筛选文章">${filters}</div>
      </div>
      <div class="post-grid">
${cards}
      </div>
    </div>
  </section>
</main>`;
}

function pageHeadHtml(kicker, title, sub) {
  return `<div class="page-head">
  <p class="page-kicker">${esc(kicker)}</p>
  <h1 class="page-title">${esc(title)}</h1>
  ${sub ? `<p class="page-sub">${esc(sub)}</p>` : ''}
</div>`;
}

function notFoundHtml() {
  return `<main class="layout hide-aside" id="content-inner">
  <div id="page" class="page-404">
    <div class="page-head">
      <p class="page-kicker">Error 404</p>
      <h1 class="page-title">页面未找到</h1>
      <p class="page-lead">你访问的页面不存在，或者已经被移动。</p>
    </div>
    <div class="hero-actions">
      <a class="btn btn-primary" href="/">返回首页</a>
      <a class="btn btn-ghost" href="/archives/">浏览文章</a>
    </div>
  </div>
</main>`;
}

hexo.extend.filter.register('after_render:html', function (str, data) {
  if (!str || !/<\/html>/i.test(str)) return str;

  const path = String((data && data.path) || '');
  const postsQuery = this.locals.get('posts');
  const posts = typeof postsQuery.sort === 'function' ? postsQuery.sort('-date').toArray() : toArray(postsQuery);

  const isHome = path === 'index.html';
  const isAbout = path === 'about/index.html';
  const isPost = /^\d{4}\/\d{2}\/\d{2}\//.test(path);
  const is404 = path === '404.html';

  // Active nav item
  let active = '';
  if (isHome) active = 'home';
  else if (isAbout) active = 'about';
  else if (path.startsWith('archives/')) active = 'posts';
  else if (path.startsWith('categories/')) active = 'categories';
  else if (path.startsWith('tags/')) active = 'tags';

  let html = str;

  // Current post document (for post pages)
  let post = null;
  if (isPost) {
    const normalized = '/' + path.replace(/index\.html$/, '');
    post = posts.find(p => ('/' + String(p.path || '')) === normalized) || (data && data.page) || null;
  }

  // Replace Butterfly header with custom header
  html = html.replace(/<header[^>]*id="page-header"[^>]*>[\s\S]*?<\/header>/, headerHtml(active));

  // Replace Butterfly footer with custom footer
  html = html.replace(/<footer[^>]*id="footer"[^>]*>[\s\S]*?<\/footer>/, footerHtml());

  // Body class
  const bodyClass = isHome ? 'site-home' : (isPost ? 'site-post' : 'site-page');
  html = html.replace(/<body([^>]*)>/, `<body$1 class="${bodyClass}">`);

  if (isHome) {
    // Replace homepage main
    html = html.replace(/<main[^>]*id="content-inner"[^>]*>[\s\S]*?<\/main>/, homeMainHtml(posts));
  } else if (is404) {
    // Replace Butterfly 404 illustration with the custom minimal layout
    html = html.replace(/<main[^>]*id="content-inner"[^>]*>[\s\S]*?<\/main>/, notFoundHtml());
  } else if (isPost && post) {
    // Reading progress bar
    html = html.replace(/<body([^>]*)>/, '<body$1>\n<div class="progress-bar" id="progress-bar" aria-hidden="true"></div>');
    // Post header inside #post
    html = html.replace(/<div id="post">/, `<div id="post">\n${postHeaderHtml(post)}`);
  } else {
    // Generic page heads for archive / category / tag pages
    const titleMatch = html.match(/<div class="article-sort-title">([\s\S]*?)<\/div>/);
    if (titleMatch) {
      const rawTitle = plainText(titleMatch[1]);
      const countMatch = rawTitle.match(/(\d+)\s*$/);
      const count = countMatch ? countMatch[1] : '';
      const cleanRaw = rawTitle.replace(/\s*-\s*\d+\s*$/, '').trim();
      let kicker = 'Archive';
      let title = cleanRaw;
      if (path.startsWith('archives/')) {
        kicker = 'Archive';
        const period = path.match(/^archives\/(\d{4})(?:\/(\d{2}))?\//);
        if (period) {
          title = period[2] ? `${period[1]} 年 ${Number(period[2])} 月` : `${period[1]} 年`;
        } else {
          title = cleanRaw || '全部文章';
        }
      } else if (path.startsWith('categories/')) {
        kicker = 'Category';
        title = cleanRaw.replace(/^分类\s*-\s*/, '') || '分类';
      } else if (path.startsWith('tags/')) {
        kicker = 'Tag';
        title = cleanRaw.replace(/^标签\s*-\s*/, '') || '标签';
      }
      const sub = count ? `共 ${count} 篇` : '';
      const replacement = pageHeadHtml(kicker, title, sub);
      html = html.replace(titleMatch[0], replacement);
    } else if (path === 'categories/index.html') {
      const count = (html.match(/class="category-list-item"/g) || []).length;
      html = html.replace(/<div id="page">/, `<div id="page">${pageHeadHtml('Categories', '分类', `共 ${count} 个分类`)}`);
    } else if (path === 'tags/index.html') {
      const total = (html.match(/<div class="tag-cloud-list[^>]*>([\s\S]*?)<\/div>/) || ['', ''])[1].split('<a ').length - 1;
      html = html.replace(/<div id="page">/, `<div id="page">${pageHeadHtml('Tags', '标签', `共 ${total} 个标签`)}`);
    }
  }

  // Hidden compatibility nodes for Butterfly's main.js (prevents null errors after header swap)
  const compat = `<div id="btf-compat" aria-hidden="true" style="display:none!important"><span id="blog-info"><a href="/"><span>${esc(BRAND)}</span></a></span><div id="menus"></div><div id="nav"></div><div id="toggle-menu"></div><div id="scroll-down"></div></div>`;

  // Inject custom behaviour script
  if (!html.includes('/js/site.js')) {
    html = html.replace(/<\/body>/, `${compat}\n<script src="/js/site.js?v=20261222" defer></script>\n</body>`);
  }

  return html;
}, 100);
