'use client'

import { DynamicField, DynamicFieldType } from '@/types/content'
import TextField from '@/components/molecules/TextField'
import TextAreaField from '@/components/molecules/TextAreaField'
import SelectField from '@/components/molecules/SelectField'
import RadioField from '@/components/molecules/RadioField'
import AddFieldButtons from '@/components/molecules/AddFieldButtons'
import FieldEditor from '@/components/molecules/FieldEditor'

interface DynamicFieldGroupProps {
  fields: DynamicField[]
  onChange: (id: string, value: string) => void
  onAdd: (field: DynamicField) => void
  onRemove: (id: string) => void
  onUpdateField: (id: string, updates: Partial<DynamicField>) => void
}

export default function DynamicFieldGroup({ fields, onChange, onAdd, onRemove, onUpdateField }: DynamicFieldGroupProps) {
  const generateId = () => {
    return `field_${Math.random().toString(36).substring(2, 15)}`
  }



  const handleAddField = (type: DynamicFieldType) => {
    let newField: DynamicField
    
    switch (type) {
      case 'text':
        newField = {
          id: generateId(),
          type: 'text',
          title: '',
          value: '',
          required: false
        }
        break
      case 'textarea':
        newField = {
          id: generateId(),
          type: 'textarea',
          title: '',
          value: '',
          required: false
        }
        break
      case 'select':
        newField = {
          id: generateId(),
          type: 'select',
          title: '',
          value: '',
          required: false,
          options: [
            { label: '選択肢1', value: 'option1' },
            { label: '選択肢2', value: 'option2' }
          ]
        }
        break
      case 'radio':
        newField = {
          id: generateId(),
          type: 'radio',
          title: '',
          value: '',
          required: false,
          options: [
            { label: '選択肢1', value: 'option1' },
            { label: '選択肢2', value: 'option2' }
          ]
        }
        break
    }
    
    onAdd(newField)
  }

  return (
    <div className="border-t pt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">動的フィールド</h3>
      </div>
      
      {/* 追加ボタン */}
      <div className="mb-6">
        <AddFieldButtons onAdd={handleAddField} />
      </div>

      {/* フィールド一覧 */}
      {fields.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-sm">動的フィールドはまだありません</p>
          <p className="text-xs text-gray-400 mt-1">上のボタンから追加してください</p>
        </div>
      ) : (
        <div className="space-y-4">
          {fields.map((field) => (
            <div key={field.id} className="relative p-4 bg-gray-50 rounded-lg border border-gray-200">
              <button
                type="button"
                onClick={() => onRemove(field.id)}
                className="absolute top-4 right-4 p-1.5 text-red-600 hover:bg-red-100 rounded-md transition-colors z-10"
                title="削除"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              
              {/* フィールド設定エディター */}
              <FieldEditor 
                field={field} 
                onUpdate={(updates) => onUpdateField(field.id, updates)}
              />
              
              {/* フィールドプレビュー */}
              {(() => {
                switch (field.type) {
                  case 'text':
                    return (
                      <TextField
                        id={field.id}
                        label=""
                        value={field.value}
                        onChange={(value) => onChange(field.id, value)}
                        required={false}
                      />
                    )
                  case 'textarea':
                    return (
                      <TextAreaField
                        id={field.id}
                        label=""
                        value={field.value}
                        onChange={(value) => onChange(field.id, value)}
                        required={false}
                      />
                    )
                  case 'select':
                    return (
                      <SelectField
                        id={field.id}
                        label=""
                        value={field.value}
                        onChange={(value) => onChange(field.id, value)}
                        options={field.options}
                        required={false}
                      />
                    )
                  case 'radio':
                    return (
                      <RadioField
                        id={field.id}
                        label=""
                        name={field.id}
                        value={field.value}
                        onChange={(value) => onChange(field.id, value)}
                        options={field.options}
                        required={false}
                      />
                    )
                  default:
                    return null
                }
              })()}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
