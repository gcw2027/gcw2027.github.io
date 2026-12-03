# GCW 2027 网站维护指南

适用于 GCW2027 V27 及其后续基于同一模板的版本。网站采用 HTML + CSS + JavaScript，无需安装 npm、插件、数据库或编译工具。推荐先在 Mac 本地修改和预览，确认后再统一发布到 GitHub Pages。

## 1. 第一次打开网站（完全离线）

1. 解压 `GCW2027-V27.zip`，得到 `GCW2027-website-v27` 文件夹。
2. 在 Finder 中双击文件夹内的 `index.html`，即可用默认浏览器打开英文首页。
3. 点击导航栏的「中文 / EN」切换语言；也可以在本地地址末尾加 `?lang=zh` 打开中文版。

也可在 Mac 的 Terminal（终端）中运行：

```bash
cd ~/Downloads/GCW2027-website-v27
bash preview.sh --offline
```

以上路径假设网站解压在 Downloads 中。若放在其他目录，可在终端输入 `cd `（末尾留一个空格），将实际网站文件夹拖进终端，再按回车。

离线方式不需要 GitHub、Python 或 Node.js。网站正文、照片、首页背景、字形和现有本地文档均可离线读取；外部网页、酒店链接和未下载的校园地图需要联网。

## 2. 推荐的本地调试方式

如果 Mac 已安装 Python 3，建议使用本地 HTTP 服务，效果更接近 GitHub Pages。

```bash
cd ~/Downloads/GCW2027-website-v27
python3 --version
bash preview.sh
```

终端显示预览地址后，在 Safari 或 Chrome 打开：

- 英文首页：http://127.0.0.1:8000/index.html
- 中文首页：http://127.0.0.1:8000/index.html?lang=zh

保持该终端窗口运行，另用文本编辑器修改网站文件。每次保存后刷新浏览器（`Command + R`），不用重启服务。修改图片或 CSS 后仍看到旧效果，可用 Chrome 的 `Command + Shift + R` 强制刷新；Safari 可用 `Option + Command + R` 从源重新载入。

端口 8000 被占用时，可以改用：

```bash
bash preview.sh 8080
```

此时访问 `http://127.0.0.1:8080/`。结束调试时，在运行服务的终端按 `Control + C`。本地服务仅绑定 `127.0.0.1`，不向 GitHub 上传文件。

如果没有 Python 3，继续用第一节的离线方法即可。

## 3. 网站文件结构

```text
GCW2027-website-v27/
├── index.html                 # 首页
├── speakers.html              # 报告嘉宾
├── program.html               # 会议日程
├── authors.html               # 参会邀请及投稿
├── venue.html                 # 交通与会场
├── organization.html          # 组织机构
├── resources.html             # 会议资料、往届会议
├── registration.html          # 注册页面文件保留，目前栏目关闭
├── config.js                  # 英文内容及公共设置（主要修改）
├── config-zh.js               # 中文内容（主要修改）
├── style.css                  # 字体、排版、背景及水印
├── site.js                    # 网页生成、语言切换、飞机尾迹
├── assets/
│   ├── speakers/              # 报告嘉宾照片
│   ├── organizers/            # 组织委员会照片
│   ├── documents/             # PDF、Word、地图及后续海报
│   ├── logos/                 # 学校校徽及后续赞助单位标志
│   └── watermarks/            # 首页插画、正文水印及连笔字
├── preview.sh                 # 本地预览
├── publish.sh                 # 手动确认后发布至 GitHub
├── download-campus-map.sh     # 可选：下载官方校园地图
├── .nojekyll                  # GitHub Pages 静态发布设置，保留
├── .gitignore                 # Git 忽略规则
├── AGENTS.md                  # AI 辅助维护说明
└── README.md                  # 本指南
```

日常更新会议内容，通常只需要编辑 `config.js`、`config-zh.js` 和 `assets/`，不需要逐个修改 HTML 页面。HTML 文件提供页面骨架，`site.js` 根据配置生成内容。

