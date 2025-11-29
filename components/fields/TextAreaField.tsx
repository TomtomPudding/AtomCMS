'use client'

import { DynamicField } from '@/types/content'

interface TextAreaFieldProps {
  field: DynamicField
  onChange: (id: string, value: string) => void
}

export default function TextAreaField({ field, onChange }: TextAreaFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(field.id, e.target.value)
  }

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea
        value={field.value}
        onChange={handleChange}
        required={field.required}
        rows={5}
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder={`${field.label}を入力してください`}
      />
    </div>
  )
}
