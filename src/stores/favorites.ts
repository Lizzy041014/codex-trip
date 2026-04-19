import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'codex-trip-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const favoriteIds = ref<number[]>([])

  const hydrate = () => {
    if (typeof window === 'undefined') {
      return
    }

    const raw = window.localStorage.getItem(STORAGE_KEY)
    favoriteIds.value = raw ? (JSON.parse(raw) as number[]) : []
  }

  const persist = () => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds.value))
  }

  const toggle = (id: number) => {
    if (favoriteIds.value.includes(id)) {
      favoriteIds.value = favoriteIds.value.filter((item) => item !== id)
    } else {
      favoriteIds.value = [...favoriteIds.value, id]
    }
    persist()
  }

  const clear = () => {
    favoriteIds.value = []
    persist()
  }

  const isFavorite = (id: number) => favoriteIds.value.includes(id)

  const count = computed(() => favoriteIds.value.length)

  return {
    favoriteIds,
    count,
    hydrate,
    toggle,
    clear,
    isFavorite
  }
})