可以使用 VS Code（推荐但不是必须）或任意纯文本编辑器。Mac 自带的 TextEdit 需要使用纯文本模式，不要将 `.js` 文件保存为富文本或 `.txt` 文件。

## 4. 如何修改中英文内容

### 4.1 配置文件对应关系

- `config.js`：英文内容、公共设置、栏目开关。
- `config-zh.js`：中文内容，覆盖英文配置中同名的字段。未覆盖的字段继承英文配置。

中文配置中的数组或对象（例如 `speakers`、`programme`、`callForPapers`）整体覆盖英文同名字段，不能只写其中一条新增记录来实现追加。`labels` 和 `pageLabels` 例外，代码会按键合并。

凡涉及会议事实的修改，建议两份文件同时更新，避免语言切换后出现不同日期、不同人员或不一致的会议安排。

| 修改内容 | 查找的配置字段 |
| --- | --- |
| 首页会议名称、日期、地点 | `title`、`edition`、`date`、`venue`、`location`、`host` |
| 首页会议介绍 | `about`（每个字符串对应一个段落） |
| 首页研究方向 | `topicsIntro`、`topics` |
| 会议动态 | `announcements` |
| 重要日期 | `dates` |
| 技术赞助单位 | `sponsors` |
| 报告嘉宾 | `speakerGroups`、`speakers` |
| 两天会议日程 | `programme`、`programmeNote` |
| 参会邀请及研究方向 | `callForPapers.description`、`callForPapers.topicsIntro`、`callForPapers.topics` |
| 投稿要求、投稿链接 | `submission` |
| 组织委员会 | `committees` |
| 主办单位 | `host`、`hostDetails` |
| 交通、酒店及地图 | `venueDetails`、`travel` |
| 会议资料及海报链接 | `resources` |
| 往届会议与报道 | `previous` |
| 联系邮箱、页脚人员 | `email`、`footerRoles` |

### 4.2 修改时注意 JavaScript 语法

在编辑器中搜索字段名（Mac：`Command + F`），只修改相应内容。

例如，在 `config-zh.js` 中，重要日期可以写成：

```js
{
  "label": "长摘要截止日期",
  "date": "待公布"
}
```

上面是 `dates` 数组中的一条记录，不是独立的完整配置文件。修改时保留原有数组、对象结构和其他记录。

- 使用英文半角双引号 `"` 包围字符串，不要用中文弯引号替代语法引号。
- 数组成员、对象字段之间用英文逗号分隔。
- 文本内若需要英文双引号，可写成 `\"`。
- 不要把文件开头的 `window.CONFERENCE` 或 `window.CONFERENCE_ZH` 删除。
- 保持 UTF-8 编码。

如会议日期有变，除首页 `date` 外，还须同步检查 `startDate`（公共字段）、`about`、`announcements`、`dates`、`programme` 和下载用的 Word 日程文件。网页与 Word 文件不会自动相互更新。

## 5. 常用修改示例

下列代码均为相应配置项的局部示例，插入或替换对应字段即可，不要覆盖整个配置文件。

### 5.1 增加主旨报告或青年学者

将照片存入 `assets/speakers/`，例如 `speaker-example.webp`。建议使用英文文件名，不含空格。然后在英文 `speakers` 数组中新增一条：

```js
{
  "name": "Speaker Name",
  "affiliation": "University Name",
  "role": "Plenary Speakers",
  "title": "Talk Title",
  "photo": "assets/speakers/speaker-example.webp",
  "bio": "Speaker biography.",
  "abstract": "Talk abstract."
}
```

在中文 `speakers` 数组中增加对应记录：

```js
{
  "name": "报告人姓名",
  "affiliation": "所在单位",
  "role": "主旨报告嘉宾",
  "title": "报告题目",
  "photo": "assets/speakers/speaker-example.webp",
  "bio": "个人简介。",
  "abstract": "报告摘要。"
}
```

`role` 必须与对应语言的 `speakerGroups` 一致：

| English | 中文 |
| --- | --- |
| `Plenary Speakers` | `主旨报告嘉宾` |
| `Young Speakers` | `青年学者报告嘉宾` |

