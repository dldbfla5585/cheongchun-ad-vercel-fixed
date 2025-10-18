'use client'

import { useState, useEffect } from 'react'

interface VideoItem {
  id: number
  title: string
  url: string
  thumbnail?: string
  description?: string
}

interface VideoManagerProps {
  onClose: () => void
  onUpdate: (videos: VideoItem[]) => void
}

export default function VideoManager({ onClose, onUpdate }: VideoManagerProps) {
  const [videos, setVideos] = useState<VideoItem[]>([])
  const [newVideo, setNewVideo] = useState<Partial<VideoItem>>({
    title: '',
    url: '',
    description: ''
  })

  useEffect(() => {
    // 기존 영상 로드
    const savedVideos = localStorage.getItem('videos')
    if (savedVideos) {
      setVideos(JSON.parse(savedVideos))
    }
  }, [])

  // 영상 추가
  const handleAddVideo = () => {
    if (!newVideo.title || !newVideo.url) {
      alert('제목과 URL을 입력해주세요.')
      return
    }

    // YouTube URL에서 썸네일 추출
    let thumbnail = ''
    if (newVideo.url.includes('youtube.com') || newVideo.url.includes('youtu.be')) {
      const videoId = newVideo.url.includes('youtu.be') 
        ? newVideo.url.split('youtu.be/')[1]?.split('?')[0]
        : newVideo.url.split('v=')[1]?.split('&')[0]
      
      if (videoId) {
        thumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
      }
    }

    const video: VideoItem = {
      id: Date.now(),
      title: newVideo.title,
      url: newVideo.url,
      thumbnail,
      description: newVideo.description || ''
    }

    const updatedVideos = [...videos, video]
    setVideos(updatedVideos)
    setNewVideo({ title: '', url: '', description: '' })
  }

  // 영상 삭제
  const handleDeleteVideo = (id: number) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      const updatedVideos = videos.filter(video => video.id !== id)
      setVideos(updatedVideos)
    }
  }

  // 영상 순서 변경 (위로)
  const handleMoveUp = (index: number) => {
    if (index > 0) {
      const newVideos = [...videos]
      const temp = newVideos[index]
      newVideos[index] = newVideos[index - 1]
      newVideos[index - 1] = temp
      setVideos(newVideos)
    }
  }

  // 영상 순서 변경 (아래로)
  const handleMoveDown = (index: number) => {
    if (index < videos.length - 1) {
      const newVideos = [...videos]
      const temp = newVideos[index]
      newVideos[index] = newVideos[index + 1]
      newVideos[index + 1] = temp
      setVideos(newVideos)
    }
  }

  // 저장
  const handleSave = () => {
    localStorage.setItem('videos', JSON.stringify(videos))
    onUpdate(videos)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">영상 관리</h2>
        
        {/* 새 영상 추가 */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-medium mb-3">새 영상 추가</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                영상 제목
              </label>
              <input
                type="text"
                value={newVideo.title}
                onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="영상 제목을 입력하세요"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                영상 URL (YouTube)
              </label>
              <input
                type="url"
                value={newVideo.url}
                onChange={(e) => setNewVideo({...newVideo, url: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                영상 설명 (선택사항)
              </label>
              <input
                type="text"
                value={newVideo.description}
                onChange={(e) => setNewVideo({...newVideo, description: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="영상에 대한 간단한 설명"
              />
            </div>
          </div>
          <button
            onClick={handleAddVideo}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            영상 추가
          </button>
        </div>

        {/* 현재 영상 목록 */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">현재 영상 목록 ({videos.length}개)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {videos.map((video, index) => (
              <div key={video.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    {index + 1}번째 영상
                  </span>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleMoveUp(index)}
                      disabled={index === 0}
                      className="text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed text-sm"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => handleMoveDown(index)}
                      disabled={index === videos.length - 1}
                      className="text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed text-sm"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => handleDeleteVideo(video.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      삭제
                    </button>
                  </div>
                </div>
                {video.thumbnail && (
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-32 object-cover rounded-lg mb-2"
                  />
                )}
                <h4 className="font-semibold text-gray-900 mb-1">{video.title}</h4>
                {video.description && (
                  <p className="text-sm text-gray-600 mb-2">{video.description}</p>
                )}
                <p className="text-xs text-gray-500 truncate">{video.url}</p>
              </div>
            ))}
          </div>
          
          {videos.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>등록된 영상이 없습니다.</p>
              <p className="text-sm">위에서 영상을 추가해주세요.</p>
            </div>
          )}
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  )
}

