'use client'

import Link from 'next/link'
import ContentForm from '@/components/organisms/ContentForm'
import { Content, DynamicField } from '@/types/content'

interface ContentFormTemplateProps {
  title: string
  initialData?: Partial<Content>
  onSubmit: (data: { title: string; body: string; dynamicFields: DynamicField[] }) => void
  submitLabel: string
  loading?: boolean
}

export default function ContentFormTemplate({
  title,
  initialData,
  onSubmit,
  submitLabel,
  loading = false
}: ContentFormTemplateProps) {
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mb-4"></div>
          <p className="text-gray-600 font-medium">読み込み中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Link 
              href="/contents"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                {title}
              </h1>
              <p className="text-sm text-gray-600 mt-0.5">AtomCMS</p>
            </div>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ContentForm
          initialData={initialData}
          onSubmit={onSubmit}
          submitLabel={submitLabel}
        />
      </main>
    </div>
  )
}