`title` 是报告题目；`bio` 和 `abstract` 可以省略，确认后再补。`website` 可填写个人主页链接。已有正式名单后，删除相应组别的 TBD / 待公布占位记录。照片目前统一按 88 × 108 CSS 像素显示并裁切，不必把原图缩成这个尺寸，建议使用清晰的竖版头像。

### 5.2 更新会议日程

V27 的日程按两天组织，`programme` 数组中的每一天有以下字段：

- `date`：当天日期标题。
- `plenaryRoom`、`plenaryChair`：主会场、主持人。
- `morning`：上午开幕、主旨报告、茶歇等。
- `tracks`：下午两个平行分会的名称、主题、会场、主持人。
- `afternoon`：下午各时间段、平行报告及共同活动。

例如，修改上午的某个主旨报告：

```js
{
  "time": "09:00–10:00",
  "title": "Plenary Talk 1",
  "speaker": "Speaker Name",
  "affiliation": "University Name",
  "talkTitle": "Talk Title"
}
```

下午同一时间段的两个分会报告放在同一个 `tracks` 数组中，顺序与当天分会定义一致：

```js
{
  "time": "14:00–14:30",
  "tracks": [
    {"id": "A01", "speaker": "TBD", "affiliation": "TBD", "talkTitle": "TBD"},
    {"id": "B01", "speaker": "TBD", "affiliation": "TBD", "talkTitle": "TBD"}
  ]
}
```

茶歇等共同活动沿用现有的 `time`、`title`、`description` 结构，不需要 `tracks`。第二天对应 C、D 两个分会。报告嘉宾名单和日程是两套独立数据，更新嘉宾后应同步填写日程。下载按钮指向 `assets/documents/GCW2027-tentative-programme.docx`，正式日程确定后也要更新该文件。

### 5.3 修改组织委员会

在两份配置文件的 `committees` 数组内找到相应分组的 `members`。每位成员格式为：

```js
{
  "name": "Name",
  "affiliation": "Committee Role",
  "photo": "assets/organizers/example.webp"
}
```

这里 `affiliation` 字段存放组织委员会职位（报告嘉宾的同名字段则存放所属单位）。姓名、职位、照片路径应作为一个整体调整，避免发生人像与姓名错配。

目前中英文均只保留组委会，Steering Committee / 指导委员会已删除。第 5 位 Apostolos Rikos 为 Volunteer & Awards Chair，第 6 位 Yiming Meng / 孟毅明为 Publicity Chair。页脚仅列两位 General Co-Chairs，独立由 `footerRoles` 控制。

### 5.4 增加技术赞助单位

在 `config.js` 的 `sponsors` 数组中增加英文名称，在 `config-zh.js` 的对应数组中增加中文名称。例如当前英文：

```js
"sponsors": [
  {"name": "IEEE Control Systems Society Shenzhen Chapter"},
  {"name": "IEEE Control Systems Society Guangzhou Chapter"}
],
```

中文：

```js
"sponsors": [
  {"name": "IEEE CSS 深圳分会"},
  {"name": "IEEE CSS 广州分会"}
],
```

若以后有获准使用的 Logo，可在同一记录中添加 `logo`（本地图片路径）及 `url`（官方网页地址）。当前采用纯文字排列。

### 5.5 更新海报、会议资料及往届报道

把确认后的 PDF、海报等放入 `assets/documents/`。在 `resources` 数组中找到相应条目的 `links`。

当前「查看会议海报」只显示不可点击的占位文字：

```js
{"label": "查看会议海报", "url": "", "placeholder": true}
```

待正式海报准备好后，例如将文件命名为 `GCW2027-poster.pdf`，再改成：

```js
{"label": "查看会议海报", "url": "assets/documents/GCW2027-poster.pdf"}
```

英文也要修改对应链接。不要提前公开未确认的海报。

往届会议在 `previous` 数组中维护，每届可包含 `year`、`title`、`location` 及多条 `links`；同一届的不同报道归在同一条会议记录下。当前微信报道尚未按届次核实，因此单独保留。

### 5.6 更新研究方向、投稿及栏目开关

