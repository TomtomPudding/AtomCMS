'use client'

import { DynamicField } from '@/types/content'

interface RadioFieldProps {
  field: DynamicField
  onChange: (id: string, value: string) => void
}

export default function RadioField({ field, onChange }: RadioFieldProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(field.id, e.target.value)
  }

  if (field.type !== 'radio') return null

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.title}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="space-y-2">
        {field.options.map((option) => (
          <label key={option.value} className="flex items-center">
            <input
              type="radio"
              name={field.id}
              value={option.value}
              checked={field.value === option.value}
              onChange={handleChange}
              required={field.required}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
