import { useState } from 'react'

function Practice2() {
  return (
    <div className="page">
      <h1>실습 2: filter로 아이템 삭제</h1>
      <p className="page-subtitle">
        챕터 1-3. filter로 아이템 삭제하기 학습 후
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
  const [todos, setTodos] = useState([
    { id: 1, text: '운동하기' },
    { id: 2, text: '책 읽기' },
    { id: 3, text: '코딩하기' },
    { id: 4, text: '설거지하기' },
  ])

  // ✅ 정답: "id가 다른 것만 남긴다"는 발상 전환. filter는 원본을 바꾸지 않으므로 결과를 바로 setState
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="exercise">
      <h3>문제 1: 할 일 삭제 버튼</h3>
      <p>각 항목의 "삭제" 버튼을 누르면 해당 항목만 목록에서 사라져야 합니다.</p>

      <ul className="practice-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            {/* ✅ 정답: 매개변수를 넘길 땐 화살표 함수로 감싸야 렌더링 즉시 실행되지 않음 */}
            <button onClick={() => deleteTodo(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: "삭제" 버튼을 누르면 해당 할 일만 목록에서 즉시 사라집니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [products, setProducts] = useState([
    { id: 1, name: '노트북', price: 1200000 },
    { id: 2, name: '마우스', price: 30000 },
    { id: 3, name: '키보드', price: 80000 },
  ])

  // ✅ 정답: window.confirm이 true를 반환할 때만 filter 실행
  function deleteProduct(id, name) {
    if (window.confirm(`${name}을(를) 삭제하시겠습니까?`)) {
      setProducts(products.filter((product) => product.id !== id))
    }
  }

  return (
    <div className="exercise">
      <h3>문제 2: 삭제 전 확인 창 띄우기</h3>
      <p>"삭제" 버튼을 눌렀을 때 확인 창을 띄우고, "확인"을 눌렀을 때만 삭제되게 만드세요.</p>

      <ul className="practice-list">
        {products.map((product) => (
          <li key={product.id}>
            <span>
              {product.name} — {product.price.toLocaleString()}원
            </span>
            <button onClick={() => deleteProduct(product.id, product.name)}>
              삭제
            </button>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: "삭제" 버튼 클릭 → 브라우저 확인 창 표시 → "확인" 시에만 해당 상품이 사라집니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [todos, setTodos] = useState([
    { id: 1, text: '운동하기', done: true },
    { id: 2, text: '책 읽기', done: false },
    { id: 3, text: '코딩하기', done: true },
    { id: 4, text: '청소하기', done: false },
    { id: 5, text: '장보기', done: true },
  ])

  function toggleDone(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  // ✅ 정답: done이 false인 것만 "남긴다" → done이 true인 항목이 자동 제거됨
  function deleteCompleted() {
    setTodos(todos.filter((todo) => !todo.done))
  }

  return (
    <div className="exercise">
      <h3>문제 3: 완료된 항목만 한 번에 삭제</h3>
      <p>체크박스로 완료 상태를 토글한 뒤, "완료된 항목 삭제" 버튼으로 모든 완료 항목을 한 번에 지우세요.</p>

      <div className="toolbar">
        {/* ✅ 정답: 일괄 삭제는 매개변수 없으므로 함수 참조 바로 전달 */}
        <button onClick={deleteCompleted}>완료된 항목 삭제</button>
      </div>

      <ul className="practice-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleDone(todo.id)}
              />
              <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
                {todo.text}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 완료 체크된 항목들이 "완료된 항목 삭제" 버튼 한 번으로 전부 사라집니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [products] = useState([
    { id: 1, name: '노트북', price: 1200000, category: '전자기기' },
    { id: 2, name: '마우스', price: 30000, category: '전자기기' },
    { id: 3, name: '티셔츠', price: 25000, category: '의류' },
    { id: 4, name: '청바지', price: 60000, category: '의류' },
    { id: 5, name: '사과', price: 5000, category: '식품' },
  ])
  const [filter, setFilter] = useState('all')

  // ✅ 정답: 원본 products는 그대로 두고, 렌더링 시점에 filter 결과를 계산
  //   useState로 만들면 filter/products가 동기화되지 않을 수 있어 버그의 원인이 됩니다.
  const filteredProducts = products.filter(
    (p) => filter === 'all' || p.category === filter,
  )

  return (
    <div className="exercise">
      <h3>문제 4: 카테고리별 상품 필터링 (원본 유지)</h3>
      <p>
        버튼을 눌러 카테고리를 바꿔도 원본 상품 목록은 그대로 두고, 화면에만 필터링된 결과가 보이도록 만드세요.
      </p>

      <div className="toolbar">
        {/* ✅ 정답: 같은 패턴으로 카테고리 버튼 4종 제공 */}
        {['all', '전자기기', '의류', '식품'].map((value) => (
          <button
            key={value}
            className={filter === value ? 'active' : ''}
            onClick={() => setFilter(value)}
          >
            {value === 'all' ? '전체' : value}
          </button>
        ))}
      </div>

      <ul className="practice-list">
        {filteredProducts.map((product) => (
          <li key={product.id}>
            <span>
              [{product.category}] {product.name}
            </span>
            <span>{product.price.toLocaleString()}원</span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 버튼 클릭 시 해당 카테고리 상품만 보이고, "전체"를 누르면 다시 전부 표시됩니다.
        원본 products는 절대 바뀌지 않습니다.
      </p>
    </div>
  )
}

export default Practice2
