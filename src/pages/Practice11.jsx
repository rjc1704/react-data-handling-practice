import { useRef, useState } from 'react'

function Practice11() {
  return (
    <div className="page">
      <h1>실습 11: 제어 / 비제어 컴포넌트</h1>
      <p className="page-subtitle">
        챕터 3-1. 제어 컴포넌트 · 3-2. 비제어 컴포넌트 학습 후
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
  const [name, setName] = useState('')

  return (
    <div className="exercise">
      <h3>문제 1: 이름을 받아 실시간 인사하기</h3>
      <p>이름을 타이핑하면 아래 인사말에 즉시 반영되어야 합니다.</p>

      <div className="toolbar">
        {/* ✅ 정답: value + onChange 로 제어 컴포넌트 */}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="이름을 입력하세요"
          style={{ flex: 1 }}
        />
      </div>

      <div className="practice-card" style={{ marginTop: 12, fontSize: 18 }}>
        {/* ✅ 정답: name이 비어있으면 안내, 아니면 인사말 */}
        {name ? `안녕하세요, ${name}님!` : '이름을 입력해 주세요'}
      </div>

      <p className="expected">
        기대 결과: "홍길동" 입력 시 "안녕하세요, 홍길동님!"이 실시간으로 표시됩니다.
      </p>
    </div>
  )
}

function Problem2() {
  const [agreed, setAgreed] = useState(false)
  const [gender, setGender] = useState('')
  const [country, setCountry] = useState('korea')

  return (
    <div className="exercise">
      <h3>문제 2: 다양한 입력 타입 제어하기</h3>
      <p>
        체크박스·라디오·셀렉트를 제어 컴포넌트로 만들고 현재 값을 JSON으로 표시합니다.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <label>
          {/* ✅ 정답: checkbox는 checked + e.target.checked */}
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />{' '}
          이용약관에 동의합니다
        </label>

        <div style={{ display: 'flex', gap: 16 }}>
          <label>
            {/* ✅ 정답: radio는 value/checked(비교)/onChange */}
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === 'male'}
              onChange={(e) => setGender(e.target.value)}
            />{' '}
            남성
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === 'female'}
              onChange={(e) => setGender(e.target.value)}
            />{' '}
            여성
          </label>
        </div>

        <label>
          국가:&nbsp;
          {/* ✅ 정답: select는 value/onChange */}
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="korea">대한민국</option>
            <option value="usa">미국</option>
            <option value="japan">일본</option>
          </select>
        </label>
      </div>

      <div
        className="practice-card"
        style={{ marginTop: 12, fontFamily: 'var(--mono)', fontSize: 13 }}
      >
        {JSON.stringify({ agreed, gender, country }, null, 2)}
      </div>

      <p className="expected">
        기대 결과: 각 항목을 바꿀 때마다 JSON이 실시간으로 바뀝니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // ✅ 정답: 파생 상태로 실시간 검증
  const isValidEmail = email.includes('@')
  const isValidPassword = password.length >= 8
  const canSubmit = isValidEmail && isValidPassword

  return (
    <div className="exercise">
      <h3>문제 3: 실시간 검증하며 버튼 활성화하기</h3>
      <p>
        이메일에 @가 포함되고 비밀번호가 8자 이상일 때만 "가입하기" 버튼이 활성화됩니다.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일"
            style={{ width: '100%' }}
          />
          {/* ✅ 정답: 값이 있고 검증 실패일 때만 에러 문구 */}
          {email && !isValidEmail && (
            <p style={{ color: 'crimson', fontSize: 12, margin: '4px 0 0' }}>
              @가 포함되어야 해요
            </p>
          )}
        </div>

        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="비밀번호 (8자 이상)"
            style={{ width: '100%' }}
          />
          {password && !isValidPassword && (
            <p style={{ color: 'crimson', fontSize: 12, margin: '4px 0 0' }}>
              비밀번호는 8자 이상이어야 해요
            </p>
          )}
        </div>

        {/* ✅ 정답: canSubmit이 false면 disabled */}
        <button type="button" disabled={!canSubmit}>
          가입하기
        </button>
      </div>

      <p className="expected">
        기대 결과: 조건을 하나라도 못 채우면 버튼이 비활성화되고 에러 문구가 실시간으로 표시됩니다.
      </p>
    </div>
  )
}

function Problem4() {
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const [submitted, setSubmitted] = useState(null)

  // ✅ 정답: 제출 시점에 ref.current.value로 DOM에서 직접 꺼냄
  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted({
      name: nameRef.current.value,
      email: emailRef.current.value,
    })
  }

  return (
    <div className="exercise">
      <h3>문제 4: 비제어 폼 — 제출 시점에만 값 읽기</h3>
      <p>
        아래 폼은 State를 전혀 쓰지 않습니다. <code>defaultValue</code>로 초기값, ref로 값을 꺼냅니다.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 420 }}
      >
        {/* ✅ 정답: value 대신 defaultValue + ref */}
        <input type="text" ref={nameRef} defaultValue="홍길동" placeholder="이름" />
        <input type="email" ref={emailRef} placeholder="이메일" />
        <button type="submit">제출</button>
      </form>

      {submitted && (
        <div
          className="practice-card"
          style={{ marginTop: 12, fontFamily: 'var(--mono)', fontSize: 13 }}
        >
          제출된 값: {JSON.stringify(submitted)}
        </div>
      )}

      <p className="expected">
        기대 결과: 타이핑 중에는 아무것도 안 보이고, "제출" 클릭 시에만 현재 input 값이 표시됩니다.
      </p>
    </div>
  )
}

export default Practice11
