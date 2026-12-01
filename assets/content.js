/* 臻影 · 帮助中心 —— 内容源
 * 改文案只需要改这个文件：site 是站点信息与外链，nav 是全站目录与首页分组索引，pages 是正文。
 * 正文用 HTML 片段；加 id 的 h2/h3 会自动出现在内页顶部的「本页章节」条。
 * 注意：body 用反引号模板字符串包裹，正文里不要出现裸反引号或 ${ 。
 */
window.WIKI = {
  site: {
    name: "臻影",
    title: "帮助中心",
    version: "2026.12",
    home: "intro",
    primaryLink: { label: "控制中心 ↗", url: "https://manage.kingemby.com" },
    links: [
      { label: "Telegram 交流群", url: "https://t.me/kingemby" },
      { label: "求片 Bot", url: "https://t.me/Es0007_bot" },
      { label: "控制中心", url: "https://manage.kingemby.com" },
    ],
  },

  nav: [
    {
      group: "开始使用",
      items: [
        { id: "intro", title: "认识臻影" },
        { id: "plans", title: "付费方案" },
        { id: "register", title: "注册账号" },
        { id: "login", title: "登录与找回密码" },
        { id: "first-play", title: "第一次播放" },
      ],
    },
    {
      group: "客户端",
      items: [
        { id: "clients", title: "客户端怎么选" },
        { id: "add-server", title: "添加服务器" },
        { id: "playback", title: "播放与画质" },
      ],
    },
    {
      group: "使用技巧",
      items: [
        { id: "request", title: "求片功能" },
        { id: "subtitle", title: "字幕" },
        { id: "network", title: "网络与卡顿" },
        { id: "devices", title: "多设备与播放记录" },
      ],
    },
    {
      group: "账号与支持",
      items: [
        { id: "account", title: "账号安全" },
        { id: "rules", title: "使用规范" },
        { id: "faq", title: "常见问题" },
        { id: "contact", title: "联系与反馈" },
      ],
    },
  ],

  pages: {
    intro: {
      title: "认识臻影",
      desc: "一个私有部署的家庭影音库：账号在网页端管理，看片用你习惯的播放器。",
      body: `
<div class="hero">
  <img class="hero-logo" src="assets/logo.jpg" alt="臻影 ULTRA HD MOVIE SERVER" width="150" height="150">
  <h1>你的私人影院，<br>从 <em>臻影</em> 开始。</h1>
  <p>臻影是由站点维护的私有影视媒体服务。片库、海报与简介由服务端统一整理，你只需要一个账号和一台设备，就能在手机、平板、电视或电脑上接着看。</p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="#/plans">查看付费方案</a>
    <a class="btn" href="#/register">注册账号</a>
    <a class="btn" href="#/first-play">第一次播放</a>
  </div>
  <div class="hero-meta">
    <span><b>控制中心</b> manage.kingemby.com</span>
    <span><b>交流群</b> t.me/kingemby</span>
    <span><b>三种付费方案</b></span>
  </div>
</div>

<h2 id="what">四个常用入口</h2>
<table>
  <thead><tr><th>入口</th><th>做什么</th></tr></thead>
  <tbody>
    <tr><td><strong>控制中心</strong><br><span style="color:var(--muted)">manage.kingemby.com</span></td><td>注册登录、查看账号状态与到期时间、绑定 Telegram 与 Emby、获取播放地址、求片、续期码兑换。账号相关操作都在这里。</td></tr>
    <tr><td><strong>播放器客户端</strong></td><td>真正用来看片的地方。兼容 Emby 协议，手机、平板、电视、电脑上都有成熟客户端可选。</td></tr>
    <tr><td><strong>Telegram Bot</strong><br><span style="color:var(--muted)">@Es0007_bot</span></td><td>发 <code>/start</code> 呼出个人面板，可进网页版求片；登录时也能用来接收验证码或一键登录。</td></tr>
    <tr><td><strong>帮助中心</strong><br><span style="color:var(--muted)">就是本页</span></td><td>付费方案、注册、配置客户端、排错。遇到问题先在这里搜关键词。</td></tr>
  </tbody>
</table>

<h2 id="features">系统能做什么</h2>
<ul>
  <li><strong>整理好的片库</strong>：媒体管理、刮削与整理由服务端统一完成，海报、简介、剧集与演职员信息齐全。</li>
  <li><strong>谷歌网盘存储 + 独立服务器直连</strong>：片源存放在谷歌网盘，由独立服务器（10G 带宽）直连分发给客户端；站点<strong>不提供 302 跳转，也没有多节点分流</strong>。Pro 直连线路见「<a href="#/plans">付费方案</a>」。</li>
  <li><strong>只提供直连，不转码</strong>：服务端把片源原样传给客户端，画质取决于片源本身；播放设备需要能本地解码，详见「<a href="#/playback">播放与画质</a>」。</li>
  <li><strong>跨设备续播</strong>：观看历史、收藏与播放进度记录在服务端，换设备接着看。</li>
  <li><strong>求片与字幕</strong>：求片订阅会进入后台审核并联动寻源入库；字幕中心支持在线字幕源与翻译。</li>
  <li><strong>账号与安全</strong>：注册码、邀请与续期码、到期提醒与宽限期、Telegram 绑定、二次验证与登录审批。</li>
</ul>

<h2 id="before">开始之前</h2>
<div class="callout callout-note">
  <p>臻影是<strong>付费、仅限授权用户</strong>的服务，需先选「<a href="#/plans">付费方案</a>」并取得注册码才能创建账号；注册码与邀请码在 Telegram 交流群内发放。没有账号时，客户端连上也看不到任何内容。</p>
</div>
<ul>
  <li>一个 <strong>Telegram 账号</strong>（用于绑定、验证与 Bot 面板）。</li>
  <li>一个<strong>注册码</strong>（群内获取，有有效期与使用次数限制）。</li>
  <li>一台能解码片源的设备（服务端不转码，4K 原盘需要设备与客户端支持 HEVC / HDR 等格式），以及建议 20 Mbps 以上的网络。</li>
</ul>

<h2 id="next">接下来</h2>
<div class="cards">
  <a class="card" href="#/plans">
    <div class="card-title">先看付费方案</div>
    <div class="card-desc">68 元保号（每月单次看满 5 分钟自动续 30 天）、6 元月付含 Pro 直连、白名单套餐免保号与服同寿。</div>
  </a>
  <a class="card" href="#/register">
    <div class="card-title">还没有账号</div>
    <div class="card-desc">准备好 Telegram 与注册码，按页面提示完成注册。</div>
  </a>
  <a class="card" href="#/login">
    <div class="card-title">已有账号</div>
    <div class="card-desc">登录控制中心，或找回忘记的密码。</div>
  </a>
  <a class="card" href="#/add-server">
    <div class="card-title">客户端连不上</div>
    <div class="card-desc">服务器地址、端口、账号密码应该怎么填。</div>
  </a>
  <a class="card" href="#/request">
    <div class="card-title">片库没有想看的</div>
    <div class="card-desc">在 Bot 网页版或控制中心的「求片功能」提交片名，入库后出现在片库。</div>
  </a>
</div>
`,
    },

    register: {
      title: "注册账号",
      desc: "通过注册码创建账号，并绑定 Telegram 用于验证与找回。",
      body: `
<h2 id="prepare">准备两样东西</h2>
<table>
  <thead><tr><th>材料</th><th>怎么获取</th></tr></thead>
  <tbody>
    <tr><td><strong>Telegram 数字 ID</strong></td><td>在 Telegram 里找 <code>@userinfobot</code>，发送任意消息，它会回复一串<strong>纯数字</strong>（例如 <code>123456789</code>）。注意不是 <code>@你的用户名</code>。</td></tr>
    <tr><td><strong>注册码</strong></td><td>按「<a href="#/plans">付费方案</a>」开通后，在交流群 <a href="https://t.me/kingemby" target="_blank" rel="noopener">t.me/kingemby</a> 获取或按公告自助领取。注册码由后台「注册码管理」发放，有有效期和使用次数限制。</td></tr>
  </tbody>
</table>

<h2 id="steps">注册步骤</h2>
<ol class="steps">
  <li><b>打开控制中心</b><span>浏览器访问 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">manage.kingemby.com</a>，点登录框下方的「立即注册」。</span></li>
  <li><b>填写账号信息</b><span>依次填写 Telegram 数字 ID、账号名、登录密码、确认密码、注册码。账号名一旦注册不可更改，建议用英文或数字。</span></li>
  <li><b>提交并登录</b><span>注册成功后回到登录页，用刚设置的账号名和密码登录，即可看到服务器地址与账号信息。</span></li>
</ol>

<div class="callout callout-note">
  <p>注册方式由控制中心<strong>当前开放的注册设置</strong>决定，页面上会出现哪些字段就填哪些；注册码是必需的。Telegram 绑定用于验证码、一键登录与后续找回，建议注册后立刻完成。</p>
</div>

<h2 id="errors">常见报错</h2>
<table>
  <thead><tr><th>提示</th><th>原因与处理</th></tr></thead>
  <tbody>
    <tr><td>注册码无效 / 已使用</td><td>注册码过期、被他人使用或输错字符。回群里重新获取，注意区分大小写与易混字符（0/O、1/l）。</td></tr>
    <tr><td>注册码已过期</td><td>注册码有有效期，向群管理重新申请。</td></tr>
    <tr><td>Telegram ID 格式不正确</td><td>只填数字，不要带 @、链接或空格。</td></tr>
    <tr><td>账号名已存在</td><td>换一个账号名。支持字母、数字与下划线，长度以页面提示为准。</td></tr>
    <tr><td>两次密码不一致</td><td>确认密码需与登录密码完全一致，注意输入法全角/半角。</td></tr>
    <tr><td>提示账号已禁用 / 已过期</td><td>系统支持用注册码恢复已禁用或已过期的账号，按登录页提示操作；不行就到群里找管理。</td></tr>
  </tbody>
</table>

<h2 id="after">注册之后</h2>
<p>登录控制中心即可看到账号状态、到期时间与服务器地址。接着按「<a href="#/first-play">第一次播放</a>」配置客户端。建议顺手把账号密码记在密码管理器里，并绑定好 Telegram，方便后续找回。</p>
`,
    },

    login: {
      title: "登录与找回密码",
      desc: "支持账号密码、Telegram 一键登录与验证码，另有二次验证与登录审批。",
      body: `
<h2 id="ways">两种登录方式</h2>
<h3>账号密码登录</h3>
<p>在 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">manage.kingemby.com</a> 输入注册时设置的账号名与密码。账号名不是邮箱，也不是 Telegram 昵称。</p>

<h3>Telegram 登录</h3>
<p>登录框上方的「Telegram」标签页会调起 <strong>Telegram Login Widget</strong> 一键登录；也可以用 Bot 下发的 <strong>OTP 验证码</strong>完成验证。两种方式都依赖已绑定的 Telegram 账号，且账号本身必须有效。</p>

<div class="callout callout-tip">
  <p>播放器客户端里登录的是<strong>同一套账号密码</strong>，不是 Telegram 授权。客户端通常只支持用户名 + 密码。</p>
</div>

<h2 id="forgot">忘记密码</h2>
<ol>
  <li>在登录页点「忘记密码？」。</li>
  <li>按页面提示验证身份（通常是 Telegram 或注册邮箱）。</li>
  <li>设置新密码后，用新密码重新登录控制中心与所有客户端。</li>
</ol>
<p>如果收不到验证消息、或页面提示账号不存在，请带上<strong>账号名</strong>和<strong>Telegram 数字 ID</strong>到群里找管理处理。为保护账号，管理可能会要求你证明对该 Telegram 账号的所有权。</p>

<h2 id="cant-login">登录不上时的排查顺序</h2>
<ol>
  <li><strong>确认账号名</strong>：大小写敏感，注意首尾空格。</li>
  <li><strong>确认密码</strong>：检查输入法是否处于全角模式，或 Caps Lock 是否打开。</li>
  <li><strong>确认账号状态</strong>：到期、被停用或额度用尽时，登录会失败或登录后无内容，以群公告为准。</li>
  <li><strong>换网络试一次</strong>：部分公司网络会拦截授权回调。</li>
  <li>仍然不行，按「<a href="#/contact">联系与反馈</a>」提供信息。</li>
</ol>

<h2 id="security-tip">登录后的第一件事</h2>
<p>控制中心里能看到账号状态、到期时间与当前可用的播放地址。建议先确认到期时间，再把地址保存下来，避免每次添加客户端都要重新查。</p>

<h2 id="mfa">二次验证与登录审批</h2>
<p>站点支持为账号开启 <strong>MFA / 二次验证</strong>，后台也会对新设备或异常登录做<strong>登录审批</strong>与安全事件记录。开启后请务必保存好一次性恢复码；手机丢失时凭恢复码或找管理重置，否则可能无法登录。</p>
`,
    },
  },
};

