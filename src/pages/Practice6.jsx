import { useEffect, useState } from 'react'

function Practice6() {
  return (
    <div className="page">
      <h1>실습 6: 페이지네이션 구현</h1>
      <p className="page-subtitle">
        챕터 2-4. 페이지네이션 개념 · 2-5. 페이지네이션 구현하기 학습 후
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

const LIMIT = 10

function Problem1() {
  const [posts, setPosts] = useState([])
  const [offset, setOffset] = useState(0)

  // ✅ 정답: offset 변경 시 다음 페이지를 받아 기존 배열에 "이어붙이기"
  useEffect(() => {
    async function load() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_start=${offset}&_limit=${LIMIT}`,
      )
      const data = await res.json()
      setPosts((prev) => [...prev, ...data])
    }
    load()
  }, [offset])

  // ✅ 정답: 함수형 업데이트로 offset +LIMIT
  function loadMore() {
    setOffset((prev) => prev + LIMIT)
  }

  return (
    <div className="exercise">
      <h3>문제 1: "더 보기" 버튼으로 이어붙이기</h3>
      <p>"더 보기" 버튼을 누를 때마다 10개씩 게시글이 목록에 추가되어야 합니다.</p>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
          </li>
        ))}
      </ul>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={loadMore}>더 보기 (+{LIMIT})</button>
        <span style={{ alignSelf: 'center', fontSize: 13 }}>
          현재 {posts.length}개 로드됨
        </span>
      </div>

      <p className="expected">
        기대 결과: 최초 진입 시 10개 → "더 보기" 1회 → 20개 → 2회 → 30개 ... 누적 표시됩니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [posts, setPosts] = useState([])
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(true)

  useEffect(() => {
    async function load() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_start=${offset}&_limit=${LIMIT}`,
      )
      const data = await res.json()

      // ✅ 정답: 받은 개수가 요청 limit보다 적으면 마지막 페이지
      if (data.length < LIMIT) {
        setHasMore(false)
      }

      setPosts((prev) => [...prev, ...data])
    }
    load()
  }, [offset])

  return (
    <div className="exercise">
      <h3>문제 2: 마지막 페이지에 도달하면 버튼 숨기기</h3>
      <p>
        전체 100개를 다 로드하고 나면 "더 보기" 버튼을 숨기고 완료 메시지를 표시하세요.
      </p>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
          </li>
        ))}
      </ul>

      <div className="toolbar" style={{ marginTop: 12 }}>
        {/* ✅ 정답: hasMore로 버튼/완료 메시지 삼항 분기 */}
        {hasMore ? (
          <button onClick={() => setOffset((prev) => prev + LIMIT)}>더 보기</button>
        ) : (
          <p style={{ margin: 0 }}>✅ 모든 게시물을 불러왔습니다.</p>
        )}
      </div>

      <p className="expected">
        기대 결과: 10번 정도 "더 보기"를 누르면 100개를 모두 로드하고, 버튼이 완료 메시지로 바뀝니다.
      </p>
    </div>
  )
}

const SIZE = 10
const TOTAL_POSTS = 100
const TOTAL_PAGES = TOTAL_POSTS / SIZE

function Problem3() {
  const [posts, setPosts] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  // ✅ 정답: currentPage 바뀔 때마다 해당 페이지를 fetch 후 "교체"
  useEffect(() => {
    async function load() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${SIZE}`,
      )
      const data = await res.json()
      setPosts(data)
    }
    load()
  }, [currentPage])

  return (
    <div className="exercise">
      <h3>문제 3: 페이지 기반 네비게이션 (이전/다음)</h3>
      <p>
        "이전" / "다음" 버튼으로 페이지를 이동하세요. 첫/마지막 페이지에서는 각 버튼이 disabled 되어야 합니다.
      </p>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
          </li>
        ))}
      </ul>

      <div className="toolbar" style={{ marginTop: 12, justifyContent: 'center' }}>
        {/* ✅ 정답: disabled + 함수형 업데이트 */}
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          이전
        </button>

        <span style={{ alignSelf: 'center', fontSize: 14, padding: '0 12px' }}>
          {currentPage} / {TOTAL_PAGES}
        </span>

        <button
          disabled={currentPage === TOTAL_PAGES}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          다음
        </button>
      </div>

      <p className="expected">
        기대 결과: 이전/다음으로 페이지 이동 시 목록이 완전히 교체되며, 가장자리에선 해당 버튼이 비활성화됩니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [posts, setPosts] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    async function load() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${SIZE}`,
      )
      const data = await res.json()
      setPosts(data)
    }
    load()
  }, [currentPage])

  return (
    <div className="exercise">
      <h3>문제 4: 페이지 번호 버튼 목록 만들기</h3>
      <p>
        1 ~ {TOTAL_PAGES}번까지의 페이지 버튼을 <code>Array.from</code>으로 생성하세요.
      </p>

      <ul className="practice-list">
        {posts.map((post) => (
          <li key={post.id}>
            <span>
              <strong>#{post.id}</strong> {post.title}
            </span>
          </li>
        ))}
      </ul>

      <div className="toolbar" style={{ marginTop: 12, justifyContent: 'center' }}>
        {/* ✅ 정답: Array.from으로 [1..N] 생성, map으로 페이지 버튼 렌더 */}
        {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={page === currentPage ? 'active' : ''}
          >
            {page}
          </button>
        ))}
      </div>

      <p className="expected">
        기대 결과: 페이지 번호 버튼이 보이고, 클릭 시 해당 페이지 데이터로 교체되며 현재 페이지가 active로 강조됩니다.
      </p>
    </div>
  )
}

export default Practice6
