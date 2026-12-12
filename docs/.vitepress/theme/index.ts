import type { Theme } from 'vitepress'
import { onContentUpdated, useData } from 'vitepress'
import { VPBadge } from 'vitepress/theme-without-fonts'
import mediumZoom from 'medium-zoom'
import BlogLayout from './components/BlogLayout.vue'
import MermaidChart from './components/MermaidChart.vue'
import HomePage from './components/HomePage.vue'
import './journal.css'

export default {
  Layout: BlogLayout,
  enhanceApp({ app }) {
    for (const [name, component] of Object.entries({ Badge: VPBadge, MermaidChart, HomePage })) {
      app.component(name, component)
    }
  },
  setup() {
    const { frontmatter } = useData()
    if (import.meta.env.SSR) return
    const zoom = mediumZoom({ background: 'var(--vp-c-bg)', margin: 24 })
    onContentUpdated(() => {
      zoom.detach()
      if (frontmatter.value.imageZoom !== false) zoom.attach('.vp-doc img')
    })
  }
} satisfies Theme