/* ── 第二批：播放流程与客户端 ───────────────────────── */

Object.assign(window.WIKI.pages, {
  "first-play": {
    title: "第一次播放",
    desc: "四步：装客户端 → 填服务器地址 → 登录 → 选片。",
    body: `
<h2 id="flow">完整流程</h2>
<ol class="steps">
  <li><b>装一个客户端</b><span>手机、平板、电视或电脑，从「<a href="#/clients">客户端怎么选</a>」里挑一个。苹果设备推荐 SenPlayer 或 Infuse。</span></li>
  <li><b>拿到服务器地址</b><span>登录 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">manage.kingemby.com</a>，在账号信息里查看站点提供的播放地址（形如 <code>https://…</code>）。以页面显示为准，不要照抄网上流传的旧地址。</span></li>
  <li><b>在客户端里添加服务器</b><span>选择 Emby 类型，粘贴地址，填入与网页端相同的账号名和密码。控制中心若提供「一键导入」按钮，直接点它会更省事。</span></li>
  <li><b>选片播放</b><span>进入片库，挑一部片子点播放。第一次播放会加载一会儿元数据和字幕，属于正常现象。</span></li>
</ol>

<h2 id="address">服务器地址长什么样</h2>
<p>通常是一个以 <code>https://</code> 开头的域名。客户端里如果分开填「主机」和「端口」，主机填域名（不带 https://），端口留空或填 <code>443</code>，并打开「使用 SSL / HTTPS」。</p>
<div class="callout callout-warn">
  <p>地址属于账号配置的一部分，请勿公开发布到论坛或群相册。地址变更时以控制中心与群公告为准。</p>
</div>

<h2 id="oneclick">一键导入（可选）</h2>
<p>部分客户端支持通过链接直接写入服务器配置。控制中心如提供「一键导入 SenPlayer / Infuse」按钮，点一下会唤起对应 App 并自动填写地址、账号和密码，省去手输。若没有反应：</p>
<ul>
  <li>确认手机上已安装对应客户端；</li>
  <li>确认是在手机浏览器里点击，而不是在微信等内置浏览器；</li>
  <li>仍无反应就改用手动添加。</li>
</ul>

<h2 id="check">播放成功的样子</h2>
<p>能看到海报墙、点开有简介与剧集列表、进度条能拖动，就说明一切正常。此时可以顺手做两件事：在设置里打开「自动播放下一集」，以及把常用设备加入收藏，下次直接接着看。</p>
`,
  },

  clients: {
    title: "客户端怎么选",
    desc: "兼容 Emby 协议；本站不转码，请选能本地解码片源的客户端。",
    body: `
<h2 id="table">按平台推荐</h2>
<table>
  <thead><tr><th>平台</th><th>推荐</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>iPhone / iPad</td><td><strong>SenPlayer</strong><br>Infuse · VidHub · Fileball</td><td>SenPlayer 对 Emby 支持完整、字幕与音轨切换方便；Infuse 画质与格式兼容性最好，但订阅价格较高。</td></tr>
    <tr><td>Apple TV</td><td><strong>SenPlayer</strong><br>Infuse</td><td>电视端优先选支持遥控器操作与杜比视界的客户端，播放原盘更稳。</td></tr>
    <tr><td>Android 手机 / 平板</td><td><strong>Yamby</strong><br>Emby 官方客户端</td><td>Yamby 针对 Emby 做了优化，直接播放与字幕、音轨切换都比较顺手。</td></tr>
    <tr><td>Android TV / 电视盒子</td><td><strong>Emby for Android TV</strong><br>Yamby TV 版</td><td>注意电视端对 HEVC、AV1 的硬解能力，老盒子看 4K 可能会卡。</td></tr>
    <tr><td>Windows / macOS</td><td>浏览器网页播放<br>Emby Theater · Infuse (macOS)</td><td>电脑上直接用浏览器最省事；追求原盘画质与 HDR 时用桌面客户端。</td></tr>
  </tbody>
</table>

<h2 id="emby">为什么是 Emby 客户端</h2>
<p>臻影的播放接口与 Emby 兼容，所以任何支持「添加 Emby 服务器」的 App 都能接入，不必等官方出 App。选客户端时看三点：</p>
<ul>
  <li><strong>能不能本地解码</strong>：本站不提供转码，客户端与设备必须能解 HEVC / AV1 / HDR 等格式，否则 4K 原盘会直接播不了；</li>
  <li><strong>字幕是否好用</strong>：内封字幕识别、外挂字幕加载、在线搜索；</li>
  <li><strong>是否通过访问管控</strong>：后台「访问管控」按客户端标识做黑/白名单与请求频次限制，极小众或改包的客户端可能被拒绝，报错通常是「客户端不受支持」。需要放行时在 <a href="https://t.me/kingemby" target="_blank" rel="noopener">交流群</a> 说明客户端名称与版本，咨询群管理。</li>
</ul>

<h2 id="avoid">不太建议的选择</h2>
<ul>
  <li><strong>手机自带播放器 / 文件管理器</strong>：无法识别 Emby 协议，只能当下载器用，而本服务不支持下载。</li>
  <li><strong>来路不明的聚合 App</strong>：可能要求你填入账号密码并上传到第三方服务器，存在账号泄露风险。</li>
</ul>

<div class="callout callout-tip">
  <p>不确定选哪个？先在手机上装 SenPlayer 试一晚，能正常直连播放再考虑给电视配客户端。多数人的第二台设备最终都选的同一款。</p>
</div>
`,
  },

  "add-server": {
    title: "添加服务器",
    desc: "地址、端口、账号密码分别填什么，以及连不上时怎么查。",
    body: `
<h2 id="fields">各字段怎么填</h2>
<table>
  <thead><tr><th>字段</th><th>填什么</th></tr></thead>
  <tbody>
    <tr><td>服务器类型</td><td><strong>Emby</strong>（不要选 Jellyfin 或 Plex）</td></tr>
    <tr><td>名称</td><td>随意，例如「臻影 · 客厅」</td></tr>
    <tr><td>地址 / 主机</td><td>控制中心显示的服务器域名。有的客户端要求不带 <code>https://</code>，只填域名。</td></tr>
    <tr><td>端口</td><td>一般留空；需要填时用 <code>443</code></td></tr>
    <tr><td>HTTPS / SSL</td><td>打开</td></tr>
    <tr><td>用户名 / 密码</td><td>与控制中心登录一致；密码区分大小写</td></tr>
  </tbody>
</table>

<h2 id="manual">手动添加的完整步骤</h2>
<ol>
  <li>打开客户端的「添加服务器」或「+」。</li>
  <li>类型选 Emby，名称随便写。</li>
  <li>粘贴服务器地址。若客户端把协议、主机、端口拆成三栏，按上表填写。</li>
  <li>输入账号密码，点连接。首次连接会拉取片库，片库大时可能需要几十秒。</li>
  <li>连上后在客户端设置里打开「直接播放 / Direct Play」并选「原画」。本站不提供转码，客户端必须能本地解码片源，否则会提示「无兼容的流」或播放失败。</li>
</ol>

<h2 id="trouble">连不上时</h2>
<h3>提示无法连接服务器 / 超时</h3>
<ul>
  <li>地址是否带多余的空格、结尾斜杠；</li>
  <li>是否误填了控制中心地址而不是播放服务器地址；</li>
  <li>换 Wi-Fi 与移动网络各试一次，排除本地网络拦截；</li>
  <li>关闭 VPN、代理或「网络加速」再试。</li>
</ul>

<h3>提示证书错误 / 不安全连接</h3>
<p>说明客户端没有走 HTTPS。检查是否开启了 SSL 选项，或地址前是否漏了 <code>https://</code>。不要选择「忽略证书错误」长期使用。</p>

<h3>能连上但提示账号无效</h3>
<p>账号密码错误，或账号已到期。先在网页端确认能登录；网页端也登不上，按「<a href="#/login">登录与找回密码</a>」处理。</p>

<div class="callout callout-note">
  <p>一个账号可以登录多台设备，但同时播放数量以账号权限为准。超出限制时，客户端通常表现为「播放失败」或直接被服务端断开。</p>
</div>
`,
  },

  playback: {
    title: "播放与画质",
    desc: "本站不提供转码：只走直连，画质与能否播放取决于片源和客户端解码能力。",
    body: `
<h2 id="direct">只提供直连，不提供转码</h2>
<p>服务端把片源文件原样传给客户端（Direct Play 直连），<strong>不做任何实时转码</strong>：不会按带宽自动降码率，也不会把 HEVC、AV1、TrueHD 等格式转成设备能播的版本。画质等于片源本身，能不能播全看客户端和设备的解码能力。</p>
<table>
  <thead><tr><th>会遇到什么</th><th>该怎么处理</th></tr></thead>
  <tbody>
    <tr><td>客户端里的「清晰度 / 码率 / 自动转码」选项</td><td>这类设置依赖服务端转码，本站不会生效，选了反而可能提示「无兼容的流」或播放失败。请保持<strong>原画 / 直接播放 Direct Play</strong>。</td></tr>
    <tr><td>设备不支持片源编码（HEVC / AV1 / 杜比视界等）</td><td>换支持硬解的客户端或设备，或改选片库里编码更通用的版本；服务端不会替你转换。</td></tr>
    <tr><td>带宽不够、画面缓冲</td><td>没有自动降档，只能改选低码率版本的片源（如 1080p 代替 4K 原盘），或改善网络与线路。</td></tr>
    <tr><td>选了 TrueHD / DTS-HD 音轨却没声音</td><td>改选 AAC / 立体声音轨；服务端不会把音轨转成兼容格式。</td></tr>
  </tbody>
</table>

<div class="callout callout-warn">
  <p>报「转码失败 / 没有兼容的流」时，不要反复重试，也别去调画质档位：先确认客户端已开启直接播放，再换片源版本或设备。排查顺序见「<a href="#/network">网络与卡顿</a>」。</p>
</div>

<h2 id="bitrate">码率与带宽</h2>
<table>
  <thead><tr><th>片源</th><th>大致码率</th><th>建议带宽</th></tr></thead>
  <tbody>
    <tr><td>1080p 普通剧集</td><td>4 – 10 Mbps</td><td>20 Mbps 以上</td></tr>
    <tr><td>1080p 高码 / 蓝光</td><td>15 – 25 Mbps</td><td>50 Mbps 以上</td></tr>
    <tr><td>4K HDR</td><td>40 – 80 Mbps</td><td>100 Mbps 以上，建议有线</td></tr>
    <tr><td>4K 原盘 Remux</td><td>80 Mbps 以上</td><td>千兆局域网 / 500 Mbps 宽带</td></tr>
  </tbody>
</table>
<p>上表是<strong>片源本身的码率</strong>，不是可以切换的清晰度档位。因为不转码，弱网下只能改选片库里更低码率的版本，不能靠客户端设置让服务端降档。移动网络优先选 8 – 15 Mbps 以内的片源版本。</p>

<h2 id="hdr">HDR 与杜比视界</h2>
<ul>
  <li>电视支持 HDR 且客户端支持直通时，画面会明显更通透；</li>
  <li>手机或显示器不支持 HDR 时，色调映射（tone mapping）必须由客户端完成，否则画面会发灰，服务端不会代做；</li>
  <li>杜比视界片源需要整条链路支持，任何一环不支持都会回落到 HDR10 或 SDR。</li>
</ul>

<h2 id="audio">音轨选择</h2>
<p>客户端里可以切换音轨。设备只有立体声时选 AAC / 立体声轨，避免选了 TrueHD / DTS-HD 却听不到声音；有回音壁或功放时再选原声音轨并开启直通。服务端不转码，不会自动把无损音轨转成 AAC。</p>

<h2 id="routes">存储与播放线路</h2>
<p>片源存放在<strong>谷歌网盘</strong>，播放由站点的<strong>独立服务器（10G 带宽）</strong>直连分发给客户端；站点<strong>不提供 302 跳转，也没有多节点分流</strong>。控制中心会按账号权限下发可用线路：</p>
<table>
  <thead><tr><th>线路</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><strong>常规线路</strong></td><td>由独立服务器直连分发，绝大多数片源与客户端走这条，兼容性最好。</td></tr>
    <tr><td><strong>Pro 直连线路</strong></td><td>面向月付方案的直连通道，链路更短、适合高码率与 4K 原盘。是否可用取决于账号方案，详见「<a href="#/plans">付费方案</a>」。</td></tr>
  </tbody>
</table>
<p>账号设有播放流量配额，控制中心可查看用量。切换线路只改善链路，不会带来转码或降码率；如果仍卡，先按「<a href="#/network">网络与卡顿</a>」排查本地网络。</p>

<div class="callout callout-tip">
  <p>卡顿别去调客户端的画质档位——本站不转码，那个设置不会生效。改选一部低码率片源试 30 秒，流畅了就是带宽问题。</p>
</div>
`,
  },
});

