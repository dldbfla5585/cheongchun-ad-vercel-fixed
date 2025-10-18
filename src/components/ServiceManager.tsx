'use client'

import { useState, useEffect } from 'react'

interface ServiceItem {
  id: number
  title: string
  description: string
  features: string[]
  icon: string
  color: string
}

interface ServiceManagerProps {
  onClose: () => void
  onUpdate: (services: ServiceItem[]) => void
}

export default function ServiceManager({ onClose, onUpdate }: ServiceManagerProps) {
  const [services, setServices] = useState<ServiceItem[]>([])
  const [editingService, setEditingService] = useState<ServiceItem | null>(null)
  const [newService, setNewService] = useState<Partial<ServiceItem>>({
    title: '',
    description: '',
    features: [''],
    icon: '💡',
    color: 'from-yellow-400 to-orange-500'
  })
  const [newFeature, setNewFeature] = useState('')

  const colorOptions = [
    { value: 'from-yellow-400 to-orange-500', label: '노란색-주황색' },
    { value: 'from-blue-400 to-blue-600', label: '파란색' },
    { value: 'from-cyan-400 to-cyan-600', label: '청록색' },
    { value: 'from-red-400 to-red-600', label: '빨간색' },
    { value: 'from-green-400 to-green-600', label: '초록색' },
    { value: 'from-purple-400 to-purple-600', label: '보라색' },
    { value: 'from-pink-400 to-pink-600', label: '분홍색' },
    { value: 'from-indigo-400 to-indigo-600', label: '남색' },
  ]

  const iconOptions = ['💡', '📋', '🔮', '🏷️', '⚡', '🎯', '💎', '🔧', '📊', '🌟', '🚀', '⭐']

  useEffect(() => {
    // 기존 서비스 로드
    const savedServices = localStorage.getItem('services')
    if (savedServices) {
      setServices(JSON.parse(savedServices))
    }
  }, [])

  // 새 서비스 추가
  const handleAddService = () => {
    if (!newService.title || !newService.description) {
      alert('제목과 설명을 입력해주세요.')
      return
    }

    const service: ServiceItem = {
      id: Date.now(),
      title: newService.title,
      description: newService.description,
      features: newService.features?.filter(f => f.trim() !== '') || [],
      icon: newService.icon || '💡',
      color: newService.color || 'from-yellow-400 to-orange-500'
    }

    const updatedServices = [...services, service]
    setServices(updatedServices)
    setNewService({ title: '', description: '', features: [''], icon: '💡', color: 'from-yellow-400 to-orange-500' })
  }

  // 서비스 수정
  const handleEditService = (service: ServiceItem) => {
    setEditingService(service)
    setNewService(service)
  }

  // 서비스 업데이트
  const handleUpdateService = () => {
    if (!editingService || !newService.title || !newService.description) {
      alert('제목과 설명을 입력해주세요.')
      return
    }

    const updatedServices = services.map(service =>
      service.id === editingService.id
        ? {
            ...service,
            title: newService.title || '',
            description: newService.description || '',
            features: newService.features?.filter(f => f.trim() !== '') || [],
            icon: newService.icon || '💡',
            color: newService.color || 'from-yellow-400 to-orange-500'
          }
        : service
    )

    setServices(updatedServices)
    setEditingService(null)
    setNewService({ title: '', description: '', features: [''], icon: '💡', color: 'from-yellow-400 to-orange-500' })
  }

  // 서비스 삭제
  const handleDeleteService = (id: number) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      const updatedServices = services.filter(service => service.id !== id)
      setServices(updatedServices)
    }
  }

  // 특징 추가
  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setNewService({
        ...newService,
        features: [...(newService.features || []), newFeature.trim()]
      })
      setNewFeature('')
    }
  }

  // 특징 삭제
  const handleRemoveFeature = (index: number) => {
    const updatedFeatures = newService.features?.filter((_, i) => i !== index) || []
    setNewService({ ...newService, features: updatedFeatures })
  }

  // 서비스 순서 변경 (위로)
  const handleMoveUp = (index: number) => {
    if (index > 0) {
      const newServices = [...services]
      const temp = newServices[index]
      newServices[index] = newServices[index - 1]
      newServices[index - 1] = temp
      setServices(newServices)
    }
  }

  // 서비스 순서 변경 (아래로)
  const handleMoveDown = (index: number) => {
    if (index < services.length - 1) {
      const newServices = [...services]
      const temp = newServices[index]
      newServices[index] = newServices[index + 1]
      newServices[index + 1] = temp
      setServices(newServices)
    }
  }

  // 저장
  const handleSave = () => {
    localStorage.setItem('services', JSON.stringify(services))
    onUpdate(services)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">주요업무 관리</h2>
        
        {/* 새 서비스 추가/수정 폼 */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-medium mb-3">
            {editingService ? '서비스 수정' : '새 서비스 추가'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                서비스명
              </label>
              <input
                type="text"
                value={newService.title || ''}
                onChange={(e) => setNewService({...newService, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="예: LED간판"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                아이콘
              </label>
              <div className="flex flex-wrap gap-2">
                {iconOptions.map(icon => (
                  <button
                    key={icon}
                    onClick={() => setNewService({...newService, icon})}
                    className={`w-10 h-10 text-2xl rounded-md border-2 ${
                      newService.icon === icon ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                색상
              </label>
              <select
                value={newService.color || ''}
                onChange={(e) => setNewService({...newService, color: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {colorOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                설명
              </label>
              <textarea
                value={newService.description || ''}
                onChange={(e) => setNewService({...newService, description: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="서비스에 대한 설명을 입력하세요"
              />
            </div>
          </div>
          
          {/* 특징 관리 */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              특징
            </label>
            <div className="space-y-2">
              {newService.features?.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => {
                      const updatedFeatures = [...(newService.features || [])]
                      updatedFeatures[index] = e.target.value
                      setNewService({...newService, features: updatedFeatures})
                    }}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="특징을 입력하세요"
                  />
                  <button
                    onClick={() => handleRemoveFeature(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    삭제
                  </button>
                </div>
              ))}
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="새 특징 추가"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddFeature()}
                />
                <button
                  onClick={handleAddFeature}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  추가
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4 mt-4">
            {editingService && (
              <button
                onClick={() => {
                  setEditingService(null)
                  setNewService({ title: '', description: '', features: [''], icon: '💡', color: 'from-yellow-400 to-orange-500' })
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                취소
              </button>
            )}
            <button
              onClick={editingService ? handleUpdateService : handleAddService}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {editingService ? '수정' : '추가'}
            </button>
          </div>
        </div>

        {/* 현재 서비스 목록 */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">현재 서비스 목록 ({services.length}개)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div key={service.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    {index + 1}번째 서비스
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
                      disabled={index === services.length - 1}
                      className="text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed text-sm"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => handleEditService(service)}
                      className="text-green-600 hover:text-green-800 text-sm"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => handleDeleteService(service.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      삭제
                    </button>
                  </div>
                </div>
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-2xl">{service.icon}</span>
                  <div className={`w-8 h-8 rounded bg-gradient-to-r ${service.color}`}></div>
                  <h4 className="font-semibold text-gray-900">{service.title}</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                <div className="text-xs text-gray-500">
                  특징: {service.features.join(', ')}
                </div>
              </div>
            ))}
          </div>
          
          {services.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>등록된 서비스가 없습니다.</p>
              <p className="text-sm">위에서 서비스를 추가해주세요.</p>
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
