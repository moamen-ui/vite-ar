---
layout: page
title: تعرّف على الفريق
description: يقود تطوير Vite فريق دولي.
---

<script setup>
import {
  VPTeamPage,
  VPTeamPageTitle,
  VPTeamPageSection,
  VPTeamMembers
} from 'vitepress/theme-without-fonts'
import { core, advisors, emeriti } from './_data/team'
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>تعرّف على الفريق</template>
    <template #lead>
      يقود تطوير Vite فريق دولي، اختار بعض أعضائه الظهور أدناه.
    </template>
  </VPTeamPageTitle>
  <VPTeamMembers :members="core" />
  <VPTeamPageSection>
    <template #title>المستشارون</template>
    <template #lead>
      يساعد المستشارون في توجيه Vite من جهة المنظومة، ويشاركون خبرتهم في تشكيل الـ Environment API وتصميم الـ APIs المستقبلية.
    </template>
    <template #members>
      <VPTeamMembers size="small" :members="advisors" />
    </template>
  </VPTeamPageSection>
  <VPTeamPageSection>
    <template #title>أعضاء الفريق السابقون</template>
    <template #lead>
      نكرّم هنا بعض أعضاء الفريق الذين لم يعودوا نشطين، وقدّموا مساهمات قيّمة في الماضي.
    </template>
    <template #members>
      <VPTeamMembers size="small" :members="emeriti" />
    </template>
  </VPTeamPageSection>
</VPTeamPage>
