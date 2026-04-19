<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

import { getAttractions } from '../api/mockApi'
import type { AttractionItem } from '../mock/types'

const search = ref('')
const selectedCategory = ref('全部分类')
const selectedPrice = ref('全部票价')
const list = ref<AttractionItem[]>([])

const categories = ['全部分类', '历史文化', '皇家园林', '城市地标', '胡同街区', '自然休闲']
const priceTypes = ['全部票价', '免费', '收费']

const filteredList = computed(() =>
  list.value.filter((item) => {
    const matchSearch =
      !search.value.trim() ||
      item.name.includes(search.value.trim()) ||
      item.tags.some((tag) => tag.includes(search.value.trim()))

    const matchCategory =
      selectedCategory.value === '全部分类' || item.category === selectedCategory.value

    const isFree = item.price.includes('免费')
    const matchPrice =
      selectedPrice.value === '全部票价' ||
      (selectedPrice.value === '免费' && isFree) ||
      (selectedPrice.value === '收费' && !isFree)

    return matchSearch && matchCategory && matchPrice
  })
)

onMounted(async () => {
  list.value = await getAttractions()
})
</script>

<template>
  <section class="search-block">
    <input
      v-model="search"
      class="search-input"
      type="text"
      placeholder="搜索景点名称、标签，例如 故宫 / 夜景"
    />
  </section>

  <section class="filter-bar">
    <select v-model="selectedCategory" class="filter-select">
      <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
    </select>
    <select v-model="selectedPrice" class="filter-select">
      <option v-for="item in priceTypes" :key="item" :value="item">{{ item }}</option>
    </select>
  </section>

  <div class="section-header">
    <h3 class="section-title">景点列表</h3>
    <span class="section-link">共 {{ filteredList.length }} 个</span>
  </div>

  <section v-if="filteredList.length" class="stack-list">
    <RouterLink
      v-for="item in filteredList"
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
        <div class="chip-row">
          <span class="meta-chip">推荐 {{ item.rating }}</span>
          <span class="meta-chip">{{ item.playTime }}</span>
          <span class="meta-chip">{{ item.price }}</span>
        </div>
        <div class="chip-row">
          <span v-for="tag in item.tags.slice(0, 3)" :key="tag" class="tag-chip">{{ tag }}</span>
        </div>
        <p class="card-text">{{ item.intro }}</p>
      </div>
    </RouterLink>
  </section>

  <section v-else class="empty-card">
    <h3 class="empty-card__title">没有匹配的景点</h3>
    <p class="empty-card__desc">可以试试更短的关键词，或者切换分类和票价条件。</p>
  </section>
</template>
