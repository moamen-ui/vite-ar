---
title: شكر وتقدير
description: بُني Vite على أكتاف عمالقة. شكرًا لكل المشاريع والمساهمين الذين جعلوا Vite ممكنًا.
---

<script setup>
import data from './_data/acknowledgements.json'

function npmUrl(name) {
  return `https://www.npmjs.com/package/${name}`
}
</script>

# شكر وتقدير {#acknowledgements}

بُني Vite على أكتاف عمالقة. ونود أن نعبّر عن امتناننا لكل المشاريع والمساهمين والرعاة الذين جعلوا Vite ممكنًا.

## المساهمون {#contributors}

يطوّر Vite فريق دولي من المساهمين. انظر [صفحة الفريق](/team) للتعرف على أعضاء الفريق الأساسي.

ونشكر كذلك جميع [المساهمين على GitHub](https://github.com/vitejs/vite/graphs/contributors) الذين ساعدوا في تحسين Vite بمساهماتهم في الشيفرة وتقارير الأخطاء والتوثيق وترجمة التوثيق.

## الرعاة {#sponsors}

يحظى تطوير Vite بدعم رعاة كرماء. يمكنك دعم Vite عبر [GitHub Sponsors](https://github.com/sponsors/vitejs) أو [Open Collective](https://opencollective.com/vite).

تجد قائمة الرعاة الحالية في [صفحة Vite الأصلية](https://vite.dev/acknowledgements#sponsors).

## الـ dependencies {#dependencies}

يعتمد Vite على هذه المشاريع الرائعة مفتوحة المصدر:

### الـ dependencies البارزة {#notable-dependencies}

<div class="deps-list notable">
  <div v-for="dep in data.notableDependencies" :key="dep.name" class="dep-item">
    <div class="dep-header">
      <a :href="npmUrl(dep.name)" target="_blank" rel="noopener"><code>{{ dep.name }}</code></a>
      <span class="dep-links">
        <a v-if="dep.repository" :href="dep.repository" target="_blank" rel="noopener" class="dep-link">المستودع</a>
        <a v-if="dep.funding" :href="dep.funding" target="_blank" rel="noopener" class="dep-link sponsor">رعاية</a>
      </span>
    </div>
    <p v-if="dep.author" class="dep-author">
      بواسطة <a v-if="dep.authorUrl" :href="dep.authorUrl" target="_blank" rel="noopener">{{ dep.author }}</a><template v-else>{{ dep.author }}</template>
    </p>
    <p v-if="dep.description">{{ dep.description }}</p>
  </div>
</div>

### مؤلفو الـ dependencies المضمّنة في الـ bundle {#bundled-dependency-authors}

<table class="authors-table">
  <thead>
    <tr>
      <th>المؤلف</th>
      <th>الـ packages</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="author in data.authors" :key="author.name">
      <td>
        <a v-if="author.url" :href="author.url" target="_blank" rel="noopener">{{ author.name }}</a>
        <template v-else>{{ author.name }}</template>
        <a v-if="author.funding" :href="author.funding" target="_blank" rel="noopener" class="sponsor-link">رعاية</a>
      </td>
      <td>
        <template v-for="(pkg, index) in author.packages" :key="pkg.name">
          <span class="pkg-item"><a :href="npmUrl(pkg.name)" target="_blank" rel="noopener"><code>{{ pkg.name }}</code></a><a v-if="pkg.funding" :href="pkg.funding" target="_blank" rel="noopener" class="sponsor-link">رعاية</a></span><template v-if="index < author.packages.length - 1">، </template>
        </template>
      </td>
    </tr>
  </tbody>
</table>

::: tip لمؤلفي الـ packages
يُولَّد هذا القسم تلقائيًا من الحقلين `author` و`funding` في ملف `package.json` الخاص بكل package. وإذا أردت تغيير طريقة ظهور الـ package الخاص بك هنا، فعدّل هذين الحقلين فيه.
:::

## أدوات التطوير {#development-tools}

تعتمد عملية التطوير في Vite على هذه الأدوات:

<div class="deps-list notable">
  <div v-for="dep in data.devTools" :key="dep.name" class="dep-item">
    <div class="dep-header">
      <a :href="npmUrl(dep.name)" target="_blank" rel="noopener"><code>{{ dep.name }}</code></a>
      <span class="dep-links">
        <a v-if="dep.repository" :href="dep.repository" target="_blank" rel="noopener" class="dep-link">المستودع</a>
        <a v-if="dep.funding" :href="dep.funding" target="_blank" rel="noopener" class="dep-link sponsor">رعاية</a>
      </span>
    </div>
    <p v-if="dep.author" class="dep-author">
      بواسطة <a v-if="dep.authorUrl" :href="dep.authorUrl" target="_blank" rel="noopener">{{ dep.author }}</a><template v-else>{{ dep.author }}</template>
    </p>
    <p v-if="dep.description">{{ dep.description }}</p>
  </div>
</div>

## الـ dependencies البارزة سابقًا {#past-notable-dependencies}

ونشكر كذلك القائمين على هذه المشاريع التي استخدمها Vite في إصدارات سابقة:

<table>
  <thead>
    <tr>
      <th>الـ package</th>
      <th>الوصف</th>
      <th>الروابط</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="dep in data.pastNotableDependencies" :key="dep.name">
      <td><a :href="npmUrl(dep.name)" target="_blank" rel="noopener"><code>{{ dep.name }}</code></a></td>
      <td>{{ dep.description }}</td>
      <td><a :href="dep.repository" target="_blank" rel="noopener">المستودع</a></td>
    </tr>
  </tbody>
</table>

<style scoped>
.deps-list {
  display: grid;
  gap: 1rem;
  margin: 1rem 0;
}

.deps-list.notable {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}

.dep-item {
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.dep-item .dep-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.dep-item a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.dep-item a:hover {
  text-decoration: underline;
}

.dep-item .dep-links {
  display: flex;
  gap: 0.5rem;
}

.dep-item .dep-link {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
}

.dep-item .dep-author {
  margin: 0.25rem 0 0;
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
}

.dep-item .dep-link.sponsor {
  background: var(--vp-c-brand-soft);
}

.dep-item p {
  margin: 0.5rem 0 0;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

.authors-table .sponsor-link {
  margin-inline-start: 0.5rem;
  font-size: 0.75rem;
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.authors-table .sponsor-link:hover {
  text-decoration: underline;
}
</style>
