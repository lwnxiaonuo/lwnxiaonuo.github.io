<script setup lang="ts">
const categories = [
  {
    title: '面试八股',
    desc: 'Java 基础、数据库、框架原理，把高频考点讲清楚',
    link: '/interview/',
    icon: 'book',
    color: '#3b82f6'
  },
  {
    title: 'AI Agent 实战',
    desc: 'MCP、RAG、ReAct，从概念到落地的动手记录',
    link: '/ai/',
    icon: 'cpu',
    color: '#8b5cf6'
  },
  {
    title: '项目复盘',
    desc: '真实项目里的架构决策、性能优化与踩过的坑',
    link: '/projects/',
    icon: 'layers',
    color: '#0ea5e9'
  },
  {
    title: '踩坑实录',
    desc: '那些排查到凌晨的问题，记录下来避免重蹈覆辙',
    link: '/pitfalls/',
    icon: 'wrench',
    color: '#f59e0b'
  },
  {
    title: '随想心得',
    desc: '技术之外的思考，关于成长、创作与生活方式',
    link: '/thinking/',
    icon: 'pen',
    color: '#ec4899'
  }
]

const recent = [
  { title: '从零理解 MCP 协议：AI Agent 的"通用插座"', date: '2026-12-10', link: '/ai/mcp', tag: 'AI Agent' },
  { title: '一次百万级数据报表的性能优化复盘', date: '2026-12-05', link: '/projects/report-optimize', tag: '项目复盘' },
  { title: 'Java 面试高频考点梳理', date: '2026-11-28', link: '/interview/java-basic', tag: '面试八股' },
  { title: 'MySQL 字段截断问题排查全过程', date: '2026-11-20', link: '/pitfalls/mysql-truncate', tag: '踩坑实录' }
]
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-inner">
        <div class="badge">技术干货 · 持续更新</div>
        <h1>你好，我是<span>倔犟小诺</span></h1>
        <p class="hero-sub">
          这里是我的技术自留地。把面试八股、AI Agent 实战、项目复盘和踩坑心得<br class="br-desktop" />
          都整理成能反复查阅的文章，也记录一个普通开发者的成长轨迹。
        </p>
        <div class="hero-actions">
          <a class="btn-primary" href="/interview/">开始阅读</a>
          <a class="btn-ghost" href="/about">关于我 →</a>
        </div>
        <div class="hero-stats">
          <div><strong>5</strong><span>内容栏目</span></div>
          <div><strong>∞</strong><span>持续更新</span></div>
          <div><strong>100%</strong><span>原创整理</span></div>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="orbit orbit-1"></div>
        <div class="orbit orbit-2"></div>
        <div class="core">
          <svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M12 3l2.4 5.2 5.6.7-4.1 3.9 1.1 5.6L12 15.6 7 18.4l1.1-5.6L4 8.9l5.6-.7L12 3z" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </section>

    <!-- 分类 -->
    <section class="section">
      <div class="section-head">
        <h2>按主题探索</h2>
        <p>想找什么，直接进对应栏目</p>
      </div>
      <div class="cards">
        <a v-for="c in categories" :key="c.title" class="card" :href="c.link">
          <div class="card-icon" :style="{ color: c.color }">
            <svg v-if="c.icon === 'book'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" stroke-linejoin="round"/><path d="M4 19a2 2 0 012-2h13" stroke-linecap="round"/></svg>
            <svg v-else-if="c.icon === 'cpu'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke-linecap="round"/></svg>
            <svg v-else-if="c.icon === 'layers'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l9 5-9 5-9-5 9-5z" stroke-linejoin="round"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5" stroke-linejoin="round"/></svg>
            <svg v-else-if="c.icon === 'wrench'" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 6a4 4 0 00-5 5L4 16l4 4 5-5a4 4 0 005-5l-3 3-3-3 2-4z" stroke-linejoin="round"/></svg>
            <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" stroke-linejoin="round"/></svg>
          </div>
          <h3>{{ c.title }}</h3>
          <p>{{ c.desc }}</p>
          <span class="card-link">进入栏目 <span>→</span></span>
        </a>
      </div>
    </section>

    <!-- 最近文章 -->
    <section class="section recent-section">
      <div class="section-head">
        <h2>最近更新</h2>
        <p>刚写好的，先看看这些</p>
      </div>
      <div class="recent-list">
        <a v-for="r in recent" :key="r.title" class="recent-item" :href="r.link">
          <span class="recent-tag">{{ r.tag }}</span>
          <span class="recent-title">{{ r.title }}</span>
          <time>{{ r.date }}</time>
          <span class="recent-arrow">→</span>
        </a>
      </div>
    </section>

    <!-- 关于 -->
    <section class="about-cta">
      <div>
        <h2>关于这个站，和我</h2>
        <p>为什么做这个站、我会在这里分享什么、怎么联系我——都在关于页面。</p>
      </div>
      <a class="btn-primary" href="/about">了解更多</a>
    </section>

    <footer class="home-footer">用好奇心写代码，用文字把经验留下来。</footer>
  </div>
