# 知行笔记：GitHub Pages 自动部署工程

[![Build and deploy](https://github.com/Hoyer767/learning-notes/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Hoyer767/learning-notes/actions/workflows/deploy-pages.yml)

项目将 VitePress 学习笔记与 GitHub Actions CI/CD 流水线集成。每次向 `main` 分支推送代码后，GitHub 自动完成检出源码、配置 Node.js、恢复缓存、锁定依赖安装、生产构建、产物上传和 GitHub Pages 发布。

- 源码仓库：<https://github.com/Hoyer767/learning-notes>
- 部署地址：<https://hoyer767.github.io/learning-notes/>
- 流水线：<https://github.com/Hoyer767/learning-notes/actions>

## 流水线结构

```text
push main / 手动触发
          ↓
checkout → Node 22 → cache → npm ci → VitePress build
                                          ↓
                                  upload Pages artifact
                                          ↓
                                   deploy-pages
                                          ↓
                     https://hoyer767.github.io/learning-notes/
```

Pull Request 也会执行安装和构建，用于合并前验证，但不会覆盖线上站点。

## 一、首次推送

本项目已经包含项目三的站点源码和部署配置。请推送 `F:\A_3\Program4`，不需要再单独推送 `Program3`。

```powershell
cd F:\A_3\Program4
git init
git branch -M main
git add .
git commit -m "feat: add VitePress site and Pages deployment"
git remote add origin https://github.com/Hoyer767/learning-notes.git
git push -u origin main
```

首次 HTTPS 推送时，GitHub 可能要求通过浏览器登录。不要在 Git 密码框中输入 GitHub 账号密码；按 Git Credential Manager 提示完成浏览器授权即可。

如果已经存在 `origin`：

```powershell
git remote set-url origin https://github.com/Hoyer767/learning-notes.git
```

## 二、启用 GitHub Pages

推送后打开仓库：

```text
Settings → Pages → Build and deployment → Source
```

选择：

```text
GitHub Actions
```

无需创建 `gh-pages` 分支，无需配置 Personal Access Token，也无需添加仓库 Secret。工作流使用 GitHub 自动生成的短期 `GITHUB_TOKEN` 和 OIDC 身份完成发布。

若 Pages 页面已自动显示“Your site is live”，说明首个工作流已经完成配置，无需重复修改。

## 三、查看流水线

进入仓库顶部 **Actions**，选择 **Build and deploy VitePress to GitHub Pages**。

一次正常的 push 流水线包含：

1. `Build site`：检出、Node.js、缓存、`npm ci`、VitePress 构建、上传产物；
2. `Deploy to Pages`：将产物发布到 `github-pages` 环境。

绿色对勾表示成功。进入 `Deploy to Pages` 任务可看到最终 `page_url`。

也可以在 Actions 页点击 **Run workflow** 手动重跑。只有仓库 `main` 分支上的工作流文件提供手动按钮。

## 四、验证自动触发

修改任意笔记，例如 `docs/about.md`，然后提交：

```powershell
git add docs/about.md
git commit -m "docs: update about page"
git push
```

打开 <https://github.com/Hoyer767/learning-notes/actions>，应出现对应提交的最新运行记录。等待两个 Job 均变为绿色后访问：

```text
https://hoyer767.github.io/learning-notes/
```

GitHub Pages 和浏览器缓存可能使内容延迟几十秒显示，可强制刷新页面。

## 五、本地验证

要求 Node.js 22+、npm 10+：

```powershell
cd F:\A_3\Program4
npm ci
npm run docs:build
npm run docs:preview
```

由于站点部署在仓库子路径，本地访问地址为：

```text
http://localhost:4173/learning-notes/
```

开发模式：

```powershell
npm run docs:dev
```

默认访问 `http://localhost:5173/learning-notes/`，以终端输出为准。

## 六、配置说明

### GitHub Pages 子路径

仓库名是 `learning-notes`，线上地址包含同名路径，因此 `docs/.vitepress/config.ts` 配置：

```ts
base: '/learning-notes/'
```

如果以后把仓库改名，必须同步修改此值；如果改用 `Hoyer767.github.io` 用户主页仓库，则应改为 `/`。

### 工作流触发器

| 事件 | 构建 | 部署 |
|---|---|---|
| push 到 `main` | 是 | 是 |
| 针对 `main` 的 Pull Request | 是 | 否 |
| Actions 手动触发 | 是 | 是 |
| 其他分支普通 push | 否 | 否 |

### 工作流权限

- `contents: read`：读取仓库源码；
- `pages: write`：发布 Pages；
- `id-token: write`：通过 OIDC 验证部署身份。

这些是 GitHub Pages 官方工作流所需权限，不包含源码写入权限。

## 七、常见故障

### Actions 没有运行

- 确认提交已推送到 `main`；
- 确认 `.github/workflows/deploy-pages.yml` 已在 GitHub 仓库中；
- 打开仓库 Actions 页，确认 Actions 没有被禁用。

### Deploy 报 Pages 未配置

进入 `Settings → Pages`，将 Source 设为 `GitHub Actions`，再到 Actions 手动重跑。

### 网站打开是 404 或样式丢失

- 确认地址包含 `/learning-notes/`；
- 确认 VitePress `base` 是 `/learning-notes/`；
- 检查 Build 和 Deploy 两个 Job 都是绿色。

### `npm ci` 失败

`package.json` 与 `package-lock.json` 必须同步。先在本地执行 `npm install` 更新锁文件，构建成功后再提交两个文件。

### 工作流无权部署

检查仓库 `Settings → Actions → General → Workflow permissions`。本工作流已经声明 Pages 所需权限；若组织策略覆盖仓库设置，需要由管理员允许 Pages 部署。

## 八、安全说明

- 本项目不需要密钥和自定义 Secret；
- 不要提交 `.env`、Token、SSH 私钥或云服务凭据；
- 不要把长期 Personal Access Token 写进 YAML；
- Pages 是公开网站，提交到 `docs` 的内容都会公开展示。

## 项目结构

```text
Program4/
├─ .github/workflows/deploy-pages.yml  # 完整 CI/CD 流水线
├─ docs/                               # 项目三 VitePress 源码
├─ package.json                        # 构建脚本与依赖
├─ package-lock.json                   # 锁定依赖
├─ README.md                           # DevOps 操作说明
└─ project-docs/                       # 需求、架构和测试报告
```

