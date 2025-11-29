'use client'

import { DynamicField as DynamicFieldType } from '@/types/content'
import TextField from './fields/TextField'
import TextAreaField from './fields/TextAreaField'
import SelectField from './fields/SelectField'
import RadioField from './fields/RadioField'

interface DynamicFieldProps {
  field: DynamicFieldType
  onChange: (id: string, value: string) => void
}

export default function DynamicField({ field, onChange }: DynamicFieldProps) {
  switch (field.type) {
    case 'text':
      return <TextField field={field} onChange={onChange} />
    case 'textarea':
      return <TextAreaField field={field} onChange={onChange} />
    case 'select':
      return <SelectField field={field} onChange={onChange} />
    case 'radio':
      return <RadioField field={field} onChange={onChange} />
    default:
      return null
  }
}
