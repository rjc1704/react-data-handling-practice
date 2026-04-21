import { useEffect, useState } from 'react'

function Practice5() {
  return (
    <div className="page">
      <h1>실습 5: useEffect + fetch로 초기 데이터 가져오기</h1>
      <p className="page-subtitle">
        챕터 2-1. fetch · 2-2. useEffect 초기 데이터 · 2-3. useEffect 자세히 학습 후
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

  // ✅ 정답: useEffect 내부에 async 함수를 선언 후 즉시 호출, 의존성 []로 최초 1회만 실행
  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await res.json()
      setUsers(data)
    }
    fetchUsers()
  }, [])

  return (
    <div className="exercise">
      <h3>문제 1: 사용자 목록 가져오기</h3>
      <p>
        <code>https://jsonplaceholder.typicode.com/users</code>에서 10명의 사용자를 불러와 화면에 표시하세요.
      </p>

      <ul className="practice-list">
        {users.map((user) => (
          <li key={user.id}>
            <span>
              <strong>{user.name}</strong>
              <span style={{ color: 'var(--text)', marginLeft: 8, fontSize: 13 }}>
                {user.email}
              </span>
            </span>
            <span className="badge">{user.company?.name}</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 페이지 진입 시 사용자 10명이 이름·이메일·회사명과 함께 목록으로 보여야 합니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [userId, setUserId] = useState(1)
  const [posts, setPosts] = useState([])

  // ✅ 정답: 의존성 [userId]로 userId 변경 시 재요청
  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
      )
      const data = await res.json()
      setPosts(data)
    }
    fetchPosts()
  }, [userId])

  return (
    <div className="exercise">
      <h3>문제 2: 선택한 사용자의 게시글 가져오기</h3>
      <p>사용자 id를 바꾸면 해당 사용자의 게시글만 다시 불러와 화면이 갱신되어야 합니다.</p>

      <div className="toolbar">
        <label>
          사용자 ID:&nbsp;
          <select
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5].map((id) => (
              <option key={id} value={id}>
                {id}번
              </option>
            ))}
          </select>
        </label>
        <span style={{ alignSelf: 'center', fontSize: 13 }}>
          가져온 게시글 {posts.length}개
        </span>
      </div>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span style={{ flex: 1 }}>{post.title}</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: userId를 바꿀 때마다 목록이 초기화되고 해당 사용자의 게시글만 새로 표시됩니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(true)

  // ✅ 정답: setInterval + clearInterval cleanup, isRunning 의존
  useEffect(() => {
    if (!isRunning) return
    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timerId)
  }, [isRunning])

  return (
    <div className="exercise">
      <h3>문제 3: 1초마다 증가하는 타이머 (cleanup 필수)</h3>
      <p>시작/정지를 토글할 수 있는 초 단위 타이머를 만들고, cleanup으로 interval을 정리하세요.</p>

      <div className="practice-card" style={{ fontSize: 28, textAlign: 'center' }}>
        {seconds}초
      </div>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? '정지' : '시작'}
        </button>
        <button onClick={() => setSeconds(0)}>리셋</button>
      </div>

      <p className="expected">
        기대 결과: 시작 시 1초마다 값이 증가하고, 정지하면 멈춥니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [keyword, setKeyword] = useState('')
  const [results, setResults] = useState([])

  // ✅ 정답: Hook은 최상단, 조건은 Effect 본문 첫 줄에서 early return
  useEffect(() => {
    if (keyword.length < 2) {
      setResults([])
      return
    }

    async function search() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?title_like=${keyword}`,
      )
      const data = await res.json()
      setResults(data)
    }
    search()
  }, [keyword])

  return (
    <div className="exercise">
      <h3>문제 4: 검색어가 2글자 이상일 때만 검색 요청</h3>
      <p>
        입력한 검색어가 2글자 미만이면 요청을 보내지 말고, 2글자 이상일 때만
        <code>/posts?title_like=...</code>로 검색하세요.
      </p>

      <div className="toolbar">
        <input
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="영문 단어로 검색 (예: qui, dolor)"
          style={{ flex: 1, minWidth: 200 }}
        />
        <span style={{ alignSelf: 'center', fontSize: 13 }}>
          결과 {results.length}개
        </span>
      </div>

      <ul className="practice-list">
        {results.slice(0, 10).map((post) => (
          <li key={post.id}>
            <span>{post.title}</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 검색어 1글자 이하에서는 결과가 비어있고, 2글자 이상이면 검색 결과가 목록으로 표시됩니다.
      </p>
    </div>
  )
}

export default Practice5
