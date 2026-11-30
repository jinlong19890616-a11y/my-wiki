# 我的知识库 · 文档站

一份纯静态、零依赖的文档站骨架：三栏布局、站内搜索、深浅主题、hash 路由，不需要构建工具、数据库或 CDN，直接托管到 GitHub Pages。

- 仓库：<https://github.com/jinlong19890616-a11y/my-wiki>
- 默认地址：<https://jinlong19890616-a11y.github.io/my-wiki/>
- 自定义域名：<https://aa.aurx.top/>（已绑定，HTTPS 证书由 GitHub 自动签发）

```
my-wiki/
├── index.html                    页面骨架（顶栏、侧栏、正文容器）
├── assets/
│   ├── content.js                ★ 唯一需要改的文件：站点信息 + 目录 + 全部正文
│   ├── app.js                    路由、目录、搜索、主题
│   └── style.css                 设计令牌与布局
├── .github/workflows/pages.yml   GitHub Pages 自动部署
├── deploy.sh                     构建 dist/（工作流会调用）
├── robots.txt
├── CNAME                         （可选）绑定自定义域名时才创建
└── README.md
```

## 改内容

日常只改 `assets/content.js`，里面是 `window.WIKI` 一个对象：

| 字段 | 作用 |
| --- | --- |
| `site` | 站点名、副标题、版本号、首页 id、顶栏按钮、页脚/侧栏外链 |
| `nav` | 左侧目录，按 `group` 分组，每项是 `{ id, title }` |
| `pages` | 正文，key 必须和 `nav` 里的 `id` 一致，值是 `{ title, desc, body }` |

`body` 里直接写 HTML 片段。可用的排版组件（`callout`、`steps`、`cards`、表格、`copyline` 等）在站内「排版组件速查」一页有示例。

三个注意点：

1. `body` 用反引号模板字符串包裹，正文里不要再出现裸反引号；要显示用 `&#96;`。
2. 正文里的 `${` 会被当成插值，需要写 `\${` 或避开。
3. 站内链接写 `#/页面id`；外链加 `target="_blank" rel="noopener"`。

改完可以用 `node --check assets/content.js` 先查语法。

如果还要改这些，才需要动别的文件：

- `index.html`：`<title>`、`<meta name="description">`、`og:*` 标签、favicon（浏览器标签标题由 `content.js` 自动生成，但分享卡片信息是静态的）。
- `assets/style.css`：配色变量集中在开头 `:root` 和 `[data-theme="light"]` 两段。
- `deploy.sh`：往 `assets/` 加了图片等新资源时，要在这里补一行 `cp`。

## 本地预览

```sh
cd my-wiki
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080
```

也可以用 `./deploy.sh` 只构建出 `dist/`（不发布任何东西），检查产物内容。`dist/` 已在 `.gitignore` 中，不要提交。

## 部署到 GitHub Pages

1. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**（不是「Deploy from a branch」）。
2. 推送到 `main`：

   ```sh
   git add .
   git commit -m "更新文档"
   git push
   ```

3. `.github/workflows/pages.yml` 会执行 `./deploy.sh` 生成 `dist/`，再用 `actions/deploy-pages` 发布。约一分钟后生效，可在 Actions 页看日志。

`deploy.sh` 会自动把产物里 `?v=` 换成构建时间（绕开浏览器缓存），并生成 `404.html`，所以源码里的版本号不用手动改。仓库需要是 public。

## 绑定自定义域名：aa.aurx.top

计划绑定的域名是 `aa.aurx.top`，DNS 托管在 Cloudflare。

**当前状态（2026-11-30）**：已绑定完成。`https://aa.aurx.top/` 返回 200，HTTPS 证书由 GitHub 自动签发，Enforce HTTPS 已开启；`github.io` 地址仍可访问。

配置记录（供迁移或重建时参考）：

1. Cloudflare → `aurx.top` → DNS：`CNAME` / 名称 `aa` / 目标 `jinlong19890616-a11y.github.io` / 代理状态**仅 DNS（灰云）**。不要开橙云代理，否则 GitHub 无法完成域名校验与证书签发。
2. 等记录生效，确认 `dig +short aa.aurx.top CNAME` 返回 `jinlong19890616-a11y.github.io.`。
3. 仓库根目录 `CNAME` 文件内容只有一行 `aa.aurx.top`；`deploy.sh` 会把它复制进 `dist/`，保证每次 Actions 部署都不会丢掉域名配置。
4. **还要显式登记一次 custom domain**：Settings → Pages → Custom domain 填 `aa.aurx.top`，或用 API `gh api -X PUT repos/<owner>/<repo>/pages -f cname=aa.aurx.top`。只放 `CNAME` 文件不够，GitHub 不会自动把域名和仓库关联起来。
5. 登记后**重跑一次工作流**（Actions → Run workflow）刷新 Pages 后端与 CDN 缓存，再确认 Enforce HTTPS 已开启。

> 排查提示：只改 DNS、没登记 custom domain 时，访问新域名会看到 GitHub 的 `Site not found / There isn't a GitHub Pages site here` 404 页面，HTTPS 还会报证书名称不匹配。证书签发后如果仍是 404，多半是 CDN 缓存了旧页面，重跑一次部署或加随机查询参数即可绕过。

根域名（不带子域）要用 `A` 记录指向 GitHub Pages 的四个 IP，不能用 CNAME。

## 目录里现在放的是什么

`assets/content.js` 里的 7 个页面是「使用说明书」骨架：欢迎、三步写好内容、目录与页面结构、排版组件速查、HTML 与转义注意、发布与更新、常见问题。正式使用时可以整组删掉，只留 `intro` 作为首页，再按自己的主题重建 `nav` 和 `pages`。

## 来源与许可

模板代码与样式源自 [weitie79-wq/montahd-wiki](https://github.com/weitie79-wq/montahd-wiki)，以 MIT 协议发布，`LICENSE` 保留了原版权声明（MIT 要求）。原项目的名称、标识、站点内容与业务文案**不在授权范围内，本仓库未使用**；品牌、配色、链接和全部示例内容均已替换为通用占位内容。
