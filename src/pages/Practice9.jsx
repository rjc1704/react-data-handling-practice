import { useEffect, useState } from 'react'

function Practice9() {
  return (
    <div className="page">
      <h1>실습 9: 로딩 + 에러 처리 4단계 렌더링</h1>
      <p className="page-subtitle">
        챕터 2-8. 로딩 상태 관리 · 2-9. 에러 처리 학습 후
      </p>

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
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  // ✅ 정답: try/finally로 감싸 성공/실패 상관없이 로딩 해제
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await res.json()
        setUsers(data)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  // ✅ 정답: 로딩 중엔 early return
  if (isLoading) {
    return <div className="exercise">⏳ 로딩 중...</div>
  }

  return (
    <div className="exercise">
      <h3>문제 1: 로딩 중 표시하기 (try/finally)</h3>
      <p>데이터를 받는 동안 "로딩 중..." 메시지를 표시합니다.</p>

      <ul className="practice-list">
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span style={{ color: 'var(--text)', fontSize: 13 }}>{user.email}</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 페이지 진입 시 "⏳ 로딩 중..."이 먼저 보인 뒤, 사용자 10명이 표시됩니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [useValidUrl, setUseValidUrl] = useState(true)
  const [post, setPost] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      setError(null)
      setPost(null)
      try {
        const url = useValidUrl
          ? 'https://jsonplaceholder.typicode.com/posts/1'
          : 'https://jsonplaceholder.typicode.com/invalid-endpoint-404'

        const res = await fetch(url)

        // ✅ 정답: fetch는 4xx/5xx를 에러로 취급 안 함 → res.ok 체크 후 직접 throw
        if (!res.ok) {
          throw new Error(`요청 실패 (status: ${res.status})`)
        }

        const data = await res.json()
        setPost(data)
      } catch (err) {
        // ✅ 정답: err.message를 state에 저장
        setError(err.message)
      }
    }
    load()
  }, [useValidUrl])

  return (
    <div className="exercise">
      <h3>문제 2: 잘못된 URL에서 response.ok 체크하기</h3>
      <p>"정상 URL"에서는 1번 게시글을 보여주고, "잘못된 URL"로 전환하면 에러 메시지가 표시돼야 합니다.</p>

      <div className="toolbar">
        <button
          className={useValidUrl ? 'active' : ''}
          onClick={() => setUseValidUrl(true)}
        >
          ✅ 정상 URL
        </button>
        <button
          className={!useValidUrl ? 'active' : ''}
          onClick={() => setUseValidUrl(false)}
        >
          ❌ 잘못된 URL
        </button>
      </div>

      {error && (
        <div
          className="practice-card"
          style={{ borderColor: 'crimson', color: 'crimson' }}
        >
          ⚠️ {error}
        </div>
      )}

      {post && (
        <div className="practice-card">
          <h4 style={{ margin: '0 0 6px' }}>{post.title}</h4>
          <p style={{ fontSize: 14 }}>{post.body}</p>
        </div>
      )}

      <p className="expected">
        기대 결과: 정상 URL → 게시글 1번 표시, 잘못된 URL → "⚠️ 요청 실패 (status: 404)" 에러 메시지 표시.
      </p>
    </div>
  )
}

function Problem3() {
  const [mode, setMode] = useState('success')
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      setIsLoading(true)
      setError(null)
      setPosts([])
      try {
        let url = 'https://jsonplaceholder.typicode.com/posts?_limit=5'
        if (mode === 'error') url = 'https://jsonplaceholder.typicode.com/invalid-404'
        if (mode === 'empty') url = 'https://jsonplaceholder.typicode.com/posts?userId=9999'

        const res = await fetch(url)
        if (!res.ok) throw new Error(`요청 실패 (status: ${res.status})`)
        const data = await res.json()
        setPosts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [mode])

  return (
    <div className="exercise">
      <h3>문제 3: 4단계 early return 완성하기</h3>
      <p>버튼으로 시나리오를 전환해 보세요. Content 영역에서 4단계 early return을 구현했습니다.</p>

      <div className="toolbar">
        <button
          className={mode === 'success' ? 'active' : ''}
          onClick={() => setMode('success')}
        >
          ✅ 정상 (5개)
        </button>
        <button
          className={mode === 'error' ? 'active' : ''}
          onClick={() => setMode('error')}
        >
          ❌ 에러
        </button>
        <button
          className={mode === 'empty' ? 'active' : ''}
          onClick={() => setMode('empty')}
        >
          📭 빈 데이터
        </button>
      </div>

      <Content posts={posts} isLoading={isLoading} error={error} />

      <p className="expected">
        기대 결과: 정상/에러/빈 데이터에 따라 서로 다른 메시지가 표시되며, 전환 시 "⏳ 로딩 중..."이 잠깐 보입니다.
      </p>
    </div>
  )
}

// ✅ 정답: 순서대로 early return — 로딩 → 에러 → 빈 → 정상
function Content({ posts, isLoading, error }) {
  if (isLoading) return <p>⏳ 로딩 중...</p>
  if (error) return <p style={{ color: 'crimson' }}>⚠️ {error}</p>
  if (posts.length === 0) return <p>📭 게시글이 없습니다</p>

  return (
    <ul className="practice-list">
      {posts.map((post) => (
        <li key={post.id}>
          <span>
            <strong>#{post.id}</strong> {post.title}
          </span>
        </li>
      ))}
    </ul>
  )
}

function Problem4() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  // ✅ 정답: try/finally로 로딩 flag 관리, 시작 시 true / 끝에서 false
  async function loadUsers() {
    setIsLoading(true)
    try {
      const res = await fetch(
        'https://jsonplaceholder.typicode.com/users?_limit=5',
      )
      const data = await res.json()
      // 일부러 약간의 지연으로 로딩 체감을 늘림
      await new Promise((r) => setTimeout(r, 600))
      setUsers(data)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="exercise">
      <h3>문제 4: 로딩 중엔 버튼 비활성화</h3>
      <p>
        "사용자 불러오기" 버튼을 연타해도 한 번에 하나의 요청만 보내지도록 disabled로 막으세요.
      </p>

      <div className="toolbar">
        {/* ✅ 정답: disabled로 중복 요청 방지 + 문구 전환 */}
        <button onClick={loadUsers} disabled={isLoading}>
          {isLoading ? '불러오는 중...' : '사용자 불러오기'}
        </button>
      </div>

      <ul className="practice-list">
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 버튼 클릭 시 "불러오는 중..."으로 바뀌며 비활성화되고, 응답 도착 후 다시 활성화됩니다.
      </p>
    </div>
  )
}

export default Practice9
