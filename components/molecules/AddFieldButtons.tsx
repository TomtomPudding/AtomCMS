'use client'

import IconButton from '@/components/atoms/IconButton'
import { DynamicFieldType } from '@/types/content'

interface AddFieldButtonsProps {
  onAdd: (type: DynamicFieldType) => void
}

const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

export default function AddFieldButtons({ onAdd }: AddFieldButtonsProps) {
  return (
    <div className="p-4 bg-gradient-to-r from-indigo-50 to-cyan-50 rounded-lg border border-indigo-100">
      <p className="text-sm text-gray-700 mb-3 font-medium">フィールドを追加</p>
      <div className="flex flex-wrap gap-2">
        <IconButton 
          icon={<PlusIcon />} 
          variant="indigo"
          onClick={() => onAdd('text')}
        >
          テキスト
        </IconButton>
        <IconButton 
          icon={<PlusIcon />} 
          variant="cyan"
          onClick={() => onAdd('textarea')}
        >
          テキストエリア
        </IconButton>
        <IconButton 
          icon={<PlusIcon />} 
          variant="purple"
          onClick={() => onAdd('select')}
        >
          セレクトボックス
        </IconButton>
        <IconButton 
          icon={<PlusIcon />} 
          variant="pink"
          onClick={() => onAdd('radio')}
        >
          ラジオボタン
        </IconButton>
      </div>
    </div>
  )
}
