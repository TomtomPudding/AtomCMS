// CMSコンテンツの型定義

export type DynamicFieldType = 'select' | 'radio' | 'textarea' | 'text'

export interface DynamicFieldOption {
  label: string
  value: string
}

export interface DynamicField {
  id: string
  type: DynamicFieldType
  label: string
  value: string
  options?: DynamicFieldOption[] // selectとradio用
  required?: boolean
}

export interface Content {
  id: string
  title: string
  body: string
  dynamicFields: DynamicField[]
  createdAt: string
  updatedAt: string
}

export type ContentInput = Omit<Content, 'id' | 'createdAt' | 'updatedAt'>
export type ContentUpdate = Partial<ContentInput>