/* ── 第三批：技巧、账号、FAQ ───────────────────────── */

Object.assign(window.WIKI.pages, {
  subtitle: {
    title: "字幕",
    desc: "内封、外挂、在线搜索，以及乱码和不同步的处理。",
    body: `
<h2 id="center">字幕中心</h2>
<p>后台「字幕中心」统一处理字幕：可接在线字幕源，也支持翻译生成双语字幕。客户端里看到的字幕轨道可能来自内封、外挂或字幕中心下发，切换方式都一样。</p>

<h2 id="types">三种字幕来源</h2>
<table>
  <thead><tr><th>类型</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><strong>内封字幕</strong></td><td>封装在视频文件里，播放时在字幕菜单直接选轨道，最稳定。</td></tr>
    <tr><td><strong>外挂字幕</strong></td><td>与视频同目录的 <code>.srt</code> / <code>.ass</code> 文件，服务端会自动匹配并列出。</td></tr>
    <tr><td><strong>在线字幕</strong></td><td>客户端内置的字幕搜索（如 OpenSubtitles）。适合冷门片，质量参差。</td></tr>
  </tbody>
</table>

<h2 id="switch">切换与样式</h2>
<ul>
  <li>播放界面点字幕图标，选择「中文（简体）」轨道；</li>
  <li>没有中文字幕时，先看有没有「简体 / 繁体 / CHS / CHT」标记的轨道，再考虑外挂；</li>
  <li>字号、颜色、描边一般在客户端播放设置里调，服务端不控制样式。</li>
</ul>

<h2 id="garbled">字幕乱码</h2>
<p>乱码几乎都是编码问题：老字幕文件常用 GBK，客户端按 UTF-8 解码就会变成「锟斤拷」。处理方式：</p>
<ul>
  <li>在客户端的字幕设置里把编码改成 <code>GBK</code> 或 <code>Auto</code>；</li>
  <li>下载字幕文件后用文本编辑器另存为 UTF-8；</li>
  <li>换一条字幕轨道，内封字幕一般不会乱码。</li>
</ul>

<h2 id="sync">字幕不同步</h2>
<p>先确认字幕版本与片源版本匹配（蓝光版和 WEB 版时间轴不同）。客户端的字幕菜单里通常有「字幕延迟 / 偏移」，以 0.5 秒为步长调整，正数延后、负数提前。整段偏移一致就调偏移；如果越到后面差得越多，说明帧率不匹配，换字幕更快。</p>

<div class="callout callout-note">
  <p>ASS 特效字幕（字幕组做的带样式、定位字幕）需要客户端支持 libass。部分电视端会退化成纯文本显示，属于客户端能力差异，不是片源问题。</p>
</div>
`,
  },

  network: {
    title: "网络与卡顿",
    desc: "按这个顺序排查；本站不转码，别指望客户端的清晰度档位。",
    body: `
<h2 id="checklist">排查清单</h2>
<p>本站<strong>不提供转码</strong>，客户端里的「清晰度 / 码率」档位不会生效，排查时不要靠它降档；要对比就换一部低码率片源。</p>
<ol class="steps">
  <li><b>换一部低码率片源试 30 秒</b><span>用 1080p 版本代替 4K 原盘试同一段。立刻流畅 → 带宽或线路问题；仍然卡 → 继续往下看。</span></li>
  <li><b>换一台设备 / 换一个网络</b><span>同一 Wi-Fi 下换手机，或手机切 5G。用来区分是设备解码问题还是网络问题。</span></li>
  <li><b>关掉代理与加速器</b><span>VPN、Clash、公司代理都会让长连接不稳定，表现为播几分钟断一次。</span></li>
  <li><b>看是不是特定片源</b><span>只有 4K 原盘卡，其他正常 → 带宽或设备解码能力不足，属正常现象。</span></li>
  <li><b>反馈</b><span>把片名、时间、客户端版本一起发到群里，方便对照服务端日志。</span></li>
</ol>

<h2 id="peak">为什么晚上更卡</h2>
<p>晚高峰（20:00 – 24:00）国际出口与本地宽带都会拥塞，同一部高码率片源白天流畅、晚上缓冲。这不是账号问题，也不是「被限速」。本站<strong>不转码、不会自动降档</strong>，这个时段建议改选 1080p 等低码率版本，或错峰观看。</p>

<h2 id="wifi">Wi-Fi 还是网线</h2>
<ul>
  <li>4K 原盘：优先网线，或 Wi-Fi 6 且 5 GHz 频段、信号满格；</li>
  <li>2.4 GHz 实测通常只有 30 – 80 Mbps，看 1080p 够用，看 4K 会缓冲；</li>
  <li>电视与路由器隔墙时，先测速再判断，别直接怪服务端。</li>
</ul>

<h2 id="proxy">关于代理</h2>
<p>如果直连速度不理想，可以尝试更换网络环境，但不建议在播放链路上叠加多层代理：每一层都可能带来额外的延迟与断流。使用代理时，确保客户端走的是全局或规则命中的同一条线路。</p>

<h2 id="appletv">Apple TV 的播放地址模块</h2>
<p>如果 Apple TV 通过 Surge / Egern / Loon / Shadowrocket / Stash 这类工具联网，可以在控制中心的「导入到 Apple TV」里选择<strong>播放地址</strong>和对应客户端，生成一个模块地址（<code>.sgmodule</code> 等），再粘贴到该 App 的「模块 / 安装模块」中安装。更换播放地址或客户端时重新生成即可，旧的可以在同一页解除绑定。</p>
<div class="callout callout-note">
  <p>模块只是把播放地址的代理规则写入工具，播放仍然需要单独的播放器客户端。两者不要混淆。</p>
</div>
`,
  },

  devices: {
    title: "多设备与播放记录",
    desc: "一个账号多端登录，进度自动同步；同时播放数取决于账号权限。",
    body: `
<h2 id="multi">多设备登录</h2>
<p>同一个账号可以在手机、平板、电视、电脑上分别登录，片库、收藏与观看记录共用。控制中心会记录 <strong>Emby 绑定</strong>与已配对的 <strong>Apple TV</strong> 设备（通过配对码绑定）；发现陌生设备时可以解除绑定，并立即修改密码。</p>

<div class="callout callout-note">
  <p>可同时播放的设备数量由账号权限决定，超出时后开始的播放会被拒绝。需要更多并发，按群公告申请升级。</p>
</div>

<h2 id="resume">续播是怎么工作的</h2>
<ul>
  <li>播放进度由服务端记录，退出播放器后几秒内同步；</li>
  <li>换设备打开同一部片，会提示「从 12:34 继续播放」；</li>
  <li>不同客户端的进度上报时机不同，极端情况下会有几十秒误差；</li>
  <li>「继续观看」列表按最近播放排序，看完的条目会自动移出。</li>
</ul>

<h2 id="newdevice">换新设备</h2>
<ol>
  <li>在新设备安装同一款客户端；</li>
  <li>添加服务器（地址不变），用同一账号登录；</li>
  <li>片库与进度会自动拉取，无需迁移数据；</li>
  <li>旧设备不再使用时，可在控制中心移除该设备，或直接退出登录。</li>
</ol>

<h2 id="nosync">记录不同步</h2>
<p>先确认两端登录的是同一个账号（不是家人账号），再检查客户端是否开启了「同步播放进度」。仍然不同步时，让客户端完全退出后重进，或在播放界面手动拖动一下进度条触发上报。</p>
`,
  },

  account: {
    title: "账号安全",
    desc: "账号只供本人使用，密码与验证信息不要交给任何人。",
    body: `
<h2 id="password">密码</h2>
<ul>
  <li>用独立密码，不要和邮箱、社交账号复用；</li>
  <li>存进密码管理器或系统钥匙串；</li>
  <li>怀疑泄露时立刻在 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">控制中心</a> 修改密码，所有客户端重新登录。</li>
</ul>

<h2 id="share">不要共享账号</h2>
<p>账号绑定的是个人身份。转借、公开发布或多人同时登录，容易被系统判定为异常并触发风控，届时片库与播放记录可能无法恢复。可同时使用的设备数、具体限制以群公告为准。</p>

<h2 id="telegram">Telegram 绑定</h2>
<p>注册时填写的 Telegram 数字 ID 用于找回账号与接收通知。更换 Telegram 账号后，请到 <a href="https://t.me/kingemby" target="_blank" rel="noopener">交流群</a> 联系管理更新，否则可能无法通过验证。</p>

<h2 id="expiry">到期与续费</h2>
<p>控制中心会显示账号到期时间。后台已开启<strong>播放续期</strong>（触发时长 5 分钟 / 延长天数 30 天）：单次播放的有效时长达到 <strong>5 分钟</strong>，系统就把账号有效期<strong>补足到 30 天</strong>，不是在原到期日上再叠加 30 天。该规则只对<strong>有到期时间且尚未过期</strong>的账号生效；<strong>永久账号（白名单套餐）不参与播放续期</strong>，已过期的账号也不能靠再看一次自动恢复。</p>
<p>系统另设有到期提醒与宽限期，具体期限以控制中心与群公告为准；到期后账号会被停用，播放记录与收藏通常保留。是否触发续期，以控制中心显示的到期时间为准。</p>
<p>月付方案续费使用后台发放的<strong>续期码 / 兑换码</strong>，在控制中心兑换即可。续期码请从群公告指定渠道获取，不要向私聊索要「内部折扣」的人付款，也不要把兑换码发到群里。各方案的保号与有效期规则见「<a href="#/plans">付费方案</a>」。</p>

<div class="callout callout-warn">
  <p>管理不会私聊索要密码、验证码，也不会要求远程控制你的设备。遇到此类消息，直接在群里核实。</p>
</div>

<h2 id="approval">登录审批与安全审计</h2>
<p>后台会记录登录、播放与安全事件，对异常登录做审批与拦截。若收到陌生的验证码或登录确认，不要点确认，先改密码并到群里核实。</p>

<h2 id="abnormal">发现异常</h2>
<ul>
  <li>控制中心出现不认识的登录设备；</li>
  <li>播放记录里出现自己没看过的片子；</li>
  <li>账号突然无法登录或提示停用。</li>
</ul>
<p>出现以上情况，立即改密码，并按「<a href="#/contact">联系与反馈</a>」说明账号名、发现时间与异常表现。</p>
`,
  },
  rules: {
    title: "使用规范",
    desc: "把片库当成自己家的书房：个人范围内观看，别做会影响他人的事。",
    body: `
<h2 id="allowed">可以做的</h2>
<ul>
  <li>在个人与家庭范围内观看片库内容；</li>
  <li>在自己的多台设备上登录同一个账号；</li>
  <li>反馈片源问题、求片、报告播放故障。</li>
</ul>

<h2 id="forbidden">不建议做的</h2>
<ul>
  <li>把账号密码发给他人、在群内公开，或挂到合租平台；</li>
  <li>公开传播播放地址、直链或账号配置；</li>
  <li>用脚本批量抓取、高频请求接口，给服务端造成额外压力；</li>
  <li>使用改包客户端或伪造标识绕过访问管控；</li>
  <li>将内容用于公开放映、二次分发或商业用途。</li>
</ul>

<h2 id="penalty">违规处理</h2>
<p>站点有请求频次限制、滥用拦截与安全封禁；上述行为可能导致客户端被拒绝访问、账号被限速或暂停。处理方式、申诉渠道与生效范围以群公告和管理通知为准。</p>

<h2 id="copyright">关于内容</h2>
<p>片库内容仅用于授权用户私人观看，请勿下载后另行传播。权利方有异议可在「<a href="#/contact">联系与反馈</a>」中说明。</p>

<div class="callout callout-note">
  <p>规范会随服务调整更新，最新版本以 Telegram 群公告为准。</p>
</div>
`,
  },
  faq: {
    title: "常见问题",
    desc: "先在这里搜关键词；没有答案再去群里问。",
    body: `
<h2 id="q-register">注册与账号</h2>

<h3 id="q-code">注册码提示无效或已过期</h3>
<p>注册码有有效期和使用次数，过期、被他人先用、或输错字符都会失败。回 <a href="https://t.me/kingemby" target="_blank" rel="noopener">交流群</a> 重新获取，注意 <code>0/O</code>、<code>1/l</code> 这类易混字符。</p>

<h3 id="q-tgid">不知道自己的 Telegram 数字 ID</h3>
<p>在 Telegram 搜索 <code>@userinfobot</code>，点开始，它会直接回复一串数字。那不是手机号，也不是用户名。</p>

<h3 id="q-forgot">忘记密码，收不到验证码</h3>
<p>验证一般走已绑定的 Telegram。收不到时先确认 Telegram 是否还绑在原账号上，再到群里找管理，提供账号名与 Telegram 数字 ID，不要公开发送密码或验证码。</p>

<h3 id="q-expire">账号到期了怎么办</h3>
<p>在控制中心查看到期时间，用群公告渠道取得的<strong>续期码 / 兑换码</strong>在控制中心兑换。系统设有到期提醒与宽限期，到期后账号会被停用，续费后恢复，播放记录与收藏通常保留。</p>

<h2 id="q-play">播放与客户端</h2>

<h3 id="q-connect">客户端提示无法连接服务器</h3>
<p>九成是地址或端口填错：确认地址来自控制中心、没有多余空格、SSL 已打开、端口为 443。仍不行时换网络测试，详见「<a href="#/add-server">添加服务器</a>」。</p>

<h3 id="q-empty">能登录，但片库是空的</h3>
<p>先下拉刷新片库；再确认账号状态正常（到期/停用会看不到内容）；最后检查客户端是否选错了服务器配置。新账号首次同步可能需要几十秒。</p>

<h3 id="q-stuck">播放一直转圈</h3>
<p>本站不转码，客户端的清晰度 / 码率档位不会生效，别在那儿反复调。改选一部低码率片源试 30 秒，流畅了就是带宽问题；仍转圈就换设备或换网络，排除客户端解码问题。排查顺序见「<a href="#/network">网络与卡顿</a>」。</p>

<h3 id="q-client">提示客户端不受支持</h3>
<p>站点「访问管控」按客户端标识做黑/白名单与频次限制。改用推荐列表里的客户端（SenPlayer、Infuse、Yamby、Emby 官方），不要用改包版或来路不明的聚合 App；确需放行在群里说明客户端名称与版本咨询管理。这里的黑白名单与「白名单套餐」不是一回事。</p>

<h3 id="q-subtitle">字幕乱码 / 不同步</h3>
<p>乱码改编码为 GBK 或 Auto；不同步用字幕偏移按 0.5 秒微调。详见「<a href="#/subtitle">字幕</a>」。</p>

<h3 id="q-download">可以下载或离线缓存吗</h3>
<p>站点未提供下载与离线缓存功能，客户端里的下载按钮即使能点也可能失败。请勿使用第三方工具抓取片库或批量缓存。</p>

<h3 id="q-device">换手机后要重新配置吗</h3>
<p>要重新安装客户端并登录，但片库与播放记录都在服务端，登录后自动恢复。旧设备建议在控制中心移除。</p>

<h2 id="q-request">求片</h2>

<h3 id="q-req">怎么求片库里没有的片子</h3>
<p>给 <a href="https://t.me/Es0007_bot" target="_blank" rel="noopener">@Es0007_bot</a> 发 <code>/start</code> 呼出菜单，点开网页版后找到<strong>求片功能</strong>提交；也可以直接登录 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">控制中心</a> 的求片功能。完整步骤见「<a href="#/request">求片功能</a>」。</p>

<h3 id="q-reqtime">求完多久能看</h3>
<p>没有固定入库时间，能否找到取决于资源情况。提交后的状态以「<a href="#/request">求片功能</a>」页面显示为准，不要重复提交同一部片。</p>

<h2 id="q-plan">付费方案</h2>

<h3 id="q-plans">有哪几种方案，怎么选</h3>
<p>目前三种：<strong>68 元观看保号</strong>（每月单次播放满 5 分钟自动续 30 天）、<strong>6 元月付（含 Pro 直连线路）</strong>、<strong>白名单套餐</strong>（与保号同权益、免保号、与服同寿）。对比与选择建议见「<a href="#/plans">付费方案</a>」，具体权益与开通方式以群公告、控制中心显示为准。</p>

<h3 id="q-pro">Pro 直连线路是什么</h3>
<p>链路更短的播放通道，适合 4K、高码率原盘与网络条件较好的设备。属于月付方案权益，账号下发的可用线路以控制中心为准。它只改善链路：本站不提供转码，设备解码不了片源时，换线路也播不了。</p>

<h3 id="q-allowlist">白名单套餐解决什么问题</h3>
<p>它是<strong>账号有效期方案</strong>：观看权益与 68 元保号套餐相同，但账号永久有效、与服同寿，<strong>不用每月播放保号</strong>，也不参与播放续期。名字里的「白名单」指账号长期名单，与后台访问管控的客户端黑白名单不是一回事；价格与开通方式见群公告。</p>

<h3 id="q-keep">68 元保号是怎么续期的</h3>
<p>后台「播放续期」已开启：单次播放有效时长达到 5 分钟，系统把账号有效期补足到 30 天。仅对未过期、有到期时间的账号生效；永久账号不触发，已过期账号不能靠再看一次恢复。是否触发以控制中心的到期时间为准。</p>

<h3 id="q-switch">能换方案吗</h3>
<p>可以咨询群管理，按公告规则处理；已发放的注册码、续期码与到期时间以控制中心记录为准。</p>

<h2 id="q-other">其他</h2>

<h3 id="q-slow">为什么同一部片别人不卡，我卡</h3>
<p>与本地带宽、Wi-Fi 质量、设备解码能力、所在地区线路都有关。本站不转码，别人设备能解的片源你的设备未必能解。先按「<a href="#/network">网络与卡顿</a>」自查，再把片名、时间、客户端版本发给管理。</p>

<h3 id="q-report">怎么反馈问题最快</h3>
<p>用「<a href="#/contact">联系与反馈</a>」里的模板，一次把账号名、时间、片名、客户端、错误原文给全，比反复问「在吗」快得多。</p>
`,
  },

  contact: {
    title: "联系与反馈",
    desc: "使用、账号与版权事务都在群里找管理，求片走专用功能。",
    body: `
<h2 id="channels">两个渠道</h2>
<table>
  <thead><tr><th>渠道</th><th>适合</th></tr></thead>
  <tbody>
    <tr><td><strong>Telegram 交流群</strong><br><a href="https://t.me/kingemby" target="_blank" rel="noopener">t.me/kingemby</a></td><td>注册码、公告、续费、播放故障、求片。响应最快。</td></tr>
    <tr><td><strong>群内私信管理</strong><br><a href="https://t.me/kingemby" target="_blank" rel="noopener">t.me/kingemby</a></td><td>账号申诉、隐私与版权事务、不适合公开讨论的问题，在群内私信管理员处理。</td></tr>
    <tr><td><strong>求片功能</strong><br><a href="https://t.me/Es0007_bot" target="_blank" rel="noopener">@Es0007_bot</a> / <a href="https://manage.kingemby.com" target="_blank" rel="noopener">控制中心</a></td><td>片源请求。Bot 里发 <code>/start</code> 呼出菜单进网页版，或直接登录控制中心，都能找到求片功能；账号问题仍走上面两个渠道。</td></tr>
  </tbody>
</table>

<h2 id="template">报障模板</h2>
<p>复制下面这段，填好再发，能省掉一半来回：</p>
<div class="copyline">
  <span id="tpl">账号名：____　时间：____（如 11-23 21:30）　片名：____　客户端：____（名称+版本）　设备与系统：____　网络：Wi-Fi/5G　现象：____（错误原文或截图）</span>
  <button data-copy="#tpl">复制</button>
</div>

<h2 id="tips">提问前先做三件事</h2>
<ol>
  <li>在本站右上角搜一下关键词（例如「卡顿」「字幕」「注册码」）；</li>
  <li>确认网页端能正常登录，排除账号本身的问题；</li>
  <li>重启客户端再试一次，并记下错误提示的原文。</li>
</ol>

<h2 id="security">安全提醒</h2>
<div class="callout callout-warn">
  <p>管理不会私聊索要密码或验证码，也不会让你把账号借给「技术人员」测试。所有涉及账号的操作，都在 manage.kingemby.com 或群公告指定的渠道完成。</p>
</div>

<h2 id="hours">响应时间</h2>
<p>群内问题通常当天回复；邮箱事务 1 – 2 个工作日内处理。节假日与晚高峰可能延后，请勿重复刷屏。</p>
`,
  },
});

