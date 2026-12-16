# 倔强小诺的个人站

基于 VitePress 搭建的个人内容站。

## 本地开发

```bash
npm install       # 安装依赖
npm run dev       # 启动本地预览 http://localhost:5173
npm run build     # 构建，产物在 docs/.vitepress/dist
```

## 写文章

在 `docs/` 下对应栏目目录新建 `.md` 文件，带上 frontmatter：

```markdown
---
title: 文章标题
description: 一句话简介
date: 2026-12-16
category: ai        # interview / ai / projects / pitfalls / thinking
tag: MCP
---
正文……
```

保存后文章会自动出现在对应栏目列表和首页「最近更新」区域（首页最近更新是手写的，需要时手动改 `HomePage.vue`）。

## 部署到公网（免费）

方案：代码放 GitHub，用 Cloudflare Pages 托管。全程 0 元。

### 第一步：把代码推到 GitHub

1. 注册并登录 [GitHub](https://github.com)
2. 新建一个仓库，比如叫 `my-site`（公开或私有都行）
3. 在本项目目录执行（把 `你的用户名` 和 `my-site` 换成你自己的）：

```bash
git init
git add .
git commit -m "init site"
git branch -M main
git remote add origin https://github.com/你的用户名/my-site.git
git push -u origin main
```

### 第二步：在 Cloudflare Pages 创建站点

1. 注册并登录 [Cloudflare](https://dash.cloudflare.com)
2. 左侧菜单进入 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. 选择 GitHub，授权，选中刚才的 `my-site` 仓库
4. 构建配置填写：

| 配置项 | 值 |
| --- | --- |
| Framework preset | VitePress |
| Build command | `npm run build` |
| Build output directory | `docs/.vitepress/dist` |
| Node.js 版本 | 20 或更高 |

5. 点 **Save and Deploy**，等一两分钟，会得到一个免费网址：`https://my-site.pages.dev`

### 第三步：以后更新文章

写完文章后，只需：

```bash
git add .
git commit -m "新增文章"
git push
```

Cloudflare 会自动重新构建并发布，几十秒后线上就是新的。

### 第四步（可选）：绑自己的域名

 bought 一个域名后（如阿里云、腾讯云，约几十元/年），在 Cloudflare Pages 项目的 **Custom domains** 里添加域名，按提示去域名商那里改 DNS 解析即可，HTTPS 证书 Cloudflare 自动配。

## 关于抖音引流

抖音个人号简介直接放外部网址通常受限。建议：
- 先把网站做成深度内容沉淀地
- 用企业号/蓝V的官网组件，或达到粉丝门槛后再挂链接
- 视频里用「主页有整理」这类合规话术引导
