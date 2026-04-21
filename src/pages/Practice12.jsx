import { useState } from 'react'

function Practice12() {
  return (
    <div className="page">
      <h1>실습 12: onSubmit + 검증 + 제출 중 상태</h1>
      <p className="page-subtitle">챕터 3-3. onSubmit 이벤트 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0', border: 0, borderTop: '1px solid var(--border)' }} />
      <Problem3 />
    </div>
  )
}

function Problem1() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [result, setResult] = useState(null)

  // ✅ 정답: 가장 먼저 preventDefault, 그 다음 결과 저장
  function handleSubmit(e) {
    e.preventDefault()
    setResult({ email, password })
  }

  return (
    <div className="exercise">
      <h3>문제 1: 로그인 폼 — onSubmit + preventDefault</h3>
      <p>Enter 키로도, 버튼 클릭으로도 제출되는 폼을 만드세요.</p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 420 }}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호"
          required
        />
        <button type="submit">로그인</button>
      </form>

      {result && (
        <div
          className="practice-card"
          style={{ marginTop: 12, fontFamily: 'var(--mono)', fontSize: 13 }}
        >
          제출 결과: {JSON.stringify(result)}
        </div>
      )}

      <p className="expected">
        기대 결과: Enter 또는 "로그인" 버튼 클릭 시 페이지 새로고침 없이 제출 결과가 표시됩니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  // ✅ 정답: if → setError → return 차례로 나열
  function handleSubmit(e) {
    e.preventDefault()
    setSuccessMessage('')

    if (!email.includes('@')) {
      setError('올바른 이메일을 입력해주세요')
      return
    }
    if (password.length < 8) {
      setError('비밀번호는 8자 이상이어야 해요')
      return
    }
    if (password !== passwordConfirm) {
      setError('비밀번호가 일치하지 않아요')
      return
    }

    setError('')
    setSuccessMessage(`${email} 로 가입 완료!`)
  }

  return (
    <div className="exercise">
      <h3>문제 2: 다단계 검증 — 이메일 / 비밀번호 / 확인</h3>
      <p>세 가지 조건을 if → setError → return 패턴으로 차례대로 검증하세요.</p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 420 }}
      >
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호 (8자 이상)"
        />
        <input
          type="password"
          value={passwordConfirm}
          onChange={(e) => setPasswordConfirm(e.target.value)}
          placeholder="비밀번호 확인"
        />

        {error && (
          <p style={{ color: 'crimson', margin: 0, fontSize: 13 }}>⚠️ {error}</p>
        )}
        {successMessage && (
          <p style={{ color: 'green', margin: 0, fontSize: 13 }}>✅ {successMessage}</p>
        )}

        <button type="submit">가입하기</button>
      </form>

      <p className="expected">
        기대 결과: 각 조건에 맞지 않으면 해당 에러 문구가 표시되고, 모든 조건을 만족해야만 성공 메시지가 뜹니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [savedPost, setSavedPost] = useState(null)
  const [error, setError] = useState('')

  // ✅ 정답: try/catch/finally + isSubmitting + response.ok
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSavedPost(null)
    setIsSubmitting(true)

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, userId: 1 }),
      })
      if (!res.ok) throw new Error('요청 실패')
      const data = await res.json()
      setSavedPost(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="exercise">
      <h3>문제 3: POST 요청 + isSubmitting</h3>
      <p>폼을 JSONPlaceholder에 POST로 전송하세요. 요청 중 버튼은 비활성화됩니다.</p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 520 }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="제목"
          required
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="본문"
          rows={4}
          style={{
            padding: 8,
            border: '1px solid var(--border)',
            borderRadius: 6,
            background: 'var(--bg)',
            color: 'var(--text-h)',
            fontFamily: 'inherit',
            fontSize: 14,
          }}
          required
        />

        {/* ✅ 정답: disabled + 문구 전환 */}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? '전송 중...' : '게시물 작성'}
        </button>

        {error && (
          <p style={{ color: 'crimson', margin: 0, fontSize: 13 }}>⚠️ {error}</p>
        )}
      </form>

      {savedPost && (
        <div
          className="practice-card"
          style={{ marginTop: 12, fontFamily: 'var(--mono)', fontSize: 13 }}
        >
          서버 응답: {JSON.stringify(savedPost)}
        </div>
      )}

      <p className="expected">
        기대 결과: 제출 시 버튼이 "전송 중..."으로 바뀌며 비활성화되고, 응답이 도착하면 id 101이 포함된 JSON이 표시됩니다.
      </p>
    </div>
  )
}

export default Practice12
