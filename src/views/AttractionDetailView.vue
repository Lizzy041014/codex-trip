<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { getAttractionById, getAttractions } from '../api/mockApi'
import { useFavoritesStore } from '../stores/favorites'
import type { AttractionItem } from '../mock/types'

const route = useRoute()
const favoritesStore = useFavoritesStore()
const detail = ref<AttractionItem>()
const related = ref<AttractionItem[]>([])

const id = computed(() => Number(route.params.id))
const isSaved = computed(() => favoritesStore.isFavorite(id.value))

onMounted(async () => {
  favoritesStore.hydrate()
  detail.value = await getAttractionById(id.value)

  const all = await getAttractions()
  related.value = all
    .filter((item) => item.id !== id.value && item.category === detail.value?.category)
    .slice(0, 3)
})
</script>

<template>
  <template v-if="detail">
    <section class="detail-banner">
      <div class="detail-banner__image" :style="{ background: detail.banners[0] }">
        <div>
          <p class="small-text" style="color: rgba(255, 247, 239, 0.76); margin: 0;">{{ detail.category }}</p>
          <h2 class="detail-banner__title">{{ detail.name }}</h2>
          <p class="detail-banner__subtitle">{{ detail.address }}</p>
        </div>
      </div>
    </section>

    <section class="detail-grid">
      <article class="detail-section">
        <h3 class="detail-section__title">基础信息</h3>
        <div class="chip-row">
          <span class="meta-chip">推荐 {{ detail.rating }}</span>
          <span class="meta-chip">{{ detail.playTime }}</span>
          <span class="meta-chip">{{ detail.price }}</span>
        </div>
        <p class="detail-text">开放时间：{{ detail.openTime }}</p>
        <p class="detail-text">区域位置：{{ detail.district }}</p>
        <div class="detail-actions">
          <button
            class="favorite-button"
            :class="{ 'is-saved': isSaved }"
            @click="favoritesStore.toggle(detail.id)"
          >
            {{ isSaved ? '已收藏，点此取消' : '加入收藏' }}
          </button>
        </div>
      </article>

      <article class="detail-section">
        <h3 class="detail-section__title">景点介绍</h3>
        <p class="detail-text">{{ detail.intro }}</p>
      </article>

      <article class="detail-section">
        <h3 class="detail-section__title">必看亮点</h3>
        <ul class="bullet-list">
          <li v-for="item in detail.highlights" :key="item">{{ item }}</li>
        </ul>
      </article>

      <article class="detail-section">
        <h3 class="detail-section__title">交通方式</h3>
        <ul class="bullet-list">
          <li v-for="item in detail.traffic" :key="item">{{ item }}</li>
        </ul>
      </article>

      <article class="detail-section">
        <h3 class="detail-section__title">游玩建议</h3>
        <ul class="bullet-list">
          <li v-for="item in detail.tips" :key="item">{{ item }}</li>
        </ul>
      </article>

      <article class="detail-section">
        <h3 class="detail-section__title">周边美食</h3>
        <div class="chip-row">
          <span v-for="item in detail.foods" :key="item" class="tag-chip">{{ item }}</span>
        </div>
      </article>
    </section>

    <div class="section-header">
      <h3 class="section-title">相关推荐</h3>
    </div>
    <section class="stack-list">
      <RouterLink
        v-for="item in related"
        :key="item.id"
        :to="`/attractions/${item.id}`"
        class="content-card"
      >
        <p class="section-title" style="font-size: 16px;">{{ item.name }}</p>
        <p class="small-text">{{ item.category }} · {{ item.playTime }}</p>
      </RouterLink>
    </section>
  </template>

  <section v-else class="empty-card">
    <h3 class="empty-card__title">没有找到景点信息</h3>
    <p class="empty-card__desc">当前景点不存在，返回景点列表重新选择即可。</p>
  </section>
</template>
