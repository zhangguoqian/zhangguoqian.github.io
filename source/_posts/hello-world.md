---
title: 欢迎来到我的博客
date: 2026-12-17 15:30:00
tags:
  - Hexo
  - Butterfly
categories:
  - 随笔
description: 博客搭建完成，开始记录技术与生活。
---

欢迎来到我的博客！这是第一篇文章。

本站使用 [Hexo](https://hexo.io/) 生成，主题是 [Butterfly](https://butterfly.js.org/)，构建后发布到 GitHub Pages；主题资源全部本地托管，不依赖外部 CDN。

在这里我会分享技术实践、踩坑记录与生活随笔。如果某篇文章恰好帮到了你，那便是它最大的价值。

## 如何写新文章

在站点根目录执行：

```bash
npx hexo new "文章标题"
```

然后在 `source/_posts/` 下编辑生成的 Markdown 文件。保存后执行 `npx hexo clean && npx hexo generate` 构建，再把 `public/` 发布到 `gh-pages` 分支即可更新站点。

## 本地预览

```bash
npx hexo server
```

打开浏览器访问 `http://localhost:4000` 即可预览。
