<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

import { getAttractions } from '../api/mockApi'
import { useFavoritesStore } from '../stores/favorites'
import type { AttractionItem } from '../mock/types'

const favoritesStore = useFavoritesStore()
const allAttractions = ref<AttractionItem[]>([])

const favoriteList = computed(() =>
  allAttractions.value.filter((item) => favoritesStore.favoriteIds.includes(item.id))
)

onMounted(async () => {
  favoritesStore.hydrate()
  allAttractions.value = await getAttractions()
})
</script>

<template>
  <section class="content-card">
    <p class="small-text" style="margin: 0;">旅行计划助手</p>
    <h2 class="section-title" style="margin-top: 6px;">我的收藏</h2>
    <p class="card-text" style="margin-top: 8px;">
      把想去的景点先收起来，出发前再统一安排路线，会更省时间。
    </p>
  </section>

  <section class="mine-summary">
    <article class="summary-box">
      <p class="summary-box__value">{{ favoritesStore.count }}</p>
      <p class="summary-box__label">已收藏景点</p>
    </article>
    <article class="summary-box">
      <p class="summary-box__value">8</p>
      <p class="summary-box__label">当前景点总数</p>
    </article>
  </section>

  <section v-if="favoriteList.length" class="stack-list">
    <RouterLink
      v-for="item in favoriteList"
      :key="item.id"
      :to="`/attractions/${item.id}`"
      class="attraction-card"
    >
      <div class="card-cover" :style="{ background: item.cover }">
        <div class="card-cover__overlay">
          <h4 class="card-title">{{ item.name }}</h4>
          <p class="card-subtitle">{{ item.category }} · {{ item.district }}</p>
        </div>
      </div>
      <div class="card-body">
        <p class="card-text">{{ item.intro }}</p>
      </div>
    </RouterLink>
    <div class="mine-actions">
      <button class="ghost-button" @click="favoritesStore.clear()">清空收藏</button>
    </div>
  </section>

  <section v-else class="empty-card">
    <h3 class="empty-card__title">还没有收藏景点</h3>
    <p class="empty-card__desc">去景点详情页点一下“加入收藏”，这里就会自动汇总。</p>
  </section>
</template>
