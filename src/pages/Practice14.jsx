import { useRef, useState } from 'react'

function Practice14() {
  return (
    <div className="page">
      <h1>실습 14: useRef 기초</h1>
      <p className="page-subtitle">챕터 3-5. useRef 기초 학습 후</p>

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
  // ✅ 정답: useRef(null) → inputRef.current에 DOM 요소가 담김
  const inputRef = useRef(null)

  function handleFocus() {
    inputRef.current.focus()
  }

  return (
    <div className="exercise">
      <h3>문제 1: 버튼을 누르면 input에 포커스 주기</h3>
      <p>"포커스" 버튼을 누르면 input으로 커서가 이동합니다.</p>

      <div className="toolbar">
        {/* ✅ 정답: ref 연결 */}
        <input
          ref={inputRef}
          type="text"
          placeholder="여기에 포커스가 이동합니다"
          style={{ flex: 1 }}
        />
        <button onClick={handleFocus}>포커스</button>
      </div>

      <p className="expected">
        기대 결과: "포커스" 클릭 시 input에 커서가 자동 이동, 바로 타이핑 가능.
      </p>
    </div>
  )
}

function Problem2() {
  const [seconds, setSeconds] = useState(0)

  // ✅ 정답: 타이머 ID는 화면과 무관하므로 useRef에 저장
  const timerRef = useRef(null)

  function start() {
    // 이미 실행 중이면 중복 실행 방지
    if (timerRef.current !== null) return
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
  }

  function stop() {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }

  function reset() {
    stop()
    setSeconds(0)
  }

  return (
    <div className="exercise">
      <h3>문제 2: 시작/정지 가능한 타이머 (타이머 ID는 useRef에)</h3>
      <p>useRef로 setInterval ID를 보관해 어디서든 꺼내 쓸 수 있게 합니다.</p>

      <div className="practice-card" style={{ fontSize: 28, textAlign: 'center' }}>
        {seconds}초
      </div>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={start}>시작</button>
        <button onClick={stop}>정지</button>
        <button onClick={reset}>리셋</button>
      </div>

      <p className="expected">
        기대 결과: 시작을 여러 번 눌러도 가속되지 않고 1초에 1씩 증가, 정지/리셋 정상 동작.
      </p>
    </div>
  )
}

function Problem3() {
  // ✅ 정답: useRef로 목록 맨 아래 DOM 요소 참조
  const bottomRef = useRef(null)

  function scrollToBottom() {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="exercise">
      <h3>문제 3: "맨 아래로" 버튼으로 스크롤 이동</h3>
      <p>버튼 클릭 시 목록의 마지막 항목까지 부드럽게 스크롤됩니다.</p>

      <div className="toolbar">
        <button onClick={scrollToBottom}>맨 아래로</button>
      </div>

      <div
        style={{
          maxHeight: 220,
          overflowY: 'auto',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: 12,
          background: 'var(--bg)',
        }}
      >
        {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
          <p key={n} style={{ margin: '6px 0', fontSize: 14 }}>
            항목 {n}번
          </p>
        ))}
        {/* ✅ 정답: 맨 아래 div에 ref 연결 */}
        <div ref={bottomRef} />
      </div>

      <p className="expected">
        기대 결과: 버튼 클릭 시 목록이 부드럽게 맨 아래까지 스크롤됩니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [stateCount, setStateCount] = useState(0)
  // ✅ 정답: useRef는 리렌더링을 유발하지 않음
  const refCount = useRef(0)

  function incrementRef() {
    refCount.current += 1
    console.log('ref count (증가만 됨, 화면은 그대로):', refCount.current)
  }

  function forceRender() {
    setStateCount((prev) => prev + 1)
  }

  return (
    <div className="exercise">
      <h3>문제 4: useState는 리렌더링, useRef는 조용히</h3>
      <p>
        state는 변경 시 즉시 화면 반영, ref는 값만 쌓이고 화면 갱신 없음. "강제 리렌더링"으로 반영 체험.
      </p>

      <div className="practice-card" style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 18 }}>state count: {stateCount}</p>
        <p style={{ fontSize: 18 }}>
          {/* ✅ 정답: refCount.current를 표시 (최근 렌더링 시점 기준) */}
          ref count (렌더링 시점): {refCount.current}
        </p>
      </div>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={() => setStateCount((prev) => prev + 1)}>
          state +1 (리렌더링 O)
        </button>
        <button onClick={incrementRef}>ref +1 (리렌더링 X)</button>
        <button onClick={forceRender}>강제 리렌더링</button>
      </div>

      <p className="expected">
        기대 결과: "ref +1"만 여러 번 눌러도 화면의 ref count는 그대로이고, 콘솔에만 값이 증가합니다.
        "강제 리렌더링" 시 쌓인 ref 값이 화면에 반영됩니다.
      </p>
    </div>
  )
}

export default Practice14
