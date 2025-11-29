'use client'

import { DynamicField, DynamicFieldOption, SelectDynamicField, RadioDynamicField } from '@/types/content'
import Input from '@/components/atoms/Input'
import Label from '@/components/atoms/Label'

interface FieldEditorProps {
  field: DynamicField
  onUpdate: (updates: Partial<DynamicField>) => void
}

export default function FieldEditor({ field, onUpdate }: FieldEditorProps) {

  const handleTitleChange = (newTitle: string) => {
    onUpdate({ title: newTitle })
  }

  const handleRequiredChange = (required: boolean) => {
    onUpdate({ required })
  }

  const handleOptionLabelChange = (index: number, newLabel: string) => {
    if (field.type !== 'select' && field.type !== 'radio') return
    
    const newOptions = [...field.options]
    newOptions[index] = { ...newOptions[index], label: newLabel }
    onUpdate({ options: newOptions } as Partial<SelectDynamicField | RadioDynamicField>)
  }

  const handleAddOption = () => {
    if (field.type !== 'select' && field.type !== 'radio') return
    
    const nextValue = String(field.options.length + 1)
    const newOptions = [...field.options, { label: '', value: nextValue }]
    onUpdate({ options: newOptions } as Partial<SelectDynamicField | RadioDynamicField>)
  }

  const handleRemoveOption = (index: number) => {
    if (field.type !== 'select' && field.type !== 'radio') return
    
    const newOptions = field.options
      .filter((_, i) => i !== index)
      .map((option, i) => ({ ...option, value: String(i + 1) }))
    onUpdate({ options: newOptions } as Partial<SelectDynamicField | RadioDynamicField>)
  }

  return (
    <div className="mb-4">
        <div className="space-y-4 p-4 bg-white rounded-lg border border-indigo-200">
          {/* タイトル編集 */}
          <div>
            <Label>タイトル</Label>
            <Input
              type="text"
              value={field.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="フィールドのタイトルを入力"
            />
          </div>          {/* 必須項目チェック */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id={`required-${field.id}`}
              checked={field.required || false}
              onChange={(e) => handleRequiredChange(e.target.checked)}
              className="rounded border-gray-300"
            />
            <label htmlFor={`required-${field.id}`} className="text-sm text-gray-700">
              必須項目にする
            </label>
          </div>

          {/* 選択肢編集（selectとradioの場合のみ） */}
          {(field.type === 'select' || field.type === 'radio') && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label>選択肢</Label>
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  + 追加
                </button>
              </div>
              <div className="space-y-2">
                {field.options.map((option, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <span className="text-sm text-gray-500 w-8">{index + 1}.</span>
                    <Input
                      type="text"
                      value={option.label}
                      onChange={(e) => handleOptionLabelChange(index, e.target.value)}
                      placeholder="選択肢の表示名"
                      className="flex-1"
                    />
                    {field.options.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveOption(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
    </div>
  )
}
