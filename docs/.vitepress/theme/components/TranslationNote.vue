<script setup lang="ts">
import { useLayout } from 'vitepress/theme-without-fonts'
import site from '../../site.json'

const { hasSidebar } = useLayout()
</script>

<template>
  <footer class="translation-note" :class="{ 'has-sidebar': hasSidebar }">
    <p>
      هذا الموقع ترجمة عربية غير رسمية من المجتمع، وليس تابعًا لفريق Vite ولا
      معتمدًا منه. الأصل على <a href="https://vite.dev">vite.dev</a> من إعداد
      VoidZero Inc. والمساهمين في Vite، وهو مرخّص بموجب
      <a href="https://github.com/vitejs/vite/blob/main/LICENSE">رخصة MIT</a>،
      وتجد هناك
      <a href="https://vite.dev/acknowledgements#sponsors">رعاة Vite</a>.
      التغييرات: تُرجم المحتوى إلى العربية بأدوات الذكاء الاصطناعي، ووُضع في موقع
      يناسب الكتابة من اليمين إلى اليسار.
    </p>
    <p>
      أُنجزت الترجمة ضمن مشروع
      <a href="https://github.com/moamen-ui/taareeb">تعريب</a>. وجدت خطأ؟
      <a :href="`${site.repo}/issues`">أبلغنا به</a>.
      <template v-if="site.counter">
        نعدّ الزيارات بأداة GoatCounter دون ملفات تعريف ارتباط.
      </template>
    </p>
  </footer>
</template>

<style scoped>
.translation-note {
  padding: 24px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.9;
}
p {
  max-width: 900px;
  margin: 0 auto;
}
p + p {
  margin-top: 8px;
}
a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}
@media (min-width: 960px) {
  .translation-note.has-sidebar {
    margin-inline-start: var(--vp-sidebar-width);
  }
}
@media (min-width: 1440px) {
  .translation-note.has-sidebar {
    margin-inline-start: calc(
      (100% - var(--vp-layout-max-width)) / 2 + var(--vp-sidebar-width)
    );
  }
}
</style>
