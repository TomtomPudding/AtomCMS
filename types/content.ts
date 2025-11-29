// CMSコンテンツの型定義

export type DynamicFieldType = 'select' | 'radio' | 'textarea' | 'text'

export interface DynamicFieldOption {
  label: string
  value: string
}

// 共通のフィールドプロパティ
interface BaseDynamicField {
  id: string
  title: string
  value: string
  required?: boolean
}

// テキストフィールド
export interface TextDynamicField extends BaseDynamicField {
  type: 'text'
}

// テキストエリアフィールド
export interface TextAreaDynamicField extends BaseDynamicField {
  type: 'textarea'
}

// セレクトボックスフィールド
export interface SelectDynamicField extends BaseDynamicField {
  type: 'select'
  options: DynamicFieldOption[]
}

// ラジオボタンフィールド
export interface RadioDynamicField extends BaseDynamicField {
  type: 'radio'
  options: DynamicFieldOption[]
}

// ユニオン型でまとめる
export type DynamicField = 
  | TextDynamicField 
  | TextAreaDynamicField 
  | SelectDynamicField 
  | RadioDynamicField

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
