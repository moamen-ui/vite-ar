<script setup lang="ts">
// Always visible: this is an unofficial translation, and which English version it follows.
// Change ../../translation-base.json at every sync.
import { useData } from 'vitepress'
import { computed } from 'vue'
import base from '../../translation-base.json'

const { page } = useData()
// Not Intl: browsers write this date differently from the build, which breaks hydration.
const months =
  'يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر'.split(' ')
const [year, month, day] = base.date.split('-').map(Number)
const date = `${day} ${months[month - 1]} ${year}`
const commit = base.commit.slice(0, 8)

// The same page in English; pages that only this translation has lead to the home page.
const original = computed(() => {
  const path = page.value.relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  return page.value.isNotFound || path === 'guide/glossary'
    ? 'https://vite.dev/'
    : `https://vite.dev/${path}`
})
</script>

<template>
  <div class="translation-strip" role="note">
    <p>
      ترجمة عربية غير رسمية من المجتمع لنسخة {{ date }} (<a
        :href="`https://github.com/vitejs/vite/tree/${base.commit}/docs`"
        ><bdi dir="ltr">{{ commit }}</bdi></a
      >) من
      <a :href="original"><bdi dir="ltr">vite.dev</bdi></a>
    </p>
  </div>
</template>

<style scoped>
.translation-strip {
  position: fixed;
  z-index: calc(var(--vp-z-index-nav) + 1);
  inset: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--vp-layout-top-height);
  padding: 0 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.5;
  text-align: center;
}
p {
  margin: 0;
}
a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
