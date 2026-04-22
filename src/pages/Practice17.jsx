import { createContext, useContext, useState } from 'react'
import { CartProvider, useCart } from '../contexts/CartContext.jsx'

function Practice17() {
  return (
    <div className="page">
      <h1>실습 17: Context API로 전역 상태 다루기</h1>
      <p className="page-subtitle">
        챕터 5-1~5-4. Props Drilling · Context 기본 사용법 · Custom Provider 패턴 · 상태 관리의 역사 학습 후
      </p>

      <Problem1 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem3 />
    </div>
  )
}

// ✅ 정답: UserContext 생성 (Problem1 전용)
const UserContext = createContext(null)

function Problem1() {
  const [user] = useState({ name: '홍길동', role: '관리자' })

  return (
    <div className="exercise">
      <h3>문제 1: Props Drilling 제거하기</h3>
      <p>
        Layout / Sidebar에서 props가 사라지고, UserBadge가 useContext로 직접 user를 가져옵니다.
      </p>

      {/* ✅ 정답: Provider로 user 공급, Layout은 props 없이 호출 */}
      <UserContext.Provider value={user}>
        <Layout />
      </UserContext.Provider>

      <p className="expected">
        기대 결과: 화면 결과는 동일하되, Layout/Sidebar에서 user props가 완전히 사라집니다.
      </p>
    </div>
  )
}

// ✅ 정답: 중간 컴포넌트는 user를 몰라도 됨
function Layout() {
  return (
    <div className="practice-card" style={{ marginBottom: 12 }}>
      <p style={{ fontSize: 13, color: 'var(--text)', marginBottom: 6 }}>
        Layout (중간 컴포넌트 — user를 모릅니다)
      </p>
      <Sidebar />
    </div>
  )
}

function Sidebar() {
  return (
    <div className="practice-card">
      <p style={{ fontSize: 13, color: 'var(--text)', marginBottom: 6 }}>
        Sidebar (중간 컴포넌트 — user를 모릅니다)
      </p>
      <UserBadge />
    </div>
  )
}

// ✅ 정답: 실제 user를 사용하는 곳에서만 useContext
function UserBadge() {
  const user = useContext(UserContext)
  return (
    <p style={{ margin: 0 }}>
      👤 <strong>{user?.name}</strong>{' '}
      <span className="badge">{user?.role}</span>
    </p>
  )
}

// ✅ 정답: ThemeContext (Problem2 전용)
const ThemeContext = createContext(null)

function Problem2() {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="exercise">
      <h3>문제 2: ThemeContext — value에 객체 전달</h3>
      <p>theme와 toggleTheme을 하나의 객체로 묶어 Provider value에 넣고 자식에서 꺼내 씁니다.</p>

      {/* ✅ 정답: value에 객체 { theme, toggleTheme } 전달 */}
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <ThemeHeader />
        <ThemeCard />
      </ThemeContext.Provider>

      <p className="expected">
        기대 결과: "테마 변경" 버튼 클릭 시 Header 문구와 Card 배경색이 light/dark로 토글됩니다.
      </p>
    </div>
  )
}

function ThemeHeader() {
  // ✅ 정답: 구조분해로 필요한 값만 꺼냄
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="practice-card" style={{ marginBottom: 8 }}>
      <span>현재 테마: <strong>{theme}</strong></span>
      <button style={{ marginLeft: 12 }} onClick={toggleTheme}>
        테마 변경
      </button>
    </div>
  )
}

function ThemeCard() {
  // ✅ 정답: theme만 필요하면 그것만 꺼내 씀
  const { theme } = useContext(ThemeContext)
  const isDark = theme === 'dark'

  return (
    <div
      className="practice-card"
      style={{
        background: isDark ? '#1f2028' : '#fff',
        color: isDark ? '#f3f4f6' : '#08060d',
        transition: 'background 0.2s, color 0.2s',
      }}
    >
      <p>🎨 이 카드는 theme에 따라 배경색/글자색이 바뀝니다.</p>
    </div>
  )
}

function Problem3() {
  return (
    <div className="exercise">
      <h3>문제 3: Cart Context (파일 분리 + 커스텀 훅)</h3>
      <p>
        <code>src/contexts/CartContext.jsx</code>의 CartProvider와 useCart를 사용해 전역 장바구니를 구현합니다.
      </p>

      <CartProvider>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
          }}
        >
          <ProductList />
          <CartView />
        </div>
      </CartProvider>

      <p className="expected">
        기대 결과: 상품을 "담기" 클릭 시 수량 증가/추가, "삭제"로 개별 제거, "전체 비우기"로 초기화, 총액 자동 계산.
      </p>
    </div>
  )
}

const PRODUCTS = [
  { id: 1, name: '노트북', price: 1200000 },
  { id: 2, name: '마우스', price: 30000 },
  { id: 3, name: '키보드', price: 80000 },
  { id: 4, name: '모니터', price: 350000 },
]

function ProductList() {
  const { addToCart } = useCart()

  return (
    <div className="practice-card">
      <h4 style={{ margin: '0 0 8px' }}>🛍 상품 목록</h4>
      <ul className="practice-list">
        {PRODUCTS.map((product) => (
          <li key={product.id}>
            <span>
              {product.name}
              <br />
              <span style={{ fontSize: 12, color: 'var(--text)' }}>
                {product.price.toLocaleString()}원
              </span>
            </span>
            <button onClick={() => addToCart(product)}>담기</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CartView() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart()

  return (
    <div className="practice-card">
      <h4 style={{ margin: '0 0 8px' }}>🛒 장바구니</h4>
      {cart.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--text)' }}>장바구니가 비어있습니다.</p>
      ) : (
        <>
          <ul className="practice-list">
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.name} × {item.quantity}
                  <br />
                  <span style={{ fontSize: 12, color: 'var(--text)' }}>
                    {(item.price * item.quantity).toLocaleString()}원
                  </span>
                </span>
                <button onClick={() => removeFromCart(item.id)}>삭제</button>
              </li>
            ))}
          </ul>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <strong>총액: {totalPrice.toLocaleString()}원</strong>
            <button onClick={clearCart}>전체 비우기</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Practice17
