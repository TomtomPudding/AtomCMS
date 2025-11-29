'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import ContentFormTemplate from '@/components/templates/ContentFormTemplate'
import { Content, DynamicField } from '@/types/content'

export default function EditContentPage() {
  const router = useRouter()
  const params = useParams()
  const [content, setContent] = useState<Content | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const res = await fetch(`/api/contents/${params.id}`)
      const data = await res.json()
      setContent(data.content)
    } catch (error) {
      console.error('コンテンツの取得に失敗しました:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (data: {
    title: string
    body: string
    dynamicFields: DynamicField[]
  }) => {
    try {
      const res = await fetch(`/api/contents/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        alert('コンテンツを更新しました!')
        router.push('/contents')
      } else {
        alert('更新に失敗しました')
      }
    } catch (error) {
      console.error('エラーが発生しました:', error)
      alert('エラーが発生しました')
    }
  }

  if (!content && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">コンテンツが見つかりませんでした</div>
      </div>
    )
  }

  return (
    <ContentFormTemplate
      title="コンテンツ編集"
      initialData={content || undefined}
      onSubmit={handleSubmit}
      submitLabel="更新"
      loading={loading}
    />
  )
}