</template>

<style scoped>
.home { max-width: 980px; margin: 0 auto; padding: 0 24px; }

.hero { display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 72px 0 64px; }
.hero-inner { flex: 1 1 auto; min-width: 0; }
.badge { display: inline-block; padding: 5px 14px; border-radius: 999px; font-size: 13px; font-weight: 500; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); margin-bottom: 22px; }
.hero h1 { font-size: 44px; line-height: 1.2; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 20px; }
.hero h1 span { color: var(--vp-c-brand-1); }
.hero-sub { font-size: 16px; line-height: 1.8; color: var(--vp-c-text-2); margin: 0 0 30px; }
.hero-actions { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
.btn-primary { display: inline-block; padding: 11px 24px; border-radius: 10px; font-size: 15px; font-weight: 500; text-decoration: none; color: #fff; background: var(--vp-c-brand-1); transition: opacity .2s, transform .2s; }
.btn-primary:hover { opacity: .88; transform: translateY(-1px); }
.btn-ghost { display: inline-block; padding: 11px 8px; font-size: 15px; font-weight: 500; text-decoration: none; color: var(--vp-c-text-1); border-bottom: 1px solid var(--vp-c-divider); }
.btn-ghost:hover { color: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); }
.hero-stats { display: flex; gap: 36px; margin-top: 40px; }
.hero-stats div { display: flex; flex-direction: column; }
.hero-stats strong { font-size: 24px; font-weight: 700; color: var(--vp-c-text-1); }
.hero-stats span { font-size: 13px; color: var(--vp-c-text-2); margin-top: 2px; }

.hero-art { position: relative; flex: 0 0 200px; height: 200px; display: grid; place-items: center; }
.orbit { position: absolute; border: 1px solid var(--vp-c-divider); border-radius: 50%; }
.orbit-1 { width: 200px; height: 200px; }
.orbit-2 { width: 140px; height: 140px; border-style: dashed; }
.core { width: 88px; height: 88px; border-radius: 50%; display: grid; place-items: center; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }

.section { padding: 40px 0; border-top: 1px solid var(--vp-c-divider); }
.section-head { margin-bottom: 26px; }
.section-head h2 { font-size: 26px; font-weight: 700; margin: 0 0 6px; }
.section-head p { font-size: 14px; color: var(--vp-c-text-2); margin: 0; }

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
.card { display: block; padding: 22px 20px; border-radius: 14px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); text-decoration: none; transition: border-color .2s, transform .2s; }
.card:hover { border-color: var(--vp-c-brand-1); transform: translateY(-3px); }
.card-icon { width: 44px; height: 44px; border-radius: 11px; display: grid; place-items: center; background: var(--vp-c-bg); margin-bottom: 16px; }
.card h3 { font-size: 16px; font-weight: 600; margin: 0 0 8px; color: var(--vp-c-text-1); }
.card p { font-size: 13px; line-height: 1.65; color: var(--vp-c-text-2); margin: 0 0 16px; min-height: 42px; }
.card-link { font-size: 13px; font-weight: 500; color: var(--vp-c-brand-1); }
.card-link span { transition: margin .2s; display: inline-block; }
.card:hover .card-link span { margin-left: 4px; }

.recent-list { border: 1px solid var(--vp-c-divider); border-radius: 14px; overflow: hidden; }
.recent-item { display: flex; align-items: center; gap: 16px; padding: 16px 20px; text-decoration: none; border-bottom: 1px solid var(--vp-c-divider); transition: background .2s; }
.recent-item:last-child { border-bottom: none; }
.recent-item:hover { background: var(--vp-c-bg-soft); }
.recent-tag { flex: 0 0 auto; font-size: 12px; padding: 3px 10px; border-radius: 6px; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.recent-title { flex: 1 1 auto; font-size: 15px; font-weight: 500; color: var(--vp-c-text-1); }
.recent-item time { flex: 0 0 auto; font-size: 13px; color: var(--vp-c-text-3); }
.recent-arrow { color: var(--vp-c-text-3); transition: transform .2s; }
.recent-item:hover .recent-arrow { transform: translateX(3px); color: var(--vp-c-brand-1); }

.about-cta { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin: 40px 0; padding: 30px 32px; border-radius: 16px; background: var(--vp-c-brand-soft); }
.about-cta h2 { font-size: 20px; font-weight: 600; margin: 0 0 8px; }
.about-cta p { font-size: 14px; color: var(--vp-c-text-2); margin: 0; }
.home-footer { text-align: center; padding: 32px 0 48px; font-size: 13px; color: var(--vp-c-text-3); }

@media (max-width: 720px) {
  .hero { flex-direction: column; align-items: flex-start; padding: 48px 0 40px; }
  .hero h1 { font-size: 34px; }
  .hero-art { display: none; }
  .br-desktop { display: none; }
  .recent-item time { display: none; }
  .about-cta { flex-direction: column; align-items: flex-start; }
}
</style>
