import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  // 项目型 GitHub Pages 地址为 /仓库名/，本地开发同样使用该基路径。
  base: '/learning-notes/',
  title: '知行笔记',
  titleTemplate: ':title · 知行笔记',
  description: '持续整理 Python、前端开发与工程工具学习笔记',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#5b63e8' }],
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }]
  ],
  markdown: {
    lineNumbers: true
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '知行笔记',
    nav: [
      { text: '首页', link: '/' },
      { text: '学习指南', link: '/guide/' },
      {
        text: '技术笔记',
        items: [
          { text: 'Python', link: '/python/' },
          { text: '前端开发', link: '/frontend/' },
          { text: '工程工具', link: '/tools/' }
        ]
      },
      { text: '关于', link: '/about' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '学习指南',
          items: [
            { text: '开始阅读', link: '/guide/' },
            { text: '笔记写作规范', link: '/guide/writing' }
          ]
        }
      ],
      '/python/': [
        {
          text: 'Python 学习',
          items: [
            { text: 'Python 概览', link: '/python/' },
            { text: '数据结构', link: '/python/data-structures' }
          ]
        }
      ],
      '/frontend/': [
        {
          text: '前端开发',
          items: [
            { text: '前端学习路线', link: '/frontend/' },
            { text: 'VitePress 入门', link: '/frontend/vitepress' }
          ]
        }
      ],
      '/tools/': [
        {
          text: '工程工具',
          items: [
            { text: '工具概览', link: '/tools/' },
            { text: 'Git 常用工作流', link: '/tools/git' }
          ]
        }
      ]
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    },
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    langMenuLabel: '切换语言',
    footer: {
      message: '内容仅用于个人学习与知识沉淀',
      copyright: 'Copyright © 2026 知行笔记'
    },
    socialLinks: []
  }
})
