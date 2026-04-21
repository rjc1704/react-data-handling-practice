import { useState } from 'react'

function Practice4() {
  return (
    <div className="page">
      <h1>실습 4: 여러 State 관리와 불변성</h1>
      <p className="page-subtitle">
        챕터 1-6. 배열 불변성 유지하기 · 1-7. 여러 State 관리하기 학습 후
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
  const [items, setItems] = useState(['사과', '바나나', '오렌지'])
  const [input, setInput] = useState('')

  // ✅ 정답: push 금지. 스프레드로 새 배열을 만들어 setItems에 전달
  function addLast() {
    if (!input) return
    setItems([...items, input])
    setInput('')
  }

  // ✅ 정답: [input, ...items]로 맨 앞에 추가
  function addFirst() {
    if (!input) return
    setItems([input, ...items])
    setInput('')
  }

  return (
    <div className="exercise">
      <h3>문제 1: 배열에 항목 추가 (앞/뒤, 불변성 유지)</h3>
      <p>
        입력한 값을 배열의 맨 뒤 또는 맨 앞에 추가하세요.
      </p>

      <div className="toolbar">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="과일 이름"
        />
        <button onClick={addLast}>맨 뒤에 추가</button>
        <button onClick={addFirst}>맨 앞에 추가</button>
      </div>

      <ul className="practice-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: "맨 뒤에 추가"는 리스트 끝에, "맨 앞에 추가"는 리스트 시작 부분에 새 항목이 추가됩니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [todos, setTodos] = useState([
    { id: 1, text: '운동하기', done: false },
    { id: 2, text: '책 읽기', done: false },
    { id: 3, text: '코딩하기', done: true },
    { id: 4, text: '청소하기', done: false },
  ])

  // ✅ 정답: map + 스프레드로 해당 항목만 새 객체로 교체, 나머지는 그대로
  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  return (
    <div className="exercise">
      <h3>문제 2: 할 일 완료/미완료 토글</h3>
      <p>체크박스를 클릭하면 해당 항목의 <code>done</code> 값만 바뀌고, 나머지는 그대로 유지돼야 합니다.</p>

      <ul className="practice-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
                {todo.text}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 체크박스를 누르면 해당 항목의 취소선이 토글되고, 다른 항목은 건드리지 않습니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [products] = useState([
    { id: 1, name: '노트북', price: 1200000 },
    { id: 2, name: '마우스', price: 30000 },
    { id: 3, name: '키보드', price: 80000 },
    { id: 4, name: '모니터', price: 350000 },
    { id: 5, name: '이어폰', price: 120000 },
  ])
  const [searchTerm, setSearchTerm] = useState('')

  // ✅ 정답: 파생 상태는 useState 금지! 렌더링 시점에 계산
  const filteredProducts = products.filter((p) => p.name.includes(searchTerm))

  // ✅ 정답: totalPrice도 reduce로 계산 (state 아님)
  const totalPrice = filteredProducts.reduce((sum, p) => sum + p.price, 0)

  return (
    <div className="exercise">
      <h3>문제 3: 검색 결과와 총합 (파생 상태)</h3>
      <p>
        상품 이름 검색 결과와 그 총 가격을 표시하세요.
      </p>

      <div className="toolbar">
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="상품 이름 검색"
          style={{ flex: 1, minWidth: 160 }}
        />
        <span style={{ alignSelf: 'center' }}>
          총 {filteredProducts.length}개 / {totalPrice.toLocaleString()}원
        </span>
      </div>

      <ul className="practice-list">
        {filteredProducts.map((product) => (
          <li key={product.id}>
            <span>{product.name}</span>
            <span>{product.price.toLocaleString()}원</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 검색어를 입력할 때마다 목록, 개수, 총 가격이 자동으로 함께 갱신됩니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  // ✅ 정답: name 속성을 key로 하여 해당 필드만 업데이트, 나머지는 스프레드로 보존
  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  // ✅ 정답: 초기값으로 되돌림
  function handleReset() {
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="exercise">
      <h3>문제 4: 문의 폼 (객체 state + 부분 업데이트)</h3>
      <p>
        각 입력 필드에 <code>onChange</code>를 연결해서 하나의 핸들러로 form 객체의 해당 필드만 갱신하세요.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 420 }}>
        {/* ✅ 정답: 각 input에 name, value, onChange 연결 */}
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="이름"
        />
        <input
          type="text"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="이메일"
        />
        <input
          type="text"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="메시지"
        />
      </div>

      <div className="toolbar" style={{ marginTop: 12 }}>
        <button onClick={handleReset}>초기화</button>
      </div>

      <div className="practice-card" style={{ marginTop: 12 }}>
        <p style={{ fontSize: 13, color: 'var(--text)' }}>현재 form 상태:</p>
        <pre style={{ margin: 0, fontSize: 13 }}>{JSON.stringify(form, null, 2)}</pre>
      </div>

      <p className="expected">
        기대 결과: 어느 필드를 입력해도 다른 필드 값이 사라지지 않고, 아래 JSON에 실시간 반영됩니다.
      </p>
    </div>
  )
}

export default Practice4