/* ── 求片功能 ─────────────────────────────────────── */

Object.assign(window.WIKI.pages, {
  request: {
    title: "求片功能",
    desc: "片库里没有的片子，通过 Bot 网页版或控制中心的「求片功能」提交。",
    body: `
<h2 id="entrance">两个入口，同一个功能</h2>
<p>片库里没有想看的片子，用「求片功能」提交即可。有两个入口，进的是同一份请求，选顺手的一个就行：</p>
<table>
  <thead><tr><th>入口</th><th>怎么进</th></tr></thead>
  <tbody>
    <tr><td><strong>Bot 网页版</strong><br><a href="https://t.me/Es0007_bot" target="_blank" rel="noopener">@Es0007_bot</a></td><td>给机器人发 <code>/start</code> 呼出菜单，点菜单里的「打开网页版」，进入后找到<strong>求片功能</strong>。</td></tr>
    <tr><td><strong>控制中心</strong><br><a href="https://manage.kingemby.com" target="_blank" rel="noopener">manage.kingemby.com</a></td><td>登录后在控制中心里找到<strong>求片功能</strong>，直接提交。</td></tr>
  </tbody>
</table>

<div class="callout callout-note">
  <p>两条路进的是同一个求片功能，不用两边各提交一次，重复请求只会增加处理负担。</p>
</div>

<h2 id="bot">方式一：从 Bot 打开网页版</h2>
<ol class="steps">
  <li><b>打开机器人对话</b><span>在 Telegram 搜索 <code>@Es0007_bot</code>，进入与它的私聊。</span></li>
  <li><b>发送 /start</b><span>在输入框发 <code>/start</code>，机器人会呼出菜单。之前已经点过 START 的，随时再发一次 <code>/start</code> 也能把菜单叫出来。</span></li>
  <li><b>点击打开网页版</b><span>在菜单里点「打开网页版」（按钮文字以实际显示为准），跳转到网页界面。</span></li>
  <li><b>找到求片功能并提交</b><span>在网页里找到<strong>求片功能</strong>，按页面提示填写片名等信息，提交即可。</span></li>
</ol>

<h2 id="panel">方式二：在控制中心直接求片</h2>
<ol class="steps">
  <li><b>登录控制中心</b><span>打开 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">manage.kingemby.com</a>，用站点账号登录。</span></li>
  <li><b>找到求片功能</b><span>在控制中心里找到<strong>求片功能</strong>入口。</span></li>
  <li><b>按页面提示提交</b><span>填写片名等信息并提交，之后以页面显示的状态为准。</span></li>
</ol>

<div class="callout callout-tip">
  <p>已经开着控制中心的，直接在里面求片最省事；手上只有 Telegram 的，用 Bot 菜单进网页版更方便。</p>
</div>

<h2 id="tips">填写时注意</h2>
<ul>
  <li><strong>片名尽量准确</strong>：带上年份能减少同名片的混淆，例如 <code>沙丘 2021</code>；</li>
  <li><strong>剧集写清季数</strong>：只要某一季就注明，例如 <code>S01</code>；</li>
  <li><strong>一次提一部</strong>：方便对照结果，也避免重复提交；</li>
  <li><strong>先搜再求</strong>：提交前在片库里搜一下，可能片子已经在库里了。</li>
</ul>

<h2 id="after">提交之后</h2>
<p>提交后请求会进入后台的<strong>求片订阅</strong>列表，由管理审核并联动寻源入库。处理状态、能否找到资源，以你使用的求片功能页面显示为准；本站不承诺具体入库时间，也不保证一定能找到。求片使用站点资源，不额外收费，也不会延长账号有效期。</p>

<div class="callout callout-warn">
  <p>不要求院线偷拍、付费台录制等违规内容。账号、播放类问题请到 <a href="https://t.me/kingemby" target="_blank" rel="noopener">Telegram 交流群</a> 反馈，求片功能只处理片源请求。</p>
</div>

<h2 id="faq">常见问题</h2>

<h3 id="q-nomenu">发了 /start 没弹出菜单</h3>
<p>先确认是在和 <a href="https://t.me/Es0007_bot" target="_blank" rel="noopener">@Es0007_bot</a> 私聊，再发一次 <code>/start</code>。仍然没有菜单，可以先改用控制中心的求片功能，或到群里问一声。</p>

<h3 id="q-nofunc">网页版或控制中心里找不到求片功能</h3>
<p>确认登录的是本站账号、页面已刷新到最新；还看不到就到 <a href="https://t.me/kingemby" target="_blank" rel="noopener">交流群</a> 反馈，说明你用的是哪个入口。</p>

<h3 id="q-repeat">两个入口都提交了一遍</h3>
<p>不用重复提交，两边进的是同一个功能。留意页面上的状态，避免对同一部片反复发起请求。</p>
`,
  },
});

