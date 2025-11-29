'use client'

import Link from 'next/link'
import Button from '@/components/atoms/Button'
import ContentTable from '@/components/organisms/ContentTable'
import { Content } from '@/types/content'

interface ContentListTemplateProps {
  contents: Content[]
  onDelete: (id: string) => void
  loading?: boolean
}

export default function ContentListTemplate({ 
  contents, 
  onDelete,
  loading = false 
}: ContentListTemplateProps) {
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
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                AtomCMS
              </h1>
              <p className="text-sm text-gray-600 mt-1">コンテンツ管理システム</p>
            </div>
            <Link href="/contents/new">
              <Button variant="primary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                新規作成
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ContentTable contents={contents} onDelete={onDelete} />
      </main>
    </div>
  )
}
