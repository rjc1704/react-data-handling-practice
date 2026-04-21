import ProductCard from '../components/practice1/ProductCard.jsx'

function Practice1() {
  return (
    <div className="page">
      <h1>실습 1: map으로 배열 렌더링</h1>
      <p className="page-subtitle">
        챕터 1-1. React로 데이터 다루기 · 1-2. map으로 배열 렌더링하기 학습 후
      </p>

      <Problem1 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem3 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem4 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem5 />
    </div>
  )
}

function Problem1() {
  const fruits = ['사과', '바나나', '오렌지', '포도', '딸기']

  return (
    <div className="exercise">
      <h3>문제 1: 과일 목록을 ul &gt; li로 렌더링</h3>
      <p>fruits 배열을 map으로 순회해서 li 요소를 만들어 보세요.</p>

      {/* ✅ 정답: fruits.map으로 각 과일을 li로 변환, index를 key로 사용 */}
      <ul className="practice-list">
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 사과 / 바나나 / 오렌지 / 포도 / 딸기 5개 항목이 차례로 보여야 합니다.
      </p>
    </div>
  )
}

function Problem2() {
  const members = [
    { id: 101, name: '홍길동', role: '프론트엔드 개발자' },
    { id: 102, name: '김철수', role: '백엔드 개발자' },
    { id: 103, name: '이영희', role: '디자이너' },
    { id: 104, name: '박민수', role: 'PM' },
  ]

  return (
    <div className="exercise">
      <h3>문제 2: 팀 멤버 목록 렌더링</h3>
      <p>members 배열을 map으로 순회해서, 이름과 역할을 화면에 표시하세요.</p>

      {/* ✅ 정답: key에는 member.id를 사용, 이름/역할을 카드 내부에 표시 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {members.map((member) => (
          <div key={member.id} className="practice-card">
            <strong>{member.name}</strong>{' '}
            <span style={{ color: 'var(--text)', fontSize: 13, marginLeft: 6 }}>
              {member.role}
            </span>
          </div>
        ))}
      </div>

      <p className="expected">
        기대 결과: 홍길동 / 김철수 / 이영희 / 박민수 4명의 카드가 이름과 역할과 함께 보여야 합니다.
      </p>
    </div>
  )
}

function Problem3() {
  const products = [
    { id: 1, name: '노트북', price: 1200000, stock: 5 },
    { id: 2, name: '마우스', price: 30000, stock: 15 },
    { id: 3, name: '키보드', price: 80000, stock: 8 },
    { id: 4, name: '모니터', price: 350000, stock: 3 },
  ]

  return (
    <div className="exercise">
      <h3>문제 3: ProductCard 컴포넌트로 렌더링</h3>
      <p>
        products 배열을 map으로 순회해서 각 항목을 <code>ProductCard</code> 컴포넌트로 렌더링하세요.
      </p>

      {/* ✅ 정답: map 안에서 ProductCard에 product를 prop으로 넘기고 key는 product.id */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <p className="expected">
        기대 결과: 노트북/마우스/키보드/모니터 4개의 상품 카드가 이름·가격·재고와 함께 보여야 합니다.
      </p>
    </div>
  )
}

function Problem4() {
  const users = [
    { id: 1, name: '홍길동', active: true },
    { id: 2, name: '김철수', active: false },
    { id: 3, name: '이영희', active: true },
    { id: 4, name: '박민수', active: false },
  ]

  return (
    <div className="exercise">
      <h3>문제 4: 활성 사용자에게만 뱃지 표시</h3>
      <p>map으로 사용자 목록을 렌더링하되, <code>active</code>가 true인 사용자에게만 "활성" 뱃지를 보여주세요.</p>

      {/* ✅ 정답: user.active일 때만 && 연산자로 뱃지 렌더링 */}
      <ul className="practice-list">
        {users.map((user) => (
          <li key={user.id}>
            <span>
              {user.name}
              {user.active && <span className="badge">활성</span>}
            </span>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 4명 모두 이름이 보이되, 홍길동/이영희 옆에만 "활성" 뱃지가 표시됩니다.
      </p>
    </div>
  )
}

function Problem5() {
  const categories = [
    { id: 1, name: '과일', items: ['사과', '바나나', '오렌지'] },
    { id: 2, name: '채소', items: ['양파', '당근', '배추'] },
    { id: 3, name: '유제품', items: ['우유', '치즈', '요거트'] },
  ]

  return (
    <div className="exercise">
      <h3>문제 5: 카테고리별 아이템 렌더링</h3>
      <p>
        바깥쪽 map으로 카테고리를, 안쪽 map으로 각 카테고리의 items를 렌더링하세요.
      </p>

      {/* ✅ 정답: categories를 map으로 순회하고 내부에서 다시 items를 map */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {categories.map((category) => (
          <div key={category.id} className="practice-card">
            <h4 style={{ margin: '0 0 6px' }}>{category.name}</h4>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {category.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="expected">
        기대 결과: "과일(사과/바나나/오렌지)", "채소(양파/당근/배추)", "유제품(우유/치즈/요거트)"
        세 카테고리가 각각 아이템 리스트와 함께 표시됩니다.
      </p>
    </div>
  )
}

export default Practice1