/* ── 付费方案 ─────────────────────────────────────── */

Object.assign(window.WIKI.pages, {
  plans: {
    title: "付费方案",
    desc: "68 元观看保号靠每月播放续期，6 元月付含 Pro 直连，白名单套餐免保号、与服同寿。",
    body: `
<h2 id="overview">三种方案</h2>
<p>站点是付费、仅限授权用户的服务。开通后取得注册码创建账号，之后按方案保号或续费。三种方案如下：</p>
<table>
  <thead><tr><th>方案</th><th>价格</th><th>账号有效期</th><th>适合谁</th></tr></thead>
  <tbody>
    <tr><td><strong>观看保号</strong></td><td><strong>68 元</strong>（一次开通）</td><td>30 天；每月单次播放满 5 分钟自动补足到 30 天</td><td>长期用、能保持每月至少看一次的用户。</td></tr>
    <tr><td><strong>月付 Pro</strong></td><td><strong>6 元 / 月</strong></td><td>按月</td><td>需要 <strong>Pro 直连线路</strong>看高码率、4K 原盘的用户。</td></tr>
    <tr><td><strong>白名单套餐</strong></td><td>见群公告</td><td><strong>与服同寿</strong>：永久有效，不用保号</td><td>不想操心保号、想一次到位长期保留账号的用户。</td></tr>
  </tbody>
</table>

<div class="callout callout-note">
  <p>上表是方案与公开价格的速览。<strong>白名单套餐价格、开通与付款方式、方案切换规则</strong>，一律以 <a href="https://t.me/kingemby" target="_blank" rel="noopener">Telegram 群公告</a> 和 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">控制中心</a> 实际显示为准。</p>
</div>

<h2 id="keep">方案一：68 元观看保号</h2>
<p>一次开通 68 元，获得观看资格。账号有到期时间，靠后台的<strong>播放续期</strong>保持有效。该功能已开启，参数为「触发时长 <strong>5 分钟</strong> / 延长天数 <strong>30 天</strong>」：</p>
<table>
  <thead><tr><th>规则</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>怎么触发</td><td>单次播放的有效时长达到 <strong>5 分钟</strong>，即触发续期。</td></tr>
    <tr><td>续多久</td><td>把账号有效期<strong>补足到 30 天</strong>，不是在原到期日上再叠加 30 天。</td></tr>
    <tr><td>对谁生效</td><td>只对<strong>有到期时间且尚未过期</strong>的账号生效；永久账号不参与播放续期。</td></tr>
    <tr><td>过期之后</td><td>已过期的账号不会通过播放续期复活，需要续费或在 <a href="https://t.me/kingemby" target="_blank" rel="noopener">交流群</a> 联系管理。</td></tr>
  </tbody>
</table>
<ul>
  <li>实操上就是<strong>每月随便挑一部片、单次看满 5 分钟</strong>，账号就继续有效；是否触发以控制中心显示的到期时间为准。</li>
  <li>建议在控制中心记下自己的到期时间，别等播放中断才想起来；系统另有到期提醒与宽限期，具体期限以控制中心与群公告为准。</li>
  <li>账号只供本人使用，共享、转借会触发风控。</li>
</ul>
<div class="callout callout-tip">
  <p>播放续期由服务端按有效播放时长自动完成，不用手动点续费，也不用每月兑换续期码。</p>
</div>

<h2 id="monthly">方案二：6 元月付（含 Pro 直连线路）</h2>
<p>按月付费，包含 <strong>Pro 直连线路</strong>。链路更短，适合 4K、高码率原盘，以及对晚高峰卡顿比较敏感的用户。</p>
<table>
  <thead><tr><th>项目</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>价格</td><td>6 元 / 月</td></tr>
    <tr><td>线路</td><td>包含 Pro 直连线路；账号可用线路以控制中心下发为准</td></tr>
    <tr><td>续费</td><td>用后台发放的续期码 / 兑换码在控制中心兑换</td></tr>
  </tbody>
</table>
<div class="callout callout-tip">
  <p>Pro 直连只解决<strong>链路</strong>问题。本站不提供转码，设备解码不了片源时换线路也没用，见「<a href="#/playback">播放与画质</a>」与「<a href="#/network">网络与卡顿</a>」。</p>
</div>

<h2 id="allowlist">方案三：白名单套餐</h2>
<p>这里的「白名单」指<strong>账号被列入长期有效的名单</strong>：观看权益与 68 元保号套餐相同，唯一区别是<strong>不用保号</strong>——账号为永久账号，<strong>与服同寿</strong>（服务器持续运行期间一直有效），没有到期时间，不需要每月播放 5 分钟，也不参与播放续期。</p>
<ul>
  <li>片库、求片、字幕中心等权益与保号套餐一致；可用线路以控制中心下发为准。</li>
  <li>价格、开通方式与名额以 <a href="https://t.me/kingemby" target="_blank" rel="noopener">群公告</a> 为准，账号是否已生效可在控制中心确认。</li>
  <li>「与服同寿」指账号不设到期时间；服务迁移、长期停运等情形以群公告为准。</li>
</ul>
<div class="callout callout-note">
  <p>别和后台「访问管控」里的客户端黑白名单搞混：那个是限制 / 放行客户端标识的机制，白名单套餐是<strong>账号有效期方案</strong>。客户端被提示「不受支持」见「<a href="#/clients">客户端怎么选</a>」。</p>
</div>

<h2 id="how">怎么开通与续费</h2>
<ol class="steps">
  <li><b>确认方案</b><span>在本页对比三种方案，拿不准就在 <a href="https://t.me/kingemby" target="_blank" rel="noopener">交流群</a> 问一句。</span></li>
  <li><b>按群公告完成开通</b><span>取得注册码 / 邀请码；价格与付款方式以群公告为准，不要向私聊索要「内部折扣」的人付款。</span></li>
  <li><b>注册并绑定</b><span>在 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">控制中心</a> 用注册码注册，绑定 Telegram，见「<a href="#/register">注册账号</a>」。</span></li>
  <li><b>配置客户端</b><span>按「<a href="#/first-play">第一次播放</a>」添加服务器，确认账号下发的线路与到期时间；本站不转码，客户端保持「原画 / 直接播放」。</span></li>
  <li><b>保号 / 续费</b><span>保号套餐每月单次看满 5 分钟自动续期，白名单套餐无需续费；月付方案用续期码 / 兑换码在控制中心兑换，见「<a href="#/account">账号安全</a>」。</span></li>
</ol>

<h2 id="faq">常见问题</h2>

<h3 id="q-which">选哪个方案</h3>
<p>不想再管到期时间 → 白名单套餐（与服同寿、免保号）；能保持每月至少看一次 → 68 元观看保号；需要更短的直连链路看 4K → 6 元月付。</p>

<h3 id="q-keep">播放续期到底怎么算</h3>
<p>单次播放有效时长满 5 分钟，系统把有效期补足到 30 天；只对未过期、有到期时间的账号生效。永久账号（白名单套餐）不触发，已过期账号也不能靠再看一次恢复。是否触发以控制中心的到期时间为准。</p>

<h3 id="q-perm">白名单套餐是放行客户端吗</h3>
<p>不是。它是「与保号套餐同权益、但账号永久有效」的方案，名字里的白名单指账号长期名单；客户端放行属于后台访问管控，是两件事。</p>

<h3 id="q-both">68 元和月付能同时买吗</h3>
<p>方案叠加、升级与切换规则以群公告为准，需要调整请直接问群管理，不要自行重复付款。</p>

<h3 id="q-price">价格会变吗</h3>
<p>价格、周期与权益可能随服务调整，本页只作速览。以 <a href="https://t.me/kingemby" target="_blank" rel="noopener">群公告</a> 与 <a href="https://manage.kingemby.com" target="_blank" rel="noopener">控制中心</a> 显示为准。</p>

<h3 id="q-refund">到期后播放记录还在吗</h3>
<p>到期会停用账号，但观看历史、收藏与进度通常保留；续费恢复后继续可用。白名单套餐是永久账号，没有到期这一说。</p>
`,
  },
});
