<script setup lang="ts">
import { computed } from 'vue'
import { data as allPosts } from './posts.data'

const props = defineProps<{ category?: string }>()

const posts = computed(() =>
  props.category
    ? allPosts.filter((p: any) => p.category === props.category)
    : allPosts
)

// 分类中文名
const categoryNames: Record<string, string> = {
  interview: '面试八股',
  ai: 'AI Agent',
  projects: '项目复盘',
  pitfalls: '踩坑实录',
  thinking: '随想心得'
}
</script>

<template>
  <div class="post-list">
    <p class="count">共 {{ posts.length }} 篇文章</p>
    <article v-for="post in posts" :key="post.url" class="post">
      <a :href="post.url" class="post-title">{{ post.title }}</a>
      <div class="meta">
        <span class="tag">{{ categoryNames[post.category] || post.category }}</span>
        <time>{{ post.date }}</time>
      </div>
      <p class="desc">{{ post.description }}</p>
      <a :href="post.url" class="read">阅读全文 →</a>
    </article>
    <div v-if="posts.length === 0" class="empty">
      这个栏目还没有文章，去 <code>docs/{{ category }}</code> 目录写一篇吧。
    </div>
  </div>
</template>

<style scoped>
.post-list { margin-top: 8px; }
.count { font-size: 14px; color: var(--vp-c-text-2); margin: 0 0 24px; }
.post { padding: 24px 0; border-bottom: 1px solid var(--vp-c-divider); }
.post:first-of-type { padding-top: 0; }
.post-title { display: block; font-size: 20px; font-weight: 600; line-height: 1.4; color: var(--vp-c-text-1); text-decoration: none; margin-bottom: 10px; }
.post-title:hover { color: var(--vp-c-brand-1); }
.meta { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.tag { font-size: 12px; padding: 3px 10px; border-radius: 6px; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.meta time { font-size: 13px; color: var(--vp-c-text-3); }
.desc { font-size: 14px; line-height: 1.7; color: var(--vp-c-text-2); margin: 0 0 14px; }
.read { font-size: 13px; font-weight: 500; color: var(--vp-c-brand-1); text-decoration: none; }
.empty { padding: 40px 20px; text-align: center; color: var(--vp-c-text-2); border: 1px dashed var(--vp-c-divider); border-radius: 12px; }
.empty code { color: var(--vp-c-brand-1); }
</style>
