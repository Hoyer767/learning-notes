# VitePress 入门

VitePress 是基于 Vite 与 Vue 的静态站点生成器，以 Markdown 为内容源，构建后输出可以独立托管的静态文件。

## 三条核心命令

```bash
npm run docs:dev      # 本地开发与热更新
npm run docs:build    # 生成生产静态文件
npm run docs:preview  # 本地预览构建结果
```

## 文件路由

Markdown 文件路径会成为页面路径：

| 源文件 | 页面地址 |
|---|---|
| `docs/index.md` | `/` |
| `docs/python/index.md` | `/python/` |
| `docs/tools/git.md` | `/tools/git` |

## 配置入口

全站配置位于 `docs/.vitepress/config.ts`，常用字段包括：

```ts
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '我的笔记',
  themeConfig: {
    nav: [{ text: '首页', link: '/' }],
    sidebar: []
  }
})
```

## 添加文章流程

1. 在合适分类目录创建 `.md` 文件；
2. 写入一级标题和正文；
3. 将页面加入对应侧边栏；
4. 本地点击链接检查；
5. 执行构建，及时发现无效链接或语法问题。

