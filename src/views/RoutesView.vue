<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { getRoutes } from '../api/mockApi'
import type { RouteItem } from '../mock/types'

const routes = ref<RouteItem[]>([])

onMounted(async () => {
  routes.value = await getRoutes()
})
</script>

<template>
  <section class="content-card">
    <h2 class="section-title">出行建议</h2>
    <p class="card-text" style="margin-top: 8px;">
      如果是第一次来北京，优先选一日经典线；如果时间更充裕，可以加上长城或皇家园林做完整体验。
    </p>
  </section>

  <div class="section-header">
    <h3 class="section-title">推荐路线</h3>
  </div>

  <section class="stack-list">
    <article v-for="item in routes" :key="item.id" class="route-card">
      <div class="card-cover" :style="{ background: item.cover }">
        <div class="card-cover__overlay">
          <h4 class="card-title">{{ item.title }}</h4>
          <p class="card-subtitle">{{ item.days }} · {{ item.suitable }}</p>
        </div>
      </div>
      <div class="card-body">
        <div class="stats-row">
          <span class="meta-chip">预算 {{ item.budget }}</span>
          <span class="meta-chip">适合 {{ item.suitable }}</span>
        </div>
        <div class="route-points">
          <span v-for="point in item.attractions" :key="point" class="route-point">{{ point }}</span>
        </div>
        <p class="route-text">{{ item.description }}</p>
      </div>
    </article>
  </section>
</template>
