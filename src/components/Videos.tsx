'use client'

import { useState, useEffect } from 'react'

interface VideoItem {
  id: number
  title: string
  url: string
  thumbnail?: string
  description?: string
}

export default function Videos() {
  const [videos, setVideos] = useState<VideoItem[]>([])
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null)

  useEffect(() => {
    // 영상 데이터 로드
    const savedVideos = localStorage.getItem('videos')
    if (savedVideos) {
      setVideos(JSON.parse(savedVideos))
    } else {
      // 테스트용 기본 영상 데이터
      const defaultVideos: VideoItem[] = [
        {
          id: 1,
          title: 'LED간판 시공 과정',
          url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          description: '청춘광고의 전문적인 LED간판 시공 과정을 영상으로 확인해보세요',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
        },
        {
          id: 2,
          title: '플렉스간판 제작 현장',
          url: 'https://www.youtube.com/watch?v=9bZkp7q19f0',
          description: '고품질 플렉스간판 제작 과정과 완성된 결과물을 소개합니다',
          thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg'
        }
      ]
      setVideos(defaultVideos)
      localStorage.setItem('videos', JSON.stringify(defaultVideos))
    }
  }, [])

  // YouTube URL을 임베드 URL로 변환
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0]
      return `https://www.youtube.com/embed/${videoId}`
    } else if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0]
      return `https://www.youtube.com/embed/${videoId}`
    }
    return url
  }

  // 영상이 없어도 섹션을 표시하되, 내용을 다르게 표시

  return (
    <section id="videos" className="bg-white section-padding scroll-mt-20">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            시공 영상
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            청춘광고의 실제 시공 과정과 결과를 영상으로 확인해보세요
          </p>
        </div>

        {/* 영상 그리드 */}
        {videos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
            <div key={video.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              {video.thumbnail ? (
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedVideo(video)}
                      className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full transition-colors"
                    >
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">썸네일 없음</span>
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{video.title}</h3>
                {video.description && (
                  <p className="text-gray-600 mb-4">{video.description}</p>
                )}
                <button
                  onClick={() => setSelectedVideo(video)}
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2 px-4 rounded-md transition-colors"
                >
                  영상 보기
                </button>
              </div>
            </div>
          ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">시공 영상 준비 중</h3>
            <p className="text-gray-600 mb-6">
              곧 청춘광고의 실제 시공 과정과 결과를 영상으로 확인하실 수 있습니다.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-sm text-gray-500">
                관리자 페이지에서 영상을 추가하면 여기에 표시됩니다.
              </p>
            </div>
          </div>
        )}

        {/* 영상 모달 */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-xl font-semibold text-gray-900">{selectedVideo.title}</h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="p-4">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    src={getEmbedUrl(selectedVideo.url)}
                    title={selectedVideo.title}
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                {selectedVideo.description && (
                  <p className="mt-4 text-gray-600">{selectedVideo.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
