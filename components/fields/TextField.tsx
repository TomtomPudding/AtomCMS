'use client'

import { DynamicField } from '@/types/content'

interface TextFieldProps {
  field: DynamicField
  onChange: (id: string, value: string) => void
}

export default function TextField({ field, onChange }: TextFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(field.id, e.target.value)
  }

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type="text"
        value={field.value}
        onChange={handleChange}
        required={field.required}
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder={`${field.label}を入力してください`}
      />
    </div>
  )
}
