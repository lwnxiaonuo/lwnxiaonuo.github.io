import { defineConfig } from 'vitepress'

// 站点配置：https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'zh-CN',
  title: '倔犟小诺的个人站',
  description: '倔犟小诺的技术自留地：记录技术干货、项目复盘与思考',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['meta', { name: 'theme-color', content: '#3b82f6' }],
    ['meta', { name: 'og:type', content: 'website' }]
  ],

  themeConfig: {
    // 顶部导航
    nav: [
      { text: '首页', link: '/' },
      { text: '干货文章', link: '/interview/' },
      {
        text: '分类',
        items: [
          { text: '面试八股', link: '/interview/' },
          { text: 'AI Agent 实战', link: '/ai/' },
          { text: '项目复盘', link: '/projects/' },
          { text: '踩坑实录', link: '/pitfalls/' },
          { text: '随想心得', link: '/thinking/' }
        ]
      },
      { text: '关于我', link: '/about' }
    ],

    // 侧边栏：每个栏目一组
    sidebar: {
      '/interview/': [
        {
          text: '面试八股',
          items: [
            { text: '栏目介绍', link: '/interview/' },
            { text: 'Java 基础高频考点', link: '/interview/java-basic' },
            { text: 'MySQL 索引与事务', link: '/interview/mysql' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI Agent 实战',
          items: [
            { text: '栏目介绍', link: '/ai/' },
            { text: '从零理解 MCP 协议', link: '/ai/mcp' }
          ]
        }
      ],
      '/projects/': [
        {
          text: '项目复盘',
          items: [
            { text: '栏目介绍', link: '/projects/' },
            { text: '百万级数据报表优化', link: '/projects/report-optimize' }
          ]
        }
      ],
      '/pitfalls/': [
        {
          text: '踩坑实录',
          items: [
            { text: '栏目介绍', link: '/pitfalls/' },
            { text: 'MySQL 字段截断排查', link: '/pitfalls/mysql-truncate' }
          ]
        }
      ],
      '/thinking/': [
        {
          text: '随想心得',
          items: [
            { text: '栏目介绍', link: '/thinking/' },
            { text: '为什么我开始写博客', link: '/thinking/why-blog' }
          ]
        }
      ]
    },

    // 本地搜索（无需后端、免费）
    search: {
      provider: 'local',
      options: {
        hotKeys: ['ctrl+k', 'cmd+k'],
        placeholder: '搜索文章、干货…'
      }
    },

    // 大纲
    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    // 社交链接 —— 把链接换成你自己的
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lwnxiaonuo' }
    ],

    // 页脚
    footer: {
      message: '用 Markdown 写作 · 用 VitePress 生成 · 记录有价值的每一件事',
      copyright: 'Copyright © 2026 倔犟小诺'
    },

    // 上下篇
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  }
})
