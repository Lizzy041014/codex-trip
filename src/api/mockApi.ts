import { attractions, routes } from '../mock/data'
import type { AttractionItem, RouteItem } from '../mock/types'

const delay = async <T>(data: T, timeout = 220): Promise<T> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(data), timeout)
  })

export const getAttractions = () => delay(attractions)

export const getAttractionById = async (id: number): Promise<AttractionItem | undefined> =>
  delay(attractions.find((item) => item.id === id))

export const getRoutes = () => delay(routes)

export const getRouteById = async (id: number): Promise<RouteItem | undefined> =>
  delay(routes.find((item) => item.id === id))
