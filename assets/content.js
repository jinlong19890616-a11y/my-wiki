/* 我的知识库 —— 内容源（唯一需要改的文件）
 *
 * site  站点名、版本、外链按钮
 * nav   左侧目录（分组 + 条目）
 * pages 正文，key 就是 URL 里的 id，例如 #/quickstart
 *
 * 正文是 HTML 片段，写在反引号模板字符串里。注意：
 *   1) 正文里不要出现裸反引号，需要显示时用 &#96;
 *   2) 正文里不要出现 ${ ，需要显示时写成 \${ 或直接避开
 *   3) h2 / h3 带 id 会自动出现在右侧「本页内容」，没 id 会自动补
 */
window.WIKI = {
  site: {
    name: "我的知识库",
    title: "文档站",
    version: "2026.11",
    home: "intro",
    /* 顶栏右上角按钮 */
    primaryLink: {
      label: "GitHub 仓库 ↗",
      url: "https://github.com/jinlong19890616-a11y/my-wiki",
    },
    /* 侧栏底部 + 每页页脚的链接，改这里即可全站生效 */
    links: [
      { label: "GitHub 仓库", url: "https://github.com/jinlong19890616-a11y/my-wiki" },
      { label: "提交反馈", url: "https://github.com/jinlong19890616-a11y/my-wiki/issues" },
    ],
  },

  nav: [
    {
      group: "开始使用",
      items: [
        { id: "intro", title: "欢迎" },
        { id: "quickstart", title: "三步写好内容" },
        { id: "structure", title: "目录与页面结构" },
      ],
    },
    {
      group: "写作参考",
      items: [
        { id: "components", title: "排版组件速查" },
        { id: "syntax", title: "HTML 与转义注意" },
      ],
    },
    {
      group: "发布与排错",
      items: [
        { id: "deploy", title: "发布与更新" },
        { id: "faq", title: "常见问题" },
      ],
    },
  ],

  pages: {
    intro: {
      title: "欢迎",
      desc: "一份纯静态、零依赖的文档站骨架。所有内容都在一个文件里。",
      body: `
<div class="hero">
  <h1>把想法写下来，<br><em>只改一个文件。</em></h1>
  <p>这是一个可以自己托管的文档站：没有构建工具、没有数据库、没有外部 CDN。左侧目录、全文搜索、深浅主题、右侧本页目录都已就绪，你要做的只是把下面这些示例页面换成自己的内容。</p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="#/quickstart">三步写好内容</a>
    <a class="btn" href="#/structure">看数据结构</a>
    <a class="btn" href="#/components">组件速查</a>
  </div>
  <div class="hero-meta">
    <span><b>纯静态</b> 断网也能看</span>
    <span><b>零依赖</b> 无 npm / CDN</span>
    <span><b>托管</b> GitHub Pages</span>
  </div>
</div>

<h2 id="what">这里现在有什么</h2>
<table>
  <thead><tr><th>能力</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><strong>三栏布局</strong></td><td>左侧目录、中间正文、右侧本页目录；窄屏自动收起，手机端目录变抽屉。</td></tr>
    <tr><td><strong>站内搜索</strong></td><td>纯前端索引，标题权重高于正文。按 <span class="kbd">⌘K</span> 或 <span class="kbd">/</span> 聚焦，上下键选择，回车跳转。</td></tr>
    <tr><td><strong>主题切换</strong></td><td>默认跟随系统，右上角可手动切换并记住选择。</td></tr>
    <tr><td><strong>hash 路由</strong></td><td>地址形如 <code>#/quickstart</code>，无需服务端配置，直接放静态托管就能用。</td></tr>
  </tbody>
</table>

<h2 id="before">先改哪几处</h2>
<div class="callout callout-note">
  <p>全站只需维护 <code>assets/content.js</code>。站点名、目录、正文、页脚链接都在这个文件里，<code>index.html</code> 和 <code>app.js</code> 不用动。</p>
</div>
<ol class="steps">
  <li><b>改站点名与外链</b><span>文件顶部的 <code>site</code> 对象：<code>name</code>、<code>title</code>、<code>version</code>、<code>primaryLink</code>、<code>links</code>。</span></li>
  <li><b>改目录</b><span><code>nav</code> 按分组列页面，<code>id</code> 用英文小写和短横线，例如 <code>my-notes</code>。</span></li>
  <li><b>改正文</b><span><code>pages</code> 里每个 key 对应一个 <code>nav</code> 里的 <code>id</code>，正文直接写 HTML 片段。</span></li>
</ol>

<h2 id="next">接下来看什么</h2>
<div class="cards">
  <a class="card" href="#/quickstart">
    <div class="card-title">想马上换成自己的内容</div>
    <div class="card-desc">三步流程 + 本地预览命令，五分钟能看到效果。</div>
  </a>
  <a class="card" href="#/components">
    <div class="card-title">想知道能写出什么样式</div>
    <div class="card-desc">提示块、步骤、卡片、表格、代码块，全部是现成 class。</div>
  </a>
  <a class="card" href="#/deploy">
    <div class="card-title">想发布上线</div>
    <div class="card-desc">推送到 main 自动部署，以及自定义域名怎么绑。</div>
  </a>
  <a class="card" href="#/syntax">
    <div class="card-title">页面突然空白了</div>
    <div class="card-desc">多半是正文里的反引号或模板插值没转义。</div>
  </a>
</div>
`,
    },

    quickstart: {
      title: "三步写好内容",
      desc: "改内容 → 本地预览 → 推送上线，全程只碰一个文件。",
      body: `
<h2 id="step1">第一步：改 assets/content.js</h2>
<p>用任意文本编辑器打开 <code>assets/content.js</code>。文件顶部是 <code>window.WIKI</code>，其中 <code>site</code> 管站点名和外链，<code>nav</code> 管左侧目录，<code>pages</code> 管正文。三者的关系见「<a href="#/structure">目录与页面结构</a>」。</p>
<p>新增一个页面 = 在 <code>nav</code> 里加一条 <code>{ id, title }</code>，再在 <code>pages</code> 里加一个同名的 key。<strong>两边必须同名</strong>，否则左侧点进去会跳回首页。</p>

<h2 id="step2">第二步：本地预览</h2>
<p>不需要安装任何东西，起一个静态服务即可：</p>
<div class="copyline">
  <span id="tpl">cd my-wiki &amp;&amp; python3 -m http.server 8080</span>
  <button data-copy="#tpl">复制</button>
</div>
<p>然后打开 <code>http://127.0.0.1:8080</code>。直接双击 <code>index.html</code> 用 <code>file://</code> 打开也能看，因为脚本都是相对路径、没有网络请求。</p>
<div class="callout callout-tip">
  <p>改完 <code>content.js</code> 如果页面没变化，先强制刷新（<span class="kbd">⌘⇧R</span>）：浏览器可能缓存了带 <code>?v=1</code> 的脚本。见「<a href="#/deploy">发布与更新</a>」里的版本号说明。</p>
</div>

<h2 id="step3">第三步：推送上线</h2>
<ol>
  <li><code>git add assets/content.js</code></li>
  <li><code>git commit -m "更新文档内容"</code></li>
  <li><code>git push</code></li>
</ol>
<p>推到 <code>main</code> 后，<code>.github/workflows/pages.yml</code> 会自动构建并发布到 GitHub Pages，通常一分钟内生效。具体见「<a href="#/deploy">发布与更新</a>」。</p>

<h2 id="cleanup">把示例页面清掉</h2>
<p>这套骨架里的 7 个页面都是「说明书」，正式使用时可以直接删掉。只保留 <code>intro</code> 作为首页，然后按自己的主题重建 <code>nav</code> 和 <code>pages</code>：</p>
<ul>
  <li>删页面：<code>nav</code> 里的条目和 <code>pages</code> 里的同名 key 一起删；</li>
  <li>删分组：整个 <code>{ group, items }</code> 对象删掉；</li>
  <li>改首页：把 <code>site.home</code> 改成你想作为首页的 <code>id</code>。</li>
</ul>
`,
    },

    structure: {
      title: "目录与页面结构",
      desc: "site / nav / pages 三个对象，以及它们怎么对应到 URL。",
      body: `
<h2 id="shape">整体长什么样</h2>
<pre><code>window.WIKI = {
  site: {
    name: "站点名",
    title: "副标题",
    version: "2026.11",
    home: "intro",                 // 首页 id
    primaryLink: { label: "...", url: "..." },
    links: [ { label: "...", url: "..." } ]
  },
  nav: [
    { group: "分组名", items: [
      { id: "intro",      title: "左侧显示的标题" },
      { id: "my-notes",   title: "我的笔记" }
    ] }
  ],
  pages: {
    intro: {
      title: "页面大标题",
      desc: "标题下方的一句话简介",
      body: &#96;这里写 HTML 片段&#96;
    },
    "my-notes": { title: "...", desc: "...", body: &#96;...&#96; }
  }
};</code></pre>
<div class="callout callout-note">
  <p>上面的反引号用了 <code>&#96;</code> 实体来显示。真正写 <code>body</code> 时用的是模板字符串，正文里<strong>不能再出现裸反引号</strong>，否则脚本会被截断。</p>
</div>

<h2 id="ids">id 与 URL 的对应关系</h2>
<table>
  <thead><tr><th>位置</th><th>作用</th></tr></thead>
  <tbody>
    <tr><td><code>nav[].items[].id</code></td><td>决定左侧链接地址 <code>#/这个id</code>，也是搜索结果的跳转目标。</td></tr>
    <tr><td><code>pages</code> 的 key</td><td>真正被渲染的页面。必须与某个 <code>id</code> 完全一致。</td></tr>
    <tr><td><code>site.home</code></td><td>访问根地址或无效 id 时回落到这个页面。</td></tr>
  </tbody>
</table>
<p><code>id</code> 建议用小写英文、数字、短横线，例如 <code>setup-guide</code>。带空格或中文虽然能跑，但分享出去的链接会被转义，不好看。</p>

<h2 id="add">加一个页面的完整例子</h2>
<p>在 <code>nav</code> 某一组里加一行：</p>
<pre><code>{ id: "reading-list", title: "书单" },</code></pre>
<p>再在 <code>pages</code> 里加一段：</p>
<pre><code>"reading-list": {
  title: "书单",
  desc: "最近在读和准备读的。",
  body: &#96;&lt;h2 id="now"&gt;正在读&lt;/h2&gt;
&lt;ul&gt;&lt;li&gt;……&lt;/li&gt;&lt;/ul&gt;
&lt;h2 id="next"&gt;接下来&lt;/h2&gt;
&lt;p&gt;……&lt;/p&gt;&#96;
},</code></pre>

<h2 id="toc">右侧目录怎么生成</h2>
<p>正文里的 <code>&lt;h2&gt;</code> / <code>&lt;h3&gt;</code> 会被自动收集成右侧「本页内容」。可以自己加 <code>id</code> 让锚点更稳定；不加也会自动补 <code>sec-0</code>、<code>sec-1</code> 这样的序号。页面里少于两个标题时，右栏会自动留空。</p>

<h2 id="pager">上一篇 / 下一篇</h2>
<p>页底的翻页卡片按 <code>nav</code> 里的先后顺序自动生成，跨分组连续，不用单独配置。</p>
`,
    },

    components: {
      title: "排版组件速查",
      desc: "把对应的 HTML 片段粘进 body 就能用，样式已在 style.css 里写好。",
      body: `
<h2 id="callout">提示块</h2>
<p>三种语气，用 <code>callout-note</code> / <code>callout-tip</code> / <code>callout-warn</code> 区分：</p>
<div class="callout callout-note">
  <p><strong>说明</strong>：中性补充信息，用于交代背景或前提。</p>
</div>
<div class="callout callout-tip">
  <p><strong>建议</strong>：更省事的做法、推荐的操作顺序。</p>
</div>
<div class="callout callout-warn">
  <p><strong>注意</strong>：容易踩坑、可能造成数据丢失或需要谨慎的地方。</p>
</div>
<pre><code>&lt;div class="callout callout-tip"&gt;
  &lt;p&gt;建议内容&lt;/p&gt;
&lt;/div&gt;</code></pre>

<h2 id="steps">步骤列表</h2>
<ol class="steps">
  <li><b>第一步</b><span>用 <code>ol.steps</code> 包起来，每步里放一个 <code>&lt;b&gt;</code> 标题和一个 <code>&lt;span&gt;</code> 说明。</span></li>
  <li><b>第二步</b><span>序号和连接线由 CSS 自动生成，不用手写数字。</span></li>
  <li><b>第三步</b><span>最后一项的竖线会自动隐藏。</span></li>
</ol>

<h2 id="table">表格</h2>
<table>
  <thead><tr><th>字段</th><th>是否必填</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><code>title</code></td><td>是</td><td>页面大标题，也参与搜索索引。</td></tr>
    <tr><td><code>desc</code></td><td>否</td><td>标题下的灰色简介。</td></tr>
    <tr><td><code>body</code></td><td>是</td><td>HTML 片段，可以留空字符串。</td></tr>
  </tbody>
</table>
<p>表格会被自动包一层横向滚动容器，窄屏不会把版式撑破。</p>

<h2 id="cards">卡片链接</h2>
<div class="cards">
  <a class="card" href="#/structure">
    <div class="card-title">卡片标题</div>
    <div class="card-desc">一行说明文字，鼠标悬停会轻微上浮。</div>
  </a>
  <a class="card" href="#/deploy">
    <div class="card-title">另一张卡片</div>
    <div class="card-desc">适合做「下一步去哪」的入口。</div>
  </a>
</div>

<h2 id="code">代码与可复制命令</h2>
<p>行内代码用 <code>&lt;code&gt;</code>，多行用 <code>&lt;pre&gt;&lt;code&gt;</code>；需要一键复制的命令放进 <code>.copyline</code>，并给按钮加 <code>data-copy="#元素id"</code>：</p>
<div class="copyline">
  <span id="tpl2">python3 -m http.server 8080</span>
  <button data-copy="#tpl2">复制</button>
</div>

<h2 id="misc">其他</h2>
<ul>
  <li><strong>快捷键提示</strong>：<code>&lt;span class="kbd"&gt;⌘K&lt;/span&gt;</code> 会渲染成 <span class="kbd">⌘K</span>。</li>
  <li><strong>标签</strong>：<code>&lt;span class="tag"&gt;草稿&lt;/span&gt;</code> 会渲染成 <span class="tag">草稿</span>。</li>
  <li><strong>分割线</strong>：<code>&lt;hr&gt;</code>。</li>
  <li><strong>普通列表</strong>：<code>&lt;ul&gt;</code> / <code>&lt;ol&gt;</code>，序号颜色会跟着主题走。</li>
</ul>
`,
    },

    syntax: {
      title: "HTML 与转义注意",
      desc: "正文写在 JS 模板字符串里，有三个容易踩的坑。",
      body: `
<h2 id="why">为什么会有这些限制</h2>
<p><code>body</code> 用的是 JavaScript 模板字符串（一对反引号包裹），所以正文内容会先被 JS 解析一次，再作为 HTML 插入页面。反引号和 <code>\${</code> 对 JS 有特殊含义，直接写会截断字符串或触发插值，表现为<strong>整站空白</strong>。</p>

<h2 id="pitfall1">坑一：正文里的反引号</h2>
<p>不要写裸反引号。要在页面上显示这个字符，用 HTML 实体 <code>&#96;</code>；写代码示例时用 <code>&lt;code&gt;</code> 包住实体：</p>
<pre><code>&lt;p&gt;用 &#96;&#96;&#96; 包裹代码块&lt;/p&gt;</code></pre>

<h2 id="pitfall2">坑二：模板插值</h2>
<p>正文中出现 <code>\${</code> 会被当成插值表达式。需要原样显示时写成 <code>\\\${</code>，或者拆开写成 <code>$</code> 加 <code>{</code> 两个元素。本页之所以能显示这个符号，就是因为源码里做了转义。</p>
<div class="callout callout-warn">
  <p>写完 <code>content.js</code> 建议先跑一次 <code>node --check assets/content.js</code>。语法错了会立刻报错，比刷新浏览器猜半天快得多。</p>
</div>

<h2 id="pitfall3">坑三：HTML 里的尖括号</h2>
<p>正文里正常写 HTML 标签没问题；但<strong>想把标签当文字展示</strong>时，<code>&lt;</code> 要写成 <code>&amp;lt;</code>，<code>&gt;</code> 写成 <code>&amp;gt;</code>，否则浏览器会把它当成真标签。</p>

<h2 id="links">站内链接与外链</h2>
<table>
  <thead><tr><th>类型</th><th>写法</th></tr></thead>
  <tbody>
    <tr><td>跳到另一页</td><td><code>&lt;a href="#/deploy"&gt;发布与更新&lt;/a&gt;</code></td></tr>
    <tr><td>跳到本页某节</td><td>给标题加 <code>id</code>，地址用 <code>#/页面id~标题id</code></td></tr>
    <tr><td>外部网站</td><td><code>&lt;a href="https://…" target="_blank" rel="noopener"&gt;…&lt;/a&gt;</code></td></tr>
  </tbody>
</table>
<p>外链务必加 <code>rel="noopener"</code>：新开的页面否则能拿到原页面的 <code>window.opener</code>，是常见的安全隐患。</p>

<h2 id="assets">图片与其他资源</h2>
<p>把图片放进 <code>assets/</code>，正文里用相对路径引用即可：<code>&lt;img src="assets/pic.png" alt="说明"&gt;</code>。<code>deploy.sh</code> 目前只复制三个 js/css 文件，新增资源要同步在脚本里加一行 <code>cp</code>，否则上线后图片会 404。</p>

<h2 id="encoding">文件编码</h2>
<p>所有文件统一用 UTF-8 无 BOM 保存。<code>index.html</code> 已声明 <code>&lt;meta charset="utf-8"&gt;</code>，编码不对会整页中文乱码。</p>
`,
    },

    deploy: {
      title: "发布与更新",
      desc: "推送到 main 即自动部署；顺带说明缓存、版本号与自定义域名。",
      body: `
<h2 id="pages">GitHub Pages 自动部署</h2>
<ol class="steps">
  <li><b>推送代码</b><span><code>git push</code> 到 <code>main</code> 分支，触发 <code>.github/workflows/pages.yml</code>。</span></li>
  <li><b>构建 dist</b><span>工作流执行 <code>./deploy.sh</code>，把 <code>index.html</code>、<code>robots.txt</code>、<code>assets/</code> 复制到 <code>dist/</code>，并生成 <code>404.html</code>。</span></li>
  <li><b>发布</b><span>用 <code>actions/deploy-pages</code> 把 <code>dist/</code> 发布到 Pages，通常一分钟左右生效。</span></li>
</ol>
<p>仓库 Settings → Pages 里，<strong>Build and deployment 的 Source 要选「GitHub Actions」</strong>，不是「Deploy from a branch」。首次部署后可以在 Actions 页看运行日志。</p>

<h2 id="version">改完内容没生效？是缓存</h2>
<p><code>index.html</code> 里三个脚本地址带 <code>?v=1</code> 这样的版本号，用来绕过浏览器缓存。<code>deploy.sh</code> 会自动把<strong>产物</strong>里的版本号替换成构建时间，源码里的数字保持不动，所以正常推送不会遇到缓存问题。</p>
<p>只有在本地直接预览、且反复改 <code>content.js</code> 时，才需要强制刷新（<span class="kbd">⌘⇧R</span>）或把 <code>?v=</code> 换个值。</p>

<h2 id="domain">绑定自定义域名</h2>
<div class="callout callout-warn">
  <p>顺序很重要：<strong>先加 DNS 记录，再放 CNAME 文件</strong>。如果域名还没解析就放 CNAME，<code>github.io</code> 地址会立刻 301 到打不开的域名，等于把自己锁在外面。</p>
</div>
<ol>
  <li>在 DNS 服务商加一条 <code>CNAME</code>：名称填子域名（如 <code>wiki</code>），目标填 <code>用户名.github.io</code>。用 Cloudflare 时先设为「仅 DNS / 灰云」，别开代理。</li>
  <li>等记录生效（可用 <code>dig wiki.example.com</code> 确认）。</li>
  <li>仓库根目录新建 <code>CNAME</code> 文件，内容只有一行域名；或在 Settings → Pages → Custom domain 填同一个域名保存。二选一即可，不要两边都设。</li>
  <li>DNS 检查通过后勾选 <strong>Enforce HTTPS</strong>，证书由 GitHub 自动签发和续期。</li>
</ol>
<p>根域名（不带 www）要用 <code>A</code> 记录指向 GitHub 的四个 IP，不能用 CNAME。子域名用 CNAME 最省事。</p>

<h2 id="local">本地构建</h2>
<div class="copyline">
  <span id="tpl3">./deploy.sh</span>
  <button data-copy="#tpl3">复制</button>
</div>
<p>只生成 <code>dist/</code>，不会发布任何东西。<code>dist/</code> 在 <code>.gitignore</code> 里，不要提交到仓库。想换成别的静态托管（Cloudflare Pages、Nginx、对象存储），直接上传 <code>dist/</code> 即可，全部是相对路径，放子目录也能用。</p>

<h2 id="checklist">上线前检查</h2>
<ul>
  <li><code>node --check assets/content.js</code> 和 <code>node --check assets/app.js</code> 都通过；</li>
  <li>全站搜索一下旧品牌名、旧链接，确认没有残留；</li>
  <li>手机窄屏下点开目录抽屉、切换深浅主题各试一次；</li>
  <li>仓库是 public（免费版 Pages 对私有仓库有限制）。</li>
</ul>
`,
    },

    faq: {
      title: "常见问题",
      desc: "页面空白、点不动、搜索不到、样式没更新，基本都在下面。",
      body: `
<h2 id="blank">页面整片空白</h2>
<p>九成是 <code>content.js</code> 的 JS 语法错了：正文里出现了裸反引号、未转义的 <code>\${</code>，或者少了一个逗号 / 花括号。打开浏览器控制台看报错行号，再跑一次 <code>node --check assets/content.js</code> 定位。详见「<a href="#/syntax">HTML 与转义注意</a>」。</p>

<h2 id="click">左侧点了没反应 / 跳回首页</h2>
<p><code>nav</code> 里的 <code>id</code> 和 <code>pages</code> 里的 key 对不上。两边必须完全一致，大小写也算。改完 <code>id</code> 记得同步改所有指向它的站内链接。</p>

<h2 id="stale">改了内容但线上还是旧的</h2>
<ol>
  <li>确认改动已经 <code>git push</code> 到 <code>main</code>；</li>
  <li>去仓库 Actions 页看最近一次工作流是否成功（绿色对勾）；</li>
  <li>强制刷新浏览器，或用无痕窗口打开；</li>
  <li>Pages 有 CDN 缓存，极端情况下等 5–10 分钟。</li>
</ol>

<h2 id="search">搜不到刚加的页面</h2>
<p>搜索索引在页面加载时一次性构建，刷新一下即可。索引取的是 <code>title</code>、<code>desc</code> 和 <code>body</code> 的纯文本，标题命中权重更高。只写在 <code>nav</code> 里、没有对应 <code>pages</code> 内容的条目不会被搜到正文。</p>

<h2 id="404">刷新或直接访问某个链接变成 404</h2>
<p>本骨架用 hash 路由（<code>#/xxx</code>），正常情况下不会向服务器请求新路径，不会 404。如果绑定到自定义域名后出现异常，检查 Pages 是否真的在发布 <code>dist/</code>，以及 <code>dist/404.html</code> 是否由 <code>deploy.sh</code> 生成。</p>

<h2 id="domain">自定义域名打不开</h2>
<ul>
  <li><code>CNAME</code> 记录是否指向 <code>用户名.github.io</code>（不是仓库地址，也不带 <code>https://</code>）；</li>
  <li>Cloudflare 是否误开了代理（橙云），先切回「仅 DNS」；</li>
  <li>仓库 Settings → Pages 里 Custom domain 是否显示 DNS check 通过；</li>
  <li>证书签发需要一点时间，刚绑定时 HTTPS 报证书错误属正常，等几分钟。</li>
</ul>

<h2 id="theme">主题切换不记忆</h2>
<p>选择存在浏览器 <code>localStorage</code> 里，清除站点数据或换浏览器后会回到跟随系统。这是预期行为。</p>

<h2 id="license">可以商用 / 改成别的样子吗</h2>
<p>模板代码以 MIT 协议发布，可以自由修改和商用，只要保留 <code>LICENSE</code> 里的原版权声明。注意原项目的名称、标识与其站点内容不属于授权范围，本骨架已经全部替换成通用占位内容。</p>
`,
    },
  },
};
