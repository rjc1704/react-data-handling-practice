import { createContext, useContext, useState } from 'react'

// ✅ 정답: null 기본값 (Provider 바깥 사용 시 useCart에서 에러로 감지)
const CartContext = createContext(null)

// ✅ 정답: CartProvider — cart 상태 + CRUD 함수 + 파생 totalPrice
export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  function clearCart() {
    setCart([])
  }

  // ✅ 정답: totalPrice는 파생 상태 — 렌더링 시점에 reduce로 계산
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const value = { cart, addToCart, removeFromCart, clearCart, totalPrice }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// ✅ 정답: Provider 바깥에서 호출 시 명시적 에러 — 잘못된 사용 조기 발견
export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart는 CartProvider 안에서만 사용할 수 있어요')
  }
  return context
}
