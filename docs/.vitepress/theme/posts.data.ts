import { createContentLoader } from 'vitepress'

// 自动扫描所有文章，生成文章列表数据
// 新增文章只要带上 date 和 category frontmatter，就会自动出现在对应栏目
export default createContentLoader('**/*.md', {
  excerpt: true,
  transform(raw) {
    return raw
      .filter((page) => page.frontmatter.date && page.frontmatter.category)
      .map((page) => ({
        title: page.frontmatter.title ?? '无标题',
        url: page.url,
        date: formatDate(page.frontmatter.date),
        description: page.frontmatter.description ?? '',
        category: page.frontmatter.category,
        tag: page.frontmatter.tag ?? page.frontmatter.category,
        excerpt: page.excerpt
      }))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }
})

function formatDate(time: string | Date): string {
  const d = new Date(time)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
