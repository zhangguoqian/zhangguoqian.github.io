# Zheaven Blog

基于 [Hexo](https://hexo.io/) 8 + [Butterfly](https://butterfly.js.org/) 5.7.3 主题的个人博客，采用暖色极简阅读风格，部署在 GitHub Pages。

- 线上地址：<https://zhangguoqian.github.io/>
- GitHub 仓库：<https://github.com/zhangguoqian/zhangguoqian.github.io>（用户站点仓库，需与 GitHub 用户名同名）
- `main` 分支：Hexo 源码
- `gh-pages` 分支：构建后的静态站点（`public/` 内容 + `.nojekyll`），GitHub Pages 从该分支根目录发布

## 本地开发

环境：WSL Ubuntu，Node.js 24（通过 nvm 安装）。在项目目录执行：

```bash
cd ~/html
npx hexo server          # 启动本地预览：http://localhost:4000
npx hexo new "文章标题"   # 新建文章，文件位于 source/_posts/
npx hexo clean           # 清理缓存和 public/
npx hexo generate        # 生成静态文件到 public/
```

## 目录说明

| 路径 | 作用 |
|---|---|
| `_config.yml` | Hexo 站点配置（标题、作者、`url`、主题、搜索、部署等） |
| `_config.butterfly.yml` | Butterfly 主题配置（菜单、头像、公告、深色模式、评论等） |
| `source/_posts/` | 博客文章（Markdown） |
| `source/about/`、`source/categories/`、`source/tags/` | 关于、分类、标签页面 |
| `scripts/beautify.js` | Hexo 渲染过滤器：替换顶部导航/页脚/首页与文章头部，生成归档、分类、标签和 404 页的标题区 |
| `source/css/custom.css` | 暖色极简主题样式（亮色/深色、首页、文章、归档、搜索弹窗、移动端） |
| `source/js/site.js` | 前端交互：移动端导航、日夜间切换、首页分类筛选、阅读进度条 |
| `public/`、`node_modules/`、`db.json`、`.deploy_git/` | 构建产物/依赖/部署缓存，已忽略，不提交 |

## 发布与部署

本站采用 Hexo 传统的 `hexo-deployer-git` 方式：构建后把 `public/` 推送到 `gh-pages` 分支，GitHub Pages 再从 `gh-pages` 分支构建。

```bash
cd ~/html
npx hexo clean
npx hexo generate
npx hexo deploy            # 推送到 gh-pages，需要 WSL 内的 git 能访问 GitHub 并具备推送凭据
git add -A && git commit -m "post: 新文章" && git push   # 同步源码到 main（可选）
```

> 说明：仓库的 GitHub Actions 自动部署流程因 GitHub 账号当前存在账单（billing）锁定而无法运行（任务报错 `The job was not started because your account is locked due to a billing issue.`），因此改为从 `gh-pages` 分支直接发布，不依赖 Actions。GitHub Pages 设置：`Settings → Pages → Build and deployment → Source = Deploy from a branch`，分支 `gh-pages`，目录 `/ (root)`。
>
> 本机 WSL 目前无法直连 GitHub 且无法访问 Windows 上的代理（`127.0.0.1:7899`），如 `npx hexo deploy` 推送失败，可先配置 WSL 的代理/凭据，或在 Windows 侧推送 `gh-pages` 分支。GitHub 账号账单问题解决后，也可以改回 GitHub Actions 自动部署。

> 注意：GitHub Pages 用户站点的仓库名必须与 GitHub 用户名一致（`用户名.github.io`）。例如用户名 `zhangguoqian` 对应 `zhangguoqian/zhangguoqian.github.io` → `https://zhangguoqian.github.io/`；仓库叫 `zheaven.github.io` 并不能发布到 `https://zheaven.github.io`，那个地址只属于 GitHub 账号 `zheaven` 名下的同名仓库。
>
> 如果以后改用项目仓库（如 `blog`），需把 `_config.yml` 的 `url` 改为 `https://用户名.github.io/blog`。

## 备注

- 已安装 `hexo-generator-searchdb` 并在主题中启用本地搜索。
- 已安装 `hexo-butterfly-extjs`，`CDN.third_party_provider` 设为 `local`，FontAwesome、typed.js、Share.js 等静态资源随站点一起发布，不依赖 jsDelivr 等外部 CDN。
- 评论系统默认未开启，后续可在 `_config.butterfly.yml` 的 `comments` 中接入 Giscus、Waline、Twikoo 等。
- 当前 git 提交身份为仓库内局部配置 `zheaven <zheaven@users.noreply.github.com>`，可用 `git config user.name` / `git config user.email` 修改。
