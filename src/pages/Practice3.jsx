import { useState } from 'react'

function Practice3() {
  return (
    <div className="page">
      <h1>실습 3: 조건부 렌더링과 key의 중요성</h1>
      <p className="page-subtitle">
        챕터 1-4. key를 써야 하는 이유 · 1-5. 조건부 렌더링 패턴 학습 후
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
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <div className="exercise">
      <h3>문제 1: 로그인 상태에 따라 버튼 바꾸기</h3>
      <p>
        <code>isLoggedIn</code>이 true면 "로그아웃" 버튼과 "환영합니다!" 메시지,
        false면 "로그인" 버튼과 "로그인이 필요합니다" 메시지를 보여주세요.
      </p>

      <div className="practice-card" style={{ marginBottom: 12 }}>
        {/* ✅ 정답: 삼항 연산자로 메시지 분기 */}
        <p>{isLoggedIn ? '환영합니다!' : '로그인이 필요합니다'}</p>
      </div>

      <div>
        {/* ✅ 정답: 삼항 연산자로 버튼 분기 + 클릭 시 상태 토글 */}
        {isLoggedIn ? (
          <button onClick={() => setIsLoggedIn(false)}>로그아웃</button>
        ) : (
          <button onClick={() => setIsLoggedIn(true)}>로그인</button>
        )}
      </div>

      <p className="expected">
        기대 결과: 버튼을 클릭할 때마다 "로그인" ↔ "로그아웃" 버튼이 교차하고, 메시지도 함께 바뀝니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [count, setCount] = useState(0)

  return (
    <div className="exercise">
      <h3>문제 2: 알림 뱃지 (0일 때 "0"이 찍히면 안 됨)</h3>
      <p>
        <code>count</code>가 0보다 클 때만 알림 뱃지를 표시하세요.
        ⚠️ <code>{`{count && ...}`}</code>처럼 쓰면 count가 0일 때 화면에 "0"이 그대로 찍히는 함정에 빠집니다.
      </p>

      <div className="toolbar">
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(Math.max(0, count - 1))}>-1</button>
        <button onClick={() => setCount(0)}>0으로 리셋</button>
      </div>

      <div className="practice-card">
        <span>알림</span>
        {/* ✅ 정답: count > 0 명시적 boolean 비교로 0 함정 회피 */}
        {count > 0 && <span className="badge">{count}</span>}
      </div>

      <p className="expected">
        기대 결과: count가 1 이상일 때만 숫자 뱃지가 보이고, 0일 때는 뱃지 자체가 숨겨집니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [userIndex, setUserIndex] = useState(0)
  const users = [
    null,
    { name: '홍길동', email: 'hong@example.com', isActive: true },
    { name: '김철수', email: 'kim@example.com', isActive: false },
  ]
  const user = users[userIndex]

  return (
    <div className="exercise">
      <h3>문제 3: UserProfile을 early return으로 작성</h3>
      <p>
        아래 <code>UserProfile</code> 컴포넌트를 완성하세요. 예외 케이스부터 early return 하고, 정상 케이스는 맨 아래에 작성합니다.
      </p>

      <div className="toolbar">
        <button
          className={userIndex === 0 ? 'active' : ''}
          onClick={() => setUserIndex(0)}
        >
          user: null
        </button>
        <button
          className={userIndex === 1 ? 'active' : ''}
          onClick={() => setUserIndex(1)}
        >
          정상 사용자
        </button>
        <button
          className={userIndex === 2 ? 'active' : ''}
          onClick={() => setUserIndex(2)}
        >
          비활성 사용자
        </button>
      </div>

      <div className="practice-card">
        <UserProfile user={user} />
      </div>

      <p className="expected">
        기대 결과: user 상태에 따라 3가지 메시지/프로필이 분기되어 표시됩니다.
      </p>
    </div>
  )
}

// ✅ 정답: 예외 케이스는 early return으로 먼저 처리, 정상 케이스가 함수 맨 마지막
function UserProfile({ user }) {
  if (!user) {
    return <p>사용자를 찾을 수 없습니다.</p>
  }

  if (!user.isActive) {
    return <p>비활성화된 사용자입니다.</p>
  }

  return (
    <div>
      <h4 style={{ margin: '0 0 4px' }}>{user.name}</h4>
      <p style={{ fontSize: 14 }}>{user.email}</p>
    </div>
  )
}

function Problem4() {
  const [todos, setTodos] = useState([
    { id: 1, text: '운동하기' },
    { id: 2, text: '책 읽기' },
    { id: 3, text: '코딩하기' },
  ])

  function addFirst() {
    const newId = Math.max(0, ...todos.map((t) => t.id)) + 1
    setTodos([{ id: newId, text: `새 할 일 #${newId}` }, ...todos])
  }

  function removeFirst() {
    setTodos(todos.slice(1))
  }

  return (
    <div className="exercise">
      <h3>문제 4: key를 올바르게 설정해서 체크 상태 버그 고치기</h3>
      <p>
        아래 목록의 체크박스 중 하나를 체크한 뒤, "맨 앞에 추가" 또는 "맨 앞 삭제" 버튼을 눌러 보세요.
        key를 todo.id로 바꿔야 체크 상태가 올바른 항목에 유지됩니다.
      </p>

      <div className="toolbar">
        <button onClick={addFirst}>맨 앞에 추가</button>
        <button onClick={removeFirst}>맨 앞 삭제</button>
      </div>

      <ul className="practice-list">
        {/* ✅ 정답: key={index} → key={todo.id} 로 교체해야 자체 state(checked)가 올바른 항목에 따라붙음 */}
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>

      <p className="expected">
        기대 결과: 항목 추가/삭제 시에도 체크 상태가 원래 항목에 그대로 유지됩니다.
      </p>
    </div>
  )
}

function TodoItem({ todo }) {
  const [checked, setChecked] = useState(false)

  return (
    <li>
      <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        <span>{todo.text}</span>
      </label>
      {checked && <span className="badge">체크됨</span>}
    </li>
  )
}

export default Practice3
