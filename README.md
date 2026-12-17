# 我的博客

基于 [Hexo](https://hexo.io/) 8 + [Butterfly](https://butterfly.js.org/) 5.7.3 主题的个人博客，使用 GitHub Actions 自动部署到 GitHub Pages。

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
| `_config.yml` | Hexo 站点配置（标题、作者、`url`、主题、搜索等） |
| `_config.butterfly.yml` | Butterfly 主题配置（菜单、头像、公告、深色模式、评论等） |
| `source/_posts/` | 博客文章（Markdown） |
| `source/about/`、`source/categories/`、`source/tags/` | 关于、分类、标签页面 |
| `.github/workflows/pages.yml` | GitHub Actions 自动构建并部署到 GitHub Pages |
| `public/`、`node_modules/`、`db.json` | 构建产物/依赖，已忽略，不提交 |

## 部署到 GitHub Pages

1. 修改 `_config.yml` 里的 `url`：
   - 用户站点（仓库名 `用户名.github.io`）：`https://用户名.github.io`
   - 项目站点（如仓库名 `blog`）：`https://用户名.github.io/blog`
2. 在 GitHub 新建对应名称的空仓库（不要初始化 README）。
3. 关联远程仓库并推送：

   ```bash
   cd ~/html
   git remote add origin https://github.com/用户名/仓库名.git
   git push -u origin main
   ```

4. 打开仓库 `Settings → Pages`，把 `Build and deployment → Source` 设为 **GitHub Actions**。
5. 等待 Actions 中的 `Deploy Hexo to GitHub Pages` 工作流运行完成，访问 `url` 即可。

## 备注

- 已安装 `hexo-generator-searchdb` 并在主题中启用本地搜索。
- 已安装 `hexo-butterfly-extjs`，`CDN.third_party_provider` 设为 `local`，FontAwesome、typed.js、Share.js 等静态资源随站点一起发布，不依赖 jsDelivr 等外部 CDN。
- 评论系统默认未开启，后续可在 `_config.butterfly.yml` 的 `comments` 中接入 Giscus、Waline、Twikoo 等。
- 当前 git 提交身份为仓库内局部配置 `zheaven <zheaven@users.noreply.github.com>`，可用 `git config user.name` / `git config user.email` 修改。
