'use client'

import { useRouter } from 'next/navigation'
import ContentFormTemplate from '@/components/templates/ContentFormTemplate'
import { DynamicField } from '@/types/content'

export default function NewContentPage() {
  const router = useRouter()

  const handleSubmit = async (data: {
    title: string
    body: string
    dynamicFields: DynamicField[]
  }) => {
    try {
      const res = await fetch('/api/contents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (res.ok) {
        alert('コンテンツを作成しました!')
        router.push('/contents')
      } else {
        alert('作成に失敗しました')
      }
    } catch (error) {
      console.error('エラーが発生しました:', error)
      alert('エラーが発生しました')
    }
  }

  return (
    <ContentFormTemplate
      title="コンテンツ新規作成"
      initialData={{ dynamicFields: [] }}
      onSubmit={handleSubmit}
      submitLabel="作成"
    />
  )
}
