# 个人研究图鉴 · 维护说明

这是一个静态的 Jekyll 站点，现行版不使用旧 academicpages 的布局、字体 CDN 或前端依赖。默认读中文，无脚本也可读完所有页面、图注和文献。JavaScript 仅用于夜读、中英切换、书目筛选与图版标尺。

## 修改哪里

| 路由 | 来源 | 用途 |
|---|---|---|
| `/` | `_atlas/frontispiece.html` | 扉页、分卷目录和个人介绍 |
| `/research/` | `_atlas/research.html` | 两卷研究方向、观测量、示意图与出处 |
| `/year-archive/` | `_atlas/notes.html` | 基于公开概念重写的读图札记 |
| `/publications/` | `_atlas/bibliography.html` | 依原作者署名的已发表文献选读，不是个人发表目录 |
| `/404.html` | `_atlas/not-found.html` | 当前版本未收录的地址 |

共同书页是 `_layouts/atlas.html`；图版在 `_includes/atlas/`，两页复用同一份 SVG。`atlas-assets/` 只有排版 CSS、交互 JS、矢量徽记与扉页藏书票。藏书票 `rei-bookplate.webp` 由旧站公开头像 `images/profile.png` 缩制，保留雾蓝发色与胭脂红细节，不作研究配图，也不加载整套旧图库。中文是 HTML 正文，英文是相应元素的 `data-en`；本地搜索不发送查询，也没有全文抓取或数据同步任务。

## 本机审阅（不需要安装 Ruby 包）

```sh
python3 -I scripts/atlas.py preview --port 4173
```

打开 `http://127.0.0.1:4173/`。预览器只在回环地址提供**当次生成的独立目录**，不会把源码目录当作网站。改完文件后重启预览。若需保存一份可独立托管的静态样张，运行 `python3 -I scripts/atlas.py build /path/to/new-empty-directory`；已有内容的目录不会被覆盖。

## 正式构建与检查

在具备仓库 Gemfile 依赖的环境中使用下列命令；构建和审查本身均不会部署：

```sh
JEKYLL_ENV=production bundle exec jekyll build --destination _site
python3 -I scripts/atlas.py audit _site
```

`_config.yml` 默认排除文件，仅开放当前版页面、布局和四项静态资源；旧页面、旧图、附件、文章、示例 collection 不属于新版。检查器要求实际产物与公开路径清单匹配，并检查站内链接、图版锚点、站点地图和订阅条目。任何意外的输出都应阻止上线。预览器复用相同的布局、图版和页面，但不运行 Jekyll 插件，不能代替发布前对正式 `_site` 的审查。

## 编辑界线

- 先确认期刊或正式会议出版记录，再描述研究对象、所做工作的类型及可公开的问题。文献署名与网站作者分开。
- 新图使用定义、几何关系或原理论证，不使用研究中的数据点、拟合、超参数、未公开装置细节或内部文档截图。
- 不把研究目录、草稿或原始附件放进公开仓库；隐藏链接并不等于撤回文件。改版不改变既有 Git 历史、公开源码、外部缓存或既往部署。
- 新增路由或资源须同步更新 Jekyll 配置、检查器白名单和本说明。发布前重新检查两种语言、夜读、移动布局和可直接访问的路径。
