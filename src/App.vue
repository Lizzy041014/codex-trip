<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { label: '首页', path: '/' },
  { label: '景点', path: '/attractions' },
  { label: '路线', path: '/routes' },
  { label: '我的', path: '/mine' }
]

const pageTitle = computed(() => {
  if (route.name === 'attraction-detail') {
    return '景点详情'
  }

  const current = navItems.find((item) => item.path === route.path)
  return current?.label ?? '北京旅行攻略'
})
</script>

<template>
  <div class="mobile-shell">
    <header class="topbar">
      <div>
        <p class="topbar__eyebrow">BEIJING TRIP</p>
        <h1 class="topbar__title">{{ pageTitle }}</h1>
      </div>
      <RouterLink class="topbar__action" to="/attractions">去逛景点</RouterLink>
    </header>

    <main class="page-content">
      <RouterView />
    </main>

    <nav class="bottom-nav">
      <RouterLink
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="bottom-nav__item"
        :class="{ 'is-active': route.path === item.path }"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </div>
</template>
