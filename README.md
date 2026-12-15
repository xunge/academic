# Academic Studio · 姜训智个人学术主页

双语、多页面、静态学术主页。Node.js 原生构建，不需要 npm install、后端、数据库或第三方 CDN。GitHub Pages 自动部署。默认域名 https://academic.xungejiang.com ，原博客保持 https://xunge.github.io/ 。

## 本地运行

需要 Node.js 20 或更新版本（推荐 22）。在本项目目录执行：

```bash
npm test            # 构建并检查链接、论文条目、站点地图
npm run dev         # 生成 dist/，启动 http://localhost:4321/
```

修改数据后重启预览服务即可看到更新（没有热重载）。`npm run build` 单独生成静态页面；`dist/` 可用于任何静态托管。中英文各有独立 URL，切换语言保持当前栏目；所有内部路径均为相对路径，支持 GitHub 项目子路径和自定义域名。

## 部署到 GitHub Pages（不改原博客）

1. 在 https://github.com/new 创建 `xunge/academic` 公共仓库。不要初始化 README、license 或 .gitignore，以免产生不必要的合并。
2. 在仓库 Settings → Pages → Build and deployment，Source 选择 **GitHub Actions**。本项目 `.github/workflows/deploy.yml` 自动执行构建、测试和部署。
3. 在源码根目录执行：

```bash
git init -b main
git add .
git commit -m "Initialize academic homepage"
git remote add origin https://github.com/xunge/academic.git
git push -u origin main
```

若已完成 push 但 workflow 失败（例如尚未启用 Pages），配置好 Pages 后在 Actions 页面重新运行。默认项目地址一般为 https://xunge.github.io/academic/ ；如果用户站点使用了自定义域名，则可能继承其域名。以 Pages 显示地址为准。

4. 建议先在个人账号 Settings → Pages 验证 `xungejiang.com` 的所有权（按页面要求添加 TXT，保留验证记录）。详见 https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages 。
5. **新仓库** Settings → Pages → Custom domain 填 `academic.xungejiang.com` 并保存。
6. 在域名 DNS 管理处新增一条记录：类型 CNAME；主机名 `academic`；目标 `xunge.github.io`；TTL 默认。Cloudflare 用户初始设置 DNS only，不要开启代理。不要删除、改动根域、博客或其他子域的已有记录。不要用 URL 或仓库路径作为 CNAME 目标，不要用通配符记录。
7. 检查：`dig +short academic.xungejiang.com CNAME` 应显示 `xunge.github.io.`。在新仓库 Pages 等待 DNS 检查及证书就绪后，启用 Enforce HTTPS。
8. 访问 https://academic.xungejiang.com/ 及 https://academic.xungejiang.com/zh/ 。实际域名、仓库权限和 DNS 未由本项目修改；完成上述操作后才会公开上线。

GitHub Actions 部署不需要在源码添加 CNAME 文件；以 Pages 设置为准。更换域名时同步修改 `data/site.json` 的 `siteUrl`，以更新 canonical、sitemap、robots 等元数据。

官方说明：https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

## 内容维护

| 文件 | 用途 |
|---|---|
| data/site.json | 个人介绍、联系方式、头像、教育经历、任职、动态、招生开关 |
| data/publications.json | 论文元数据、作者、DOI、分类、PDF、代码、首页展示开关 |
| data/research.json | 四个研究方向及中英文描述 |
| data/projects.json | 科研项目及开源工具 |
| data/teaching.json | 课程、学时、教学资料 |
| public/assets/ | 头像、PDF、图片等静态资源 |
| src/style.css | 视觉样式、响应式、深色主题 |
| src/client.js | 交互逻辑 |
| scripts/build.mjs | HTML 页面渲染、BibTeX、站点地图 |

### 上线前核对

- `site.json` 的个人信息依据现有资料预填，请核实任职、研究方向和教育信息。工作邮箱、Google Scholar 链接、CV PDF 未知，默认不显示。不要填私人联系方式。
- 头像是原创 XJ 字母占位图，不是真人照片。把自己的头像放在 `public/assets/profile.jpg` 并设置 `avatar` 为 `assets/profile.jpg`。
- 如需上传 CV，把 PDF 放到 `public/assets/cv.pdf`，设置 `cv` 为 `assets/cv.pdf`。
- 新增 Google Scholar 可在 `links` 对象中写入真实的个人主页 URL。
- 当前 9 条论文来自 DBLP 作者页 https://dblp.org/pid/296/6930.html ，DOI 来自对应条目；不是完整论文清单，出版年份按正式卷期。请逐条核对姓名、排序及缺失成果。选用第一作者的 UDA 和 HAformer 作为首页代表性论文。
- 论文源数据是 JSON，自动生成 `dist/publications.bib` 并支持单篇 BibTeX 复制。新增论文可复制 `data/publications.json` 中的条目、填写唯一 id、year、title、authors、venue、volume、pages、doi、category (`binary`/`software`/`ai`)、type (`journal`/`conference`)、selected（布尔值）、pdf/code（可空）。PDF 仅上传你有权公开的版本。
- 在 `data/site.json` 的 `news` 添加形如 `{"date":"2026-12","text":{"en":"English text","zh":"中文内容"}}` 的条目。招生开关默认关闭，正式确认招生资格后设置 `recruitment.enabled` 为 true，并填写两种语言的正文。
- 未公开研究未写入源码。`visible:false` 可隐藏项目页面条目，但公共仓库的 JSON 依然公开，请不要将未获公开许可的资料放入仓库。
- 教学页面依据课程方案预填，并不表示已经实际开课；可调整或删除课程，上传自己有权公开的资料。

后续更新：

```bash
npm test
git add .
git commit -m "Update academic profile"
git push
```

自动部署。浏览器端仅使用 localStorage 保存颜色主题，不加载第三方跟踪脚本。
