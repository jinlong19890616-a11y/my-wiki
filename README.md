# 臻影 · 帮助中心

纯静态、零依赖的影音服务文档站：墨黑 + 香槟金主题、左侧常驻目录、站内搜索、深浅主题、hash 路由，不需要构建工具、数据库或 CDN，托管在 GitHub Pages。

- 正式地址：<https://wiki.kingemby.com/>
- 备用地址：<https://jinlong19890616-a11y.github.io/my-wiki/>
- 仓库：<https://github.com/jinlong19890616-a11y/my-wiki>

| 站点信息 | 值 |
| --- | --- |
| 品牌 | 臻影 / ULTRA HD MOVIE SERVER |
| 控制中心 | <https://manage.kingemby.com> |
| Telegram 交流群 | <https://t.me/kingemby> |
| 求片 Bot（入口） | [@Es0007_bot](https://t.me/Es0007_bot) |

```
my-wiki/
├── index.html                    页面骨架（左侧目录、顶栏、正文容器、页脚）
├── assets/
│   ├── content.js                ★ 站点信息 + 目录 + 全部正文
│   ├── app.js                    路由、侧栏目录、首页索引、章节条、搜索、主题
│   ├── style.css                 墨黑 / 香槟金主题与布局（深/浅两套变量）
│   ├── logo.jpg                  完整 logo（首页封面，512×512）
│   ├── mark.jpg                  裁掉文字的圆形标志（侧栏，256×256）
│   └── favicon.png               浏览器图标（64×64）
├── .github/workflows/pages.yml   GitHub Pages 自动部署
├── deploy.sh                     构建 dist/（工作流会调用）
├── CNAME                         自定义域名 wiki.kingemby.com
├── robots.txt
└── README.md
```

## 设计风格

当前是**墨黑 / 香槟金**：深灰石板底 + 低饱和金色，与品牌 logo 的材质一致。

- **默认深色**，冷白文字配香槟金强调；右上角可切浅色（冷白纸面 + 墨黑按钮 + 深金），选择记在 `localStorage`（键 `zhenying-wiki-theme`）。
- **左侧 276px 常驻目录**：品牌、搜索框、按章节分组的导航、外链与版本号；当前页用金色左边条高亮。
- 右侧是阅读区：首页 = 封面（大标题 + 完整 logo）+「按主题浏览」四组索引；内页 = 面包屑 + 大标题 +「本页章节」横排胶囊 + 宽阅读区。
- 窄屏（≤980px）目录收成左侧抽屉，顶栏出现汉堡按钮，点遮罩或链接自动收起。
- 细线分隔、几乎不用圆角和阴影：提示块是左侧色条，链接列表是细线行，表格是编辑式横线；大号中文衬线标题（Songti SC / 宋体系），正文用无衬线。

想换风格时，改 `assets/style.css` 开头 `:root`（默认深色）与 `[data-theme="light"]` 两组变量就能整站换色；若要改布局骨架，需同时改 `index.html` 结构和 `assets/app.js` 的 `render()`。

## 改内容

日常只改 `assets/content.js`，里面是 `window.WIKI` 一个对象：

| 字段 | 作用 |
| --- | --- |
| `site` | 站点名、副标题、版本、首页 id、顶栏按钮、页脚/侧栏外链 |
| `nav` | 左侧目录与首页分组索引，按 `group` 分组，每项是 `{ id, title }` |
| `pages` | 正文，key 必须和 `nav` 里的 `id` 一致，值是 `{ title, desc, body }` |

正文 `body` 直接写 HTML 片段，可用 `callout-note` / `callout-tip` / `callout-warn`、`steps`、`cards`、`copyline`、表格等现成 class。

三个注意点：

1. `body` 用反引号模板字符串包裹，正文里不要再出现裸反引号；要显示用 `&#96;`。
2. 正文里的 `${` 会被当成插值，需要写 `\${` 或避开。
3. 站内链接写 `#/页面id`；外链加 `target="_blank" rel="noopener"`。

改完先跑 `node --check assets/content.js` 查语法。

> **改控制中心 / 群链接 / 机器人时要注意**：`site` 对象只管顶栏按钮、侧栏底部和页脚；正文里还有多处硬编码的链接文字（注册、登录、FAQ、求片流程等）。换地址时用编辑器全局搜索 `manage.kingemby.com`、`t.me/kingemby`、`Es0007_bot`，一起替换。

其他文件按需改动：

- `index.html`：`<title>`、`<meta name="description">`、`og:*`、favicon 引用（浏览器标签标题由 `content.js` 自动生成）。
- `assets/style.css`：配色变量集中在开头 `:root`（默认墨黑）和 `[data-theme="light"]` 两段，香槟金是唯一强调色。
- `deploy.sh`：往 `assets/` 加新图片时，要把它加进那行 `cp`，否则上线后 404。
- `assets/logo.jpg` / `mark.jpg` / `favicon.png`：替换品牌图时保持这三个文件名即可，无需改代码。

## 本地预览

```sh
cd my-wiki
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080
```

也可以 `./deploy.sh` 只构建 `dist/`（不发布），检查产物里是否包含图片与 `CNAME`。`dist/` 已在 `.gitignore` 中，不要提交。

## 部署到 GitHub Pages

1. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**。
2. 推送到 `main`：

   ```sh
   git add .
   git commit -m "更新帮助中心"
   git push
   ```

3. `.github/workflows/pages.yml` 会执行 `./deploy.sh` 生成 `dist/`，再用 `actions/deploy-pages` 发布，约一分钟后生效。

`deploy.sh` 会自动把产物里 `?v=` 换成构建时间（绕开浏览器缓存），生成 `404.html`，并把 `CNAME` 复制进产物。仓库需为 public。

## 绑定自定义域名：wiki.kingemby.com

DNS 托管在 Cloudflare。**当前状态（2026-12-01）**：`https://wiki.kingemby.com/` 为正式地址，`dig +short wiki.kingemby.com CNAME` 返回 `jinlong19890616-a11y.github.io.`，HTTPS 证书由 GitHub 自动签发，Enforce HTTPS 已开启；`github.io` 地址仍可访问。旧地址 `https://aa.aurx.top/` 已于 2026-12-01 停用。

配置记录（供迁移或重建时参考）：

1. Cloudflare → `kingemby.com` → DNS：`CNAME` / 名称 `wiki` / 目标 `jinlong19890616-a11y.github.io` / 代理状态**仅 DNS（灰云）**。不要开橙云代理，否则 GitHub 无法完成域名校验与证书签发。
2. 等记录生效，确认 `dig +short wiki.kingemby.com CNAME` 返回 `jinlong19890616-a11y.github.io.`。
3. 仓库根目录 `CNAME` 文件内容只有一行 `wiki.kingemby.com`；`deploy.sh` 会把它复制进 `dist/`，保证每次 Actions 部署都不会丢掉域名配置。
4. **还要显式登记一次 custom domain**：Settings → Pages → Custom domain 填 `wiki.kingemby.com`，或用 API `gh api -X PUT repos/<owner>/<repo>/pages -f cname=wiki.kingemby.com`。只放 `CNAME` 文件不够，GitHub 不会自动把域名和仓库关联起来。
5. GitHub 只认当前登记的 custom domain，换域名后旧域名会立即失效。登记后**重跑一次工作流**（Actions → Run workflow）刷新 Pages 后端与 CDN 缓存，等证书签发完成后再确认 Enforce HTTPS 已开启。

> 排查提示：只改 DNS、没登记 custom domain 时，访问新域名会看到 GitHub 的 `Site not found / There isn't a GitHub Pages site here` 404 页面，HTTPS 还会报证书名称不匹配。证书签发后如果仍是 404，多半是 CDN 缓存了旧页面，重跑一次部署或加随机查询参数即可绕过。

根域名（不带子域）要用 `A` 记录指向 GitHub Pages 的四个 IP，不能用 CNAME。

## 目录里现在放的是什么

`assets/content.js` 共 16 个页面，分四组：

| 分组 | 页面 |
| --- | --- |
| 开始使用 | 认识臻影、**付费方案**、注册账号、登录与找回密码、第一次播放 |
| 客户端 | 客户端怎么选、添加服务器、播放与画质 |
| 使用技巧 | 求片功能、字幕、网络与卡顿、多设备与播放记录 |
| 账号与支持 | 账号安全、使用规范、常见问题、联系与反馈 |

## 内容维护提醒

**文案依据（2026-12-01）**：站点运行在自托管的 **YiYi Media / YiYi Control Center** 上，已按服务器实际能力改写，不再沿用参考站的通用说法。核实到的真实机制包括：注册码 / 邀请管理、续期码、账号过期配置（到期提醒 / 宽限期 / 自动续期）、Emby 绑定、Telegram Login Widget 与 OTP、MFA 与登录审批、客户端黑白名单（访问管控）、谷歌网盘存储 + 独立服务器 10G 带宽直连（不提供 302、无节点分流）、**服务端不提供转码（仅直连播放）**、求片订阅审核联动寻源、字幕中心、Apple TV 配对码、播放流量配额、安全审计与限流。

- **付费方案（站点所有者确认，2026-12-01；见 `plans` 页）**：
  - **68 元观看保号**：一次开通 68 元，账号有效期 30 天。后台「播放续期」已开启，参数为「触发时长 5 分钟 / 延长天数 30 天」——单次播放有效时长满 5 分钟，把有效期**补足到 30 天**（非叠加）；仅对**有到期时间且尚未过期**的账号生效，**永久账号与已过期账号不参与播放续期**。依据：站点所有者提供的后台设置截图。
  - **6 元月付**：含 Pro 直连线路，按月用续期码 / 兑换码续费。
  - **白名单套餐**：观看权益与 68 元保号套餐**相同**，唯一区别是**不用保号**；账号为永久账号、**与服同寿**（服务器运行期间一直有效），不设到期时间、不参与播放续期。价格见群公告。名字里的「白名单」指账号长期名单，**不是**后台访问管控里的客户端白名单，不要写成「放行客户端」。
  - 白名单套餐价格、开通付款方式、方案切换规则以群公告和控制中心为准。方案调整时只改 `plans` 页、首页入口卡、FAQ 付费问答与「账号安全 → 到期与续费」。
- 「邮箱注册已关闭」这类参考站说法已删除，改为「注册方式由控制中心当前开放的注册设置决定」。
- 播放地址、服务器地址不写死在文档里，统一写「以控制中心显示为准」。
- 邮箱未配置，联系页的账号申诉走 Telegram 群内私信管理；如以后有邮箱，在 `content.js` 的「联系与反馈」页补一行即可。
- 客户端名单（SenPlayer / Infuse / VidHub / Fileball / Yamby / Emby 官方）与服务端访问管控配置保持一致；后台「访问管控」当前为黑名单模式，不要写成「默认白名单」。
- **服务器不提供转码**：全站文案已改为「仅直连、客户端本地解码」。**不要写回**「降码率 / 切换清晰度档位 / 让服务端转码」这类建议；卡顿排查统一写「改选低码率版本片源、换设备或改善网络」。涉及 `clients`、`add-server`、`playback`、`network`、`faq`、`plans` 六页。
- 求片流程按站点实际入口改写：Bot 里发 `/start` 呼出菜单 → 打开网页版的求片功能，或直接在控制中心使用求片功能。**不要改回参考站「私聊机器人发片名、选条目订阅」的旧写法**。
- **播放链路（站点所有者确认，2026-12-01）**：片源存放在**谷歌网盘**，播放由**独立服务器（10G 带宽）直连分发**；站点**不提供 302 跳转，也没有多节点分流**。**不要写回**「站点直连 302 / 个人转存播放 / 节点分流」或「晚高峰受出口节点拥塞」这类说法。服务器测评：<https://nodequality.com/r/XhoiykPJ93xNDwHrVJlHxKXU9r4jbsQc>（AMD EPYC 7281 16 核 32 线程 / 128 GB 内存 / 双 10-Gigabit 网卡 / 2×3.84 TB SSD）。
- **面向访客的页面不写内部系统名**：首页原先那行「自托管 YiYi Media / YiYi Control Center / 兼容 Emby 协议」的介绍已删除，不要加回去；内部名称只记录在本 README 的维护说明里。客户端章节里「兼容 Emby 协议」属于选播放器必需的操作提示，保留。
- **面向访客只讲结论，不展开实现细节**：首页与「播放与画质」页都只写「片源存放在谷歌网盘，由独立服务器（10G 带宽）直连分发给客户端」这一句，不要写 302、节点分流、网卡型号，也不要写成「不提供 302 / 没有多节点分流」这类否定式的解释；技术依据只保留在本 README 的维护说明里，用于防止写回旧错误。

## 来源与许可

模板代码与样式源自 [weitie79-wq/montahd-wiki](https://github.com/weitie79-wq/montahd-wiki)，以 MIT 协议发布，`LICENSE` 保留了原版权声明（MIT 要求）。**当前样式与页面渲染逻辑已整体重写为墨黑 / 香槟金 + 左侧常驻目录设计**，与参考站明显区分，仅保留数据驱动、hash 路由、搜索等实现思路。

文档内容早期参照 [wiki.montahd.com](https://wiki.montahd.com) 的信息架构，现已按服务器上的 **YiYi Media** 真实功能与站点所有者提供的付费方案重写：品牌、标识、控制中心、群组、机器人、联系方式与业务条款均为臻影自己的信息；原站的使用规范与账号规则类内容已重写为通用表述，**未照搬原站名称、标识、站点规则与专属业务条款**。品牌 logo 图由站点所有者提供。
