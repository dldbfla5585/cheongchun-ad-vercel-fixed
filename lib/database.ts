// 간단한 메모리 기반 데이터베이스 (Vercel에서 안정적)
// 실제 프로덕션에서는 Vercel KV나 외부 DB 사용 권장

interface GalleryItem {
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

// 메모리 기반 데이터 저장소
let galleryData: GalleryItem[] = []
let heroImages: string[] = []
let servicesData: any[] = []
let videosData: any[] = []
let representativeImage: string = ''

// 기본 데이터 초기화
const initializeData = () => {
  if (galleryData.length === 0) {
    galleryData = [
      {
        id: 1,
        category: 'led',
        title: 'LED 간판 시공 사례 1',
        description: '상업지구 LED 간판 설치',
        image: '/images/photo_2025-09-24_22-53-48.jpg',
        images: ['/images/photo_2025-09-24_22-53-48.jpg'],
        tags: ['LED', '간판', '상업지구'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 2,
        category: 'flex',
        title: '플렉스 간판 제작',
        description: '카페 외부 간판 제작',
        image: '/images/photo_2025-09-24_22-54-11.jpg',
        images: ['/images/photo_2025-09-24_22-54-11.jpg'],
        tags: ['플렉스', '간판', '카페'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]
  }

  if (heroImages.length === 0) {
    heroImages = [
      '/images/photo_2025-09-24_22-53-48.jpg',
      '/images/photo_2025-09-24_22-54-11.jpg',
      '/images/photo_2025-09-24_22-52-43.jpg',
      '/images/photo_2025-09-24_22-52-05.jpg',
      '/images/photo_2025-09-24_22-50-37.jpg',
      '/images/photo_2025-09-24_22-48-51.jpg',
      '/images/photo_2025-09-24_22-47-27.jpg',
      '/images/photo_2025-09-24_22-37-38.jpg'
    ]
  }

  if (servicesData.length === 0) {
    servicesData = [
      {
        id: 1,
        title: 'LED 간판',
        description: '고품질 LED 간판 제작 및 시공',
        icon: '💡',
        features: ['에너지 효율적', '밝은 조명', '오래 지속']
      },
      {
        id: 2,
        title: '플렉스 간판',
        description: '다양한 디자인의 플렉스 간판',
        icon: '🎨',
        features: ['커스텀 디자인', '내구성', '경제적']
      }
    ]
  }

  if (representativeImage === '') {
    representativeImage = '/images/photo_2025-09-24_22-53-48.jpg'
  }
}

// 갤러리 데이터 관리
export const galleryDB = {
  getAll(): GalleryItem[] {
    initializeData()
    return galleryData
  },

  addItem(item: Omit<GalleryItem, 'id' | 'createdAt' | 'updatedAt'>): GalleryItem {
    initializeData()
    const newItem: GalleryItem = {
      ...item,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    galleryData.push(newItem)
    return newItem
  },

  updateItem(id: number, updates: Partial<GalleryItem>): GalleryItem | null {
    initializeData()
    const index = galleryData.findIndex(item => item.id === id)
    if (index === -1) return null
    
    galleryData[index] = {
      ...galleryData[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }
    return galleryData[index]
  },

  deleteItem(id: number): boolean {
    initializeData()
    const index = galleryData.findIndex(item => item.id === id)
    if (index === -1) return false
    
    galleryData.splice(index, 1)
    return true
  }
}

// 히어로 이미지 관리
export const heroDB = {
  getImages(): string[] {
    initializeData()
    return heroImages
  },

  saveImages(images: string[]): void {
    heroImages = images
  }
}

// 서비스 데이터 관리
export const servicesDB = {
  getAll(): any[] {
    initializeData()
    return servicesData
  },

  saveAll(services: any[]): void {
    servicesData = services
  }
}

// 영상 데이터 관리
export const videosDB = {
  getAll(): any[] {
    initializeData()
    return videosData
  },

  saveAll(videos: any[]): void {
    videosData = videos
  }
}

// 대표사진 관리
export const representativeDB = {
  getImage(): string {
    initializeData()
    return representativeImage
  },

  saveImage(imagePath: string): void {
    representativeImage = imagePath
  }
}
