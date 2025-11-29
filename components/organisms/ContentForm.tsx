'use client'

import { useState } from 'react'
import { Content, DynamicField } from '@/types/content'
import TextField from '@/components/molecules/TextField'
import TextAreaField from '@/components/molecules/TextAreaField'
import DynamicFieldGroup from '@/components/organisms/DynamicFieldGroup'
import Button from '@/components/atoms/Button'

interface ContentFormProps {
  initialData?: Partial<Content>
  onSubmit: (data: { title: string; body: string; dynamicFields: DynamicField[] }) => void
  submitLabel: string
}

export default function ContentForm({ initialData, onSubmit, submitLabel }: ContentFormProps) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [body, setBody] = useState(initialData?.body || '')
  const [dynamicFields, setDynamicFields] = useState<DynamicField[]>(
    initialData?.dynamicFields || []
  )

  const handleDynamicFieldChange = (id: string, value: string) => {
    setDynamicFields((prev) =>
      prev.map((field) =>
        field.id === id ? { ...field, value } : field
      )
    )
  }

  const handleAddField = (field: DynamicField) => {
    setDynamicFields((prev) => [...prev, field])
  }

  const handleRemoveField = (id: string) => {
    setDynamicFields((prev) => prev.filter((field) => field.id !== id))
  }

  const handleUpdateField = (id: string, updates: Partial<DynamicField>) => {
    setDynamicFields((prev) =>
      prev.map((field) =>
        field.id === id ? { ...field, ...updates } as DynamicField : field
      )
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ title, body, dynamicFields })
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <div className="space-y-6">
        <TextField
          label="タイトル"
          value={title}
          onChange={setTitle}
          required
        />

        <TextAreaField
          label="本文"
          value={body}
          onChange={setBody}
          required
          rows={10}
        />

        <DynamicFieldGroup
          fields={dynamicFields}
          onChange={handleDynamicFieldChange}
          onAdd={handleAddField}
          onRemove={handleRemoveField}
          onUpdateField={handleUpdateField}
        />
      </div>

      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200">
        <Button
          type="button"
          variant="secondary"
          onClick={() => window.history.back()}
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          キャンセル
        </Button>
        <Button type="submit" variant="primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}
