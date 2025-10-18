// Vercel KV를 사용한 데이터 저장소
import { kv } from '@vercel/kv'

// 갤러리 데이터 타입
export interface GalleryItem {
  id: number
  category: string
  title: string
  description: string
  image: string
  images: string[]
  tags: string[]
  createdAt: string
  updatedAt: string
}

// 갤러리 데이터 관리
export const galleryKV = {
  // 모든 갤러리 아이템 가져오기
  async getAll(): Promise<GalleryItem[]> {
    try {
      const data = await kv.get('gallery:items')
      return data ? JSON.parse(data as string) : []
    } catch (error) {
      console.error('갤러리 데이터 로드 실패:', error)
      return []
    }
  },

  // 갤러리 아이템 저장
  async saveAll(items: GalleryItem[]): Promise<void> {
    try {
      await kv.set('gallery:items', JSON.stringify(items))
    } catch (error) {
      console.error('갤러리 데이터 저장 실패:', error)
      throw error
    }
  },

  // 새 아이템 추가
  async addItem(item: Omit<GalleryItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<GalleryItem> {
    const items = await this.getAll()
    const newItem: GalleryItem = {
      ...item,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    items.push(newItem)
    await this.saveAll(items)
    return newItem
  },

  // 아이템 수정
  async updateItem(id: number, updates: Partial<GalleryItem>): Promise<GalleryItem | null> {
    const items = await this.getAll()
    const index = items.findIndex(item => item.id === id)
    
    if (index === -1) return null
    
    items[index] = {
      ...items[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    
    await this.saveAll(items)
    return items[index]
  },

  // 아이템 삭제
  async deleteItem(id: number): Promise<boolean> {
    const items = await this.getAll()
    const filteredItems = items.filter(item => item.id !== id)
    
    if (filteredItems.length === items.length) return false
    
    await this.saveAll(filteredItems)
    return true
  }
}

// 히어로 이미지 관리
export const heroKV = {
  async getImages(): Promise<string[]> {
    try {
      const data = await kv.get('hero:images')
      return data ? JSON.parse(data as string) : []
    } catch (error) {
      console.error('히어로 이미지 로드 실패:', error)
      return []
    }
  },

  async saveImages(images: string[]): Promise<void> {
    try {
      await kv.set('hero:images', JSON.stringify(images))
    } catch (error) {
      console.error('히어로 이미지 저장 실패:', error)
      throw error
    }
  }
}

// 서비스 데이터 관리
export const servicesKV = {
  async getAll(): Promise<any[]> {
    try {
      const data = await kv.get('services:items')
      return data ? JSON.parse(data as string) : []
    } catch (error) {
      console.error('서비스 데이터 로드 실패:', error)
      return []
    }
  },

  async saveAll(services: any[]): Promise<void> {
    try {
      await kv.set('services:items', JSON.stringify(services))
    } catch (error) {
      console.error('서비스 데이터 저장 실패:', error)
      throw error
    }
  }
}

// 영상 데이터 관리
export const videosKV = {
  async getAll(): Promise<any[]> {
    try {
      const data = await kv.get('videos:items')
      return data ? JSON.parse(data as string) : []
    } catch (error) {
      console.error('영상 데이터 로드 실패:', error)
      return []
    }
  },

  async saveAll(videos: any[]): Promise<void> {
    try {
      await kv.set('videos:items', JSON.stringify(videos))
    } catch (error) {
      console.error('영상 데이터 저장 실패:', error)
      throw error
    }
  }
}

// 대표사진 관리
export const representativeKV = {
  async getImage(): Promise<string> {
    try {
      const data = await kv.get('representative:image')
      return data as string || ''
    } catch (error) {
      console.error('대표사진 로드 실패:', error)
      return ''
    }
  },

  async saveImage(imagePath: string): Promise<void> {
    try {
      await kv.set('representative:image', imagePath)
    } catch (error) {
      console.error('대표사진 저장 실패:', error)
      throw error
    }
  }
}
