import { useEffect, useState } from 'react'

function Practice7() {
  return (
    <div className="page">
      <h1>실습 7: 함수형 업데이트로 Stale State 해결</h1>
      <p className="page-subtitle">
        챕터 2-6. 비동기로 State 변경할 때 주의사항 학습 후
      </p>

      <Problem1 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem3 />
    </div>
  )
}

function Problem1() {
  const [count, setCount] = useState(0)

  // ✅ 정답: 비동기 지연 후엔 "캡처된 count"가 아닌 "최신 값"을 써야 하므로 함수형 업데이트
  function handleClick() {
    setTimeout(() => {
      setCount((prev) => prev + 1)
    }, 1000)
  }

  return (
    <div className="exercise">
      <h3>문제 1: 1초 후 +1 (빠르게 연타해도 정확히 증가해야 함)</h3>
      <p>
        "1초 후 +1" 버튼을 빠르게 5번 눌러 보세요. 5초 뒤 값이 5여야 정답입니다.
      </p>

      <div className="practice-card" style={{ fontSize: 28, textAlign: 'center' }}>
        count: {count}
      </div>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={handleClick}>1초 후 +1</button>
        <button onClick={() => setCount(0)}>리셋</button>
      </div>

      <p className="expected">
        기대 결과: 버튼을 N번 누르면 잠시 후 count가 정확히 N만큼 증가합니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [count, setCount] = useState(0)

  // 학습용 잘못된 예시 — 값 전달 방식이라 결국 +1만 됨
  function handleBad() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
  }

  // ✅ 정답: 함수형 업데이트는 각 호출 시 React가 누적된 최신 값을 prev로 넘김
  function handleGood() {
    setCount((prev) => prev + 1)
    setCount((prev) => prev + 1)
    setCount((prev) => prev + 1)
  }

  return (
    <div className="exercise">
      <h3>문제 2: "한 번에 +3" 버튼 (함수형 업데이트 필수)</h3>
      <p>
        아래 "❌ 값 전달 +3" 버튼을 눌러 보면 1씩만 증가합니다. "✅ 함수형 +3"은 정확히 3씩 증가합니다.
      </p>

      <div className="practice-card" style={{ fontSize: 28, textAlign: 'center' }}>
        count: {count}
      </div>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={handleBad}>❌ 값 전달 +3 (버그 확인용)</button>
        <button onClick={handleGood}>✅ 함수형 +3</button>
        <button onClick={() => setCount(0)}>리셋</button>
      </div>

      <p className="expected">
        기대 결과: "❌ 값 전달 +3"은 1씩만 증가 / "✅ 함수형 +3"은 3씩 증가.
      </p>
    </div>
  )
}

function Problem3() {
  const [posts, setPosts] = useState([])
  const [offset, setOffset] = useState(0)
  const LIMIT = 5

  useEffect(() => {
    async function load() {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_start=${offset}&_limit=${LIMIT}`,
      )
      const data = await res.json()

      // ✅ 정답: prev 스프레드로 누적 (비동기 응답이 겹쳐도 순서대로 쌓임)
      setPosts((prev) => [...prev, ...data])
    }
    load()
  }, [offset])

  // ✅ 정답: offset도 함수형 업데이트
  function loadMore() {
    setOffset((prev) => prev + LIMIT)
  }

  return (
    <div className="exercise">
      <h3>문제 3: Load More 누적 패턴</h3>
      <p>
        "더 보기"를 빠르게 연타해도 중복 없이, 빠짐 없이 게시글이 누적되어야 합니다.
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
        <button onClick={loadMore}>더 보기 (+{LIMIT})</button>
        <span style={{ alignSelf: 'center', fontSize: 13 }}>
          로드된 개수: {posts.length}
        </span>
      </div>

      <p className="expected">
        기대 결과: 연타해도 정확히 5개씩 누적되어 목록에 추가됩니다.
      </p>
    </div>
  )
}

export default Practice7
