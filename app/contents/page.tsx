'use client'

import { useEffect, useState } from 'react'
import ContentListTemplate from '@/components/templates/ContentListTemplate'
import { Content } from '@/types/content'

export default function ContentsPage() {
  const [contents, setContents] = useState<Content[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchContents()
  }, [])

  const fetchContents = async () => {
    try {
      const res = await fetch('/api/contents')
      const data = await res.json()
      setContents(data.contents || [])
    } catch (error) {
      console.error('コンテンツの取得に失敗しました:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('本当に削除しますか?')) return

    try {
      await fetch(`/api/contents/${id}`, {
        method: 'DELETE',
      })
      fetchContents()
    } catch (error) {
      console.error('削除に失敗しました:', error)
    }
  }

  return (
    <ContentListTemplate
      contents={contents}
      onDelete={handleDelete}
      loading={loading}
    />
  )
}