研究方向同时出现在首页 `topics` 和参会邀请 `callForPapers.topics`。若增减研究方向，两个位置及两种语言共四处均须同步更新。

`submission.description`、`submission.instructions`、`submission.links` 用于填写长摘要要求、格式、截止日期和正式投稿链接。投稿链接确认后，可以使用 `{"label": "提交长摘要", "url": "实际网址"}` 的格式添加。

`config.js` 中的 `sections` 控制栏目是否出现。例如：

```js
"registration": false,
"sponsors": true,
```

`registration.html` 文件目前仍在，但注册栏目不显示在导航中。不要误以为关闭栏目是访问控制：公开发布后，仓库内的文件仍可能被访问。正式启用注册功能前，需要先补全相应注册配置及中英文内容。

`homeSections` 控制首页优先显示的栏目及顺序；首页默认的其他已启用栏目仍会由 `site.js` 补充。一般不必修改 `layout: "pages"` 或 `preset`。

## 6. 修改视觉效果（非必要）

所有现有视觉设计均可离线使用。若仅维护会议内容，请不要改动 `style.css` 或 `site.js`。

### 正文水印

在 `style.css` 搜索 `--watermark-opacity`。V27 当前桌面端与手机端不透明度均为 14%。

```css
--watermark-opacity: .14;
--watermark-width: min(94vw, 1440px);
--watermark-position: center 58%;
```

数值越小，水印越淡。手机端 `@media (max-width: 850px)` 内另有覆盖设置；如需统一修改，应同时调整。正文背景文件为 `assets/watermarks/wm-gba-control-panorama.webp`。

### 首页背景与连笔标题

- `hero-guangzhou-spring.webp`：浅青灰色水墨首页背景。
- `title-control-en.png`：英文连笔 Control。
- `title-control-zh.png`：中文连笔「控制」。

以上均位于 `assets/watermarks/`。旧版 SVG 字形文件保留，但当前标题使用 PNG。

标题文本仍由配置文件 `title` 控制；`site.js` 的 `homeTitle()` 将其中的 `Control` / `控制` 替换为相应图片，并保留可访问的文字。`drawFlightTrail()` 根据窗口尺寸和字形位置绘制 SVG 飞机尾迹。因此，更换背景的构图、飞行器位置或连笔字图像尺寸时，可能需要同步调整该函数及 CSS。中文与英文排版可分别查找 `.page-home.lang-zh` 和 `.page-home.lang-en`，避免无意改变另一种语言。

正文两端对齐在 `style.css` 末尾的 V25 样式段控制，标题、表格和人员卡片不受该段影响。

### 校园地图

V27 压缩包尚未包含本地校园地图。联网时运行：

```bash
bash download-campus-map.sh
```

脚本会从配置所用的官方校园地图图片地址下载 JPEG 文件，保存到 `assets/documents/campus-map.jpg`。之后可离线查看。也可自行下载同一官方地图并以该文件名保存。如下载地址失效，使用学校官网的最新地图，并同步更新两份配置中的 `venueDetails`。

## 7. 每次修改后的检查流程

建议按以下顺序执行：

1. 修改英文配置、中文配置及所需图片或文档，保存。
2. 打开本地预览，分别检查中文和英文首页，以及本次涉及的页面。
3. 检查姓名与照片对应、日期与日程一致、研究方向一致、图片是否显示、下载和内部链接是否正常。
4. 缩窄浏览器窗口模拟手机，特别检查首页连笔标题、飞机尾迹和日程表的横向滚动。
5. 检查浏览器 Console 是否有错误，Network 中本地资源是否出现 404；离线时第三方资源不可访问不一定是代码错误。
6. 若已安装 Node.js，可运行语法检查：

```bash
node --check config.js
node --check config-zh.js
node --check site.js
```

无输出通常表示语法检查通过，但仍需看实际页面。Node.js 不是网站运行所需依赖。

Chrome 在 Mac 上可按 `Option + Command + J` 打开 Console。Safari 可在设置的「高级」中启用网页开发者功能，再打开 Web Inspector。若页面突然空白，优先检查刚修改的配置文件是否有漏写引号、逗号、括号的问题。若图片不显示，检查路径、扩展名、文件名大小写；GitHub Pages 的路径区分大小写，即使 Mac 本地能正常显示也要检查。

