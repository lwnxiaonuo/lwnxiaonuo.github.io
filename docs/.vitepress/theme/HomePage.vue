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
    <!-- 沉浸式大图封面 -->
    <section class="hero">
      <div class="hero-media" aria-hidden="true"></div>
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="hero-content">
        <div class="badge">技术干货 · 持续更新</div>
        <h1>倔犟小诺</h1>
        <p class="hero-tagline">倔犟一点，把技术啃透。</p>
        <p class="hero-subline">
          这里是我的技术自留地——面试八股、AI Agent 实战、项目复盘和踩坑心得，<br class="br-desktop" />
          都整理成能反复查阅的文章，也记录一个普通开发者的成长轨迹。
        </p>
        <div class="hero-actions">
          <a class="btn-hero-primary" href="/interview/">开始阅读</a>
          <a class="btn-hero-ghost" href="/about">关于我 →</a>
        </div>
      </div>
      <div class="hero-scroll" aria-hidden="true">
        <span>向下探索</span>
        <div class="scroll-line"></div>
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

.hero {
  position: relative;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  min-height: min(88vh, 760px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 80px 24px 96px;
  overflow: hidden;
  isolation: isolate;
}
.hero-media {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image: url('/hero-cover.png');
  background-size: cover;
  background-position: center 30%;
  background-repeat: no-repeat;
}
.hero-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.35) 0%,
    rgba(0, 0, 0, 0.55) 45%,
    rgba(0, 0, 0, 0.72) 78%,
    var(--vp-c-bg) 100%
  );
}
.hero-content { max-width: 720px; }
.badge {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: #fff;
  background: rgba(220, 38, 38, 0.85);
  margin-bottom: 28px;
}
.hero h1 {
  font-size: 68px;
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin: 0 0 20px;
  color: #fff;
  text-shadow: 0 2px 24px rgba(0, 0, 0, 0.6);
}
.hero-tagline {
  font-size: 22px;
  font-weight: 500;
  color: #ffd7d7;
  margin: 0 0 18px;
  letter-spacing: 0.06em;
}
.hero-subline {
  font-size: 15px;
  line-height: 1.85;
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 34px;
}
.hero-actions { display: flex; gap: 16px; align-items: center; justify-content: center; flex-wrap: wrap; }
.btn-hero-primary {
  display: inline-block;
  padding: 13px 30px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  color: #fff;
  background: #dc2626;
  transition: transform .2s, background .2s;
}
.btn-hero-primary:hover { background: #b91c1c; transform: translateY(-2px); }
.btn-hero-ghost {
  display: inline-block;
  padding: 12px 22px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.55);
  transition: background .2s, border-color .2s;
}
.btn-hero-ghost:hover { background: rgba(255, 255, 255, 0.12); border-color: #fff; }
.hero-scroll {
  position: absolute;
  bottom: 26px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.6);
  font-size: 12px;
  letter-spacing: 0.15em;
}
.scroll-line { width: 1px; height: 34px; background: rgba(255, 255, 255, 0.45); }

.btn-primary { display: inline-block; padding: 11px 24px; border-radius: 10px; font-size: 15px; font-weight: 500; text-decoration: none; color: #fff; background: var(--vp-c-brand-1); transition: opacity .2s, transform .2s; }
.btn-primary:hover { opacity: .88; transform: translateY(-1px); }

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
  .hero { min-height: 78vh; padding: 64px 20px 80px; }
  .hero h1 { font-size: 44px; }
  .hero-tagline { font-size: 18px; }
  .hero-subline { font-size: 14px; }
  .br-desktop { display: none; }
  .recent-item time { display: none; }
  .about-cta { flex-direction: column; align-items: flex-start; }
}
</style>
