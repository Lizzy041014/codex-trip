export interface AttractionItem {
  id: number
  name: string
  cover: string
  banners: string[]
  category: string
  district: string
  tags: string[]
  rating: number
  hot: boolean
  price: string
  address: string
  openTime: string
  playTime: string
  intro: string
  highlights: string[]
  traffic: string[]
  tips: string[]
  foods: string[]
}

export interface RouteItem {
  id: number
  title: string
  days: string
  suitable: string
  budget: string
  cover: string
  attractions: string[]
  description: string
}
