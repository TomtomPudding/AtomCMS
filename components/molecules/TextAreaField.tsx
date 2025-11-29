'use client'

import Label from '@/components/atoms/Label'
import TextArea from '@/components/atoms/TextArea'

interface TextAreaFieldProps {
  id?: string
  label: string
  value: string
  onChange: (value: string) => void
  required?: boolean
  rows?: number
  error?: boolean
  errorMessage?: string
}

export default function TextAreaField({
  id,
  label,
  value,
  onChange,
  required = false,
  rows = 5,
  error = false,
  errorMessage
}: TextAreaFieldProps) {
  return (
    <div className="mb-4">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <TextArea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={label || "テキストを入力"}
        rows={rows}
        error={error}
      />
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
      )}
    </div>
  )
}
