import { useEffect, useState } from 'react'

function Practice15() {
  return (
    <div className="page">
      <h1>실습 15: POST / PATCH / DELETE로 CRUD 완성</h1>
      <p className="page-subtitle">
        챕터 4-1. POST · 4-2. PUT/PATCH · 4-3. DELETE 학습 후
      </p>

      <div
        className="practice-card"
        style={{ marginBottom: 16, fontSize: 13, color: 'var(--text)' }}
      >
        💡 JSONPlaceholder는 실제로 서버 데이터를 바꾸지 않고 "성공 응답"만 돌려줍니다.
        이 실습에서는 응답 객체를 받아 로컬 state를 업데이트하는 패턴에 집중하세요.
      </div>

      <Problem1 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem3 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem4 />
    </div>
  )
}

function Problem1() {
  const [posts, setPosts] = useState([])
  const [form, setForm] = useState({ title: '', body: '' })

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((res) => res.json())
      .then(setPosts)
  }, [])

  // ✅ 정답: POST 후 응답을 받아 목록 맨 앞에 추가, 폼 초기화
  async function handleSubmit(e) {
    e.preventDefault()

    const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, userId: 1 }),
    })
    if (!res.ok) return
    const createdPost = await res.json()

    setPosts((prev) => [createdPost, ...prev])
    setForm({ title: '', body: '' })
  }

  return (
    <div className="exercise">
      <h3>문제 1: 새 게시글 작성 → 목록 맨 앞에 추가</h3>
      <p>폼 제출 시 서버가 돌려준 id(101)를 포함한 새 게시글이 목록 맨 위에 즉시 추가됩니다.</p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 520 }}
      >
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="제목"
          required
        />
        <textarea
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          placeholder="내용"
          rows={3}
          style={{
            padding: 8,
            border: '1px solid var(--border)',
            borderRadius: 6,
            background: 'var(--bg)',
            color: 'var(--text-h)',
            fontFamily: 'inherit',
            fontSize: 14,
          }}
          required
        />
        <button type="submit">작성</button>
      </form>

      <ul className="practice-list" style={{ marginTop: 12 }}>
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 작성 후 폼이 비워지고, id가 101인 새 게시글이 목록 맨 앞에 추가됩니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [posts, setPosts] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ title: '', body: '' })

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((res) => res.json())
      .then(setPosts)
  }, [])

  function startEdit(post) {
    setEditingId(post.id)
    setEditForm({ title: post.title, body: post.body })
  }

  function cancelEdit() {
    setEditingId(null)
  }

  // ✅ 정답: PATCH로 부분 업데이트 후 map으로 해당 항목만 교체
  async function saveEdit(postId) {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      },
    )
    if (!res.ok) return
    const updated = await res.json()

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, ...updated } : post,
      ),
    )
    setEditingId(null)
  }

  return (
    <div className="exercise">
      <h3>문제 2: 게시글 인라인 수정 (PATCH + map)</h3>
      <p>각 게시글의 "수정" 버튼을 눌러 제목·본문을 편집하고 저장하세요.</p>

      <ul className="practice-list">
        {posts.map((post) =>
          editingId === post.id ? (
            <li
              key={post.id}
              style={{ flexDirection: 'column', alignItems: 'stretch', gap: 6 }}
            >
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              />
              <textarea
                value={editForm.body}
                onChange={(e) => setEditForm({ ...editForm, body: e.target.value })}
                rows={2}
                style={{
                  padding: 6,
                  border: '1px solid var(--border)',
                  borderRadius: 6,
                  background: 'var(--bg)',
                  color: 'var(--text-h)',
                  fontFamily: 'inherit',
                  fontSize: 13,
                }}
              />
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => saveEdit(post.id)}>저장</button>
                <button onClick={cancelEdit}>취소</button>
              </div>
            </li>
          ) : (
            <li key={post.id}>
              <span style={{ flex: 1 }}>
                <strong>#{post.id}</strong> {post.title}
              </span>
              <button onClick={() => startEdit(post)}>수정</button>
            </li>
          ),
        )}
      </ul>

      <p className="expected">
        기대 결과: "수정" 클릭 시 인라인 편집 폼, "저장" 시 해당 항목만 새 값으로 교체됩니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then((res) => res.json())
      .then(setPosts)
  }, [])

  // ✅ 정답: confirm 확인 후 DELETE → filter로 로컬에서 제거
  async function handleDelete(postId) {
    if (!window.confirm('정말 삭제하시겠습니까?')) return

    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      { method: 'DELETE' },
    )
    if (!res.ok) return

    setPosts((prev) => prev.filter((post) => post.id !== postId))
  }

  return (
    <div className="exercise">
      <h3>문제 3: 삭제 — filter 방식</h3>
      <p>DELETE 요청 성공 시 로컬 목록에서만 해당 항목을 제거합니다.</p>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
            <button onClick={() => handleDelete(post.id)}>삭제</button>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 확인 창에서 "확인"을 누르면 해당 항목이 목록에서 사라집니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [posts, setPosts] = useState([])
  const [loadCount, setLoadCount] = useState(0)

  // ✅ 정답: loadPosts를 별도 함수로 분리해 초기 로드와 삭제 후 재호출에 재사용
  async function loadPosts() {
    const res = await fetch(
      'https://jsonplaceholder.typicode.com/posts?_limit=5',
    )
    const data = await res.json()
    setPosts(data)
    setLoadCount((prev) => prev + 1)
  }

  useEffect(() => {
    loadPosts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleDelete(postId) {
    if (!window.confirm('정말 삭제하시겠습니까?')) return

    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      { method: 'DELETE' },
    )
    if (!res.ok) return

    // ✅ 정답: filter 대신 loadPosts로 목록 전체 재조회
    await loadPosts()
  }

  return (
    <div className="exercise">
      <h3>문제 4: 삭제 — Refetch 방식</h3>
      <p>DELETE 요청 후 loadPosts()를 재호출해 목록을 통째로 갱신합니다.</p>

      <div className="toolbar">
        <button onClick={loadPosts}>🔄 수동 새로고침</button>
        <span style={{ alignSelf: 'center', fontSize: 13 }}>
          loadPosts 호출 횟수: {loadCount}
        </span>
      </div>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
            <button onClick={() => handleDelete(post.id)}>삭제</button>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 삭제 시 DELETE + GET 두 요청이 나갑니다. 호출 횟수 카운터가 1씩 올라갑니다.
      </p>
    </div>
  )
}

export default Practice15
