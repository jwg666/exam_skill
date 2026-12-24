export default defineEventHandler(async (event) => {
  const db = useDb()
  // 测评题库（MBTI/IQ）置顶展示，其余按创建时间
  const [rows] = await db.query(
    "SELECT * FROM banks ORDER BY (kind = 'assessment') DESC, created_at ASC"
  )
  return rows as any[]
})
