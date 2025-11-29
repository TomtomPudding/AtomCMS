'use client'

import { useState } from 'react'
import DynamicField from './DynamicField'
import { Content, DynamicField as DynamicFieldType } from '@/types/content'

interface ContentFormProps {
  initialData?: Partial<Content>
  onSubmit: (data: { title: string; body: string; dynamicFields: DynamicFieldType[] }) => void
  submitLabel: string
}

export default function ContentForm({ initialData, onSubmit, submitLabel }: ContentFormProps) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [body, setBody] = useState(initialData?.body || '')
  const [dynamicFields, setDynamicFields] = useState<DynamicFieldType[]>(
    initialData?.dynamicFields || []
  )

  const handleDynamicFieldChange = (id: string, value: string) => {
    setDynamicFields((prev) =>
      prev.map((field) =>
        field.id === id ? { ...field, value } : field
      )
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ title, body, dynamicFields })
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          タイトル
          <span className="text-red-500 ml-1">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="タイトルを入力してください"
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          本文
          <span className="text-red-500 ml-1">*</span>
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={10}
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="本文を入力してください"
        />
      </div>

      {dynamicFields.length > 0 && (
        <div className="mb-6 border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">動的フィールド</h3>
          {dynamicFields.map((field) => (
            <DynamicField
              key={field.id}
              field={field}
              onChange={handleDynamicFieldChange}
            />
          ))}
        </div>
      )}

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
        >
          キャンセル
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
