<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{ graph: string }>()
const { isDark, frontmatter } = useData()
const chart = useTemplateRef('chart')

onMounted(() => {
  watch([isDark, () => props.graph], async ([dark, graph]) => {
    const el = chart.value
    if (!el) return
    const source = decodeURIComponent(graph)
    try {
      const { default: mermaid } = await import('mermaid')
      if (!el.isConnected) return
      mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : frontmatter.value.mermaidTheme || 'default' })
      el.textContent = source
      await mermaid.run({ nodes: [el] })
    } catch (error) {
      if (!el.isConnected) return
      const fallback = el.ownerDocument.createElement('pre')
      fallback.textContent = source
      el.replaceChildren(fallback)
      window.console.warn('Mermaid 渲染失败', error)
    }
  }, { immediate: true, flush: 'post' })
})
</script>

<template>
  <div :key="isDark + graph" ref="chart" class="mermaid"></div>
</template>
