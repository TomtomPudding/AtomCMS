import { Hono } from 'hono'
import { handle } from 'hono/vercel'

const app = new Hono().basePath('/api')

// コンテンツ一覧取得
app.get('/contents', async (c) => {
  // TODO: データベースからコンテンツ一覧を取得する処理を実装
  return c.json({
    contents: []
  })
})

// コンテンツ詳細取得
app.get('/contents/:id', async (c) => {
  const id = c.req.param('id')
  // TODO: データベースから特定のコンテンツを取得する処理を実装
  return c.json({
    content: null
  })
})

// コンテンツ登録
app.post('/contents', async (c) => {
  const body = await c.req.json()
  // TODO: データベースに新規コンテンツを登録する処理を実装
  return c.json({
    message: 'Content created',
    content: body
  }, 201)
})

// コンテンツ更新
app.put('/contents/:id', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json()
  // TODO: データベースの既存コンテンツを更新する処理を実装
  return c.json({
    message: 'Content updated',
    content: body
  })
})

// コンテンツ削除
app.delete('/contents/:id', async (c) => {
  const id = c.req.param('id')
  // TODO: データベースから特定のコンテンツを削除する処理を実装
  return c.json({
    message: 'Content deleted'
  })
})

export const GET = handle(app)
export const POST = handle(app)
export const PUT = handle(app)
export const DELETE = handle(app)
