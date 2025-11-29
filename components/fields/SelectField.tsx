'use client'

import { DynamicField } from '@/types/content'

interface SelectFieldProps {
  field: DynamicField
  onChange: (id: string, value: string) => void
}

export default function SelectField({ field, onChange }: SelectFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(field.id, e.target.value)
  }

  if (field.type !== 'select') return null

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.title}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select
        value={field.value}
        onChange={handleChange}
        required={field.required}
        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">選択してください</option>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
