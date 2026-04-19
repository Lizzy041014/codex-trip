<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

import { getAttractions, getRoutes } from '../api/mockApi'
import type { AttractionItem, RouteItem } from '../mock/types'

const hotAttractions = ref<AttractionItem[]>([])
const featuredRoutes = ref<RouteItem[]>([])

const categories = [
  { label: '历史文化', desc: '故宫、天坛、长城' },
  { label: '皇家园林', desc: '颐和园慢游赏景' },
  { label: '城市地标', desc: '天安门、鸟巢夜景' },
  { label: '胡同街区', desc: '南锣鼓巷、什刹海' }
]

onMounted(async () => {
  const [attractions, routes] = await Promise.all([getAttractions(), getRoutes()])
  hotAttractions.value = attractions.filter((item) => item.hot).slice(0, 4)
  featuredRoutes.value = routes.slice(0, 2)
})
</script>

<template>
  <section class="hero-card">
    <p class="small-text" style="color: rgba(255, 247, 239, 0.74); margin: 0;">城市漫游指南</p>
    <h2 class="hero-card__title">用一部手机，轻松规划北京旅行</h2>
    <p class="hero-card__desc">
      覆盖北京热门景点、经典路线和实用攻略，适合第一次来北京的游客快速做决定。
    </p>
    <div class="hero-card__meta">
      <span class="hero-chip">8个精选景点</span>
      <span class="hero-chip">3条推荐路线</span>
      <span class="hero-chip">支持本地收藏</span>
    </div>
  </section>

  <div class="section-header">
    <h3 class="section-title">主题分类</h3>
  </div>
  <section class="content-card">
    <div class="category-grid">
      <article v-for="item in categories" :key="item.label" class="category-pill">
        <p class="category-pill__label">{{ item.label }}</p>
        <p class="category-pill__desc">{{ item.desc }}</p>
      </article>
    </div>
  </section>

  <div class="section-header">
    <h3 class="section-title">热门景点</h3>
    <RouterLink class="section-link" to="/attractions">查看全部</RouterLink>
  </div>
  <section class="stack-list">
    <RouterLink
      v-for="item in hotAttractions"
      :key="item.id"
      :to="`/attractions/${item.id}`"
      class="attraction-card"
    >
      <div class="card-cover" :style="{ background: item.cover }">
        <div class="card-cover__overlay">
          <h4 class="card-title">{{ item.name }}</h4>
          <p class="card-subtitle">{{ item.district }} · {{ item.playTime }}</p>
        </div>
      </div>
      <div class="card-body">
        <div class="chip-row">
          <span v-for="tag in item.tags.slice(0, 3)" :key="tag" class="tag-chip">{{ tag }}</span>
        </div>
        <p class="card-text">{{ item.intro }}</p>
      </div>
    </RouterLink>
  </section>

  <div class="section-header">
    <h3 class="section-title">推荐路线</h3>
    <RouterLink class="section-link" to="/routes">全部路线</RouterLink>
  </div>
  <section class="stack-list">
    <article v-for="item in featuredRoutes" :key="item.id" class="route-card">
      <div class="card-cover" :style="{ background: item.cover }">
        <div class="card-cover__overlay">
          <h4 class="card-title">{{ item.title }}</h4>
          <p class="card-subtitle">{{ item.days }} · {{ item.suitable }}</p>
        </div>
      </div>
      <div class="card-body">
        <div class="route-points">
          <span v-for="point in item.attractions" :key="point" class="route-point">{{ point }}</span>
        </div>
        <p class="route-text">{{ item.description }}</p>
      </div>
    </article>
  </section>
</template>