若英文正确而中文没有更新，检查 `config-zh.js` 中对应字段是否覆盖了英文数据。若刷新无效，确认编辑的是浏览器当前访问的那个文件夹，而非上一版本的解压目录。

### 备份

建议在每次较大修改前复制一份完整网站文件夹，或者在专用 Git 仓库中进行本地版本管理。切勿只备份 HTML：配置、CSS、JS、图片同样是网站的一部分。

## 8. 确认无误后发布到 GitHub Pages（可选）

本地修改和预览不要求连接 GitHub。以下操作仅在准备正式公开时进行，需要联网和 GitHub 账号。

### 8.1 第一次发布

在 GitHub 创建一个专用公开仓库，例如 `gcw2027`。建议创建空仓库，不预先初始化 README。进入本地网站目录（不是其上一级目录）：

```bash
cd ~/Downloads/GCW2027-website-v27
git --version
git init -b main
git remote add origin https://github.com/YOUR-USERNAME/gcw2027.git
```

将 `YOUR-USERNAME` 换成真实用户名或组织名。若 Git 尚未配置提交身份，可按提示配置姓名和邮箱；认证使用你自己的 GitHub 登录方式，不要把 token 或密码写进网站文件。

执行发布脚本：

```bash
bash publish.sh "Initial GCW 2027 website"
```

脚本会检查是否处于 Git 仓库、是否配置 `origin`、分支是否为 `main`、`demoMode` 是否关闭；如果安装了 Node.js，也会检查三份 JS 文件的语法。随后列出所有改动并请求确认。输入 `y` 才会暂存、提交及推送全部改动；直接回车或输入 `n` 会取消。

在 GitHub 仓库中进入 Settings → Pages，在 Build and deployment 选择 Deploy from a branch，设置 `main` 分支及 `/ (root)`，保存。部署成功后，网站通常位于：

```text
https://YOUR-USERNAME.github.io/gcw2027/
```

以 GitHub Pages 页面实际显示的地址为准。通过 Actions / Pages 查看部署结果。若仓库还未部署，不需要在每次本地修改时重复上述步骤。

### 8.2 后续更新

如果网站已关联 GitHub，保留原目录中的 `.git`，不必再次 `git init` 或 `git remote add`。将修改好的文件保存到该仓库目录，完成本地测试后：

```bash
git status --short
git diff
bash publish.sh "Update conference programme and speakers"
```

确认后，脚本将变更推送到 `origin/main`。发布脚本使用 `git add -A`，会包含所有未忽略的新增、修改和删除文件，因此发布前应仔细核对 `git status`。若远程有其他人提交的修改，请先协调并同步，不要直接强制推送。

如果之后从 ChatGPT 获得新的 ZIP 版本，不要覆盖现有 `.git` 目录；先解压到独立文件夹，比较新旧配置，保留你自己的最新会议内容，再将需要更新的文件复制进网站仓库。

### 8.3 发布前最后核对

- 确认会议日期、嘉宾、投稿方式和技术赞助单位均已获得必要确认。
- 检查学校校徽使用权限（现有白色校徽源自提供的截图，后续可换为正式高清资源）、嘉宾照片及往届会议手册的公开许可。2026 手册可能包含历史联系信息，未经批准不要公开。
- 删除不准备对外发布的草稿、内部安排、私人数据和凭据。公开仓库中的文件即使没有网页入口，也可能被访问。
- 检查 GitHub Pages 正式地址的中英文页面，而不只是本地预览。

## 9. 日常维护最简流程

```text
修改 config.js + config-zh.js（及所需 assets）
                 ↓
保存，刷新本地网页，检查中英文及手机布局
                 ↓
确认无误，备份或提交 Git 版本
                 ↓
需要公开时再运行 bash publish.sh "Update description"
```

本指南根据 V27 实际配置、样式和脚本编写。当前仅更新 README，不改动网站的其他文件；没有执行 GitHub 发布。
