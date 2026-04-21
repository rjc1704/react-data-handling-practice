import { useState } from 'react'

function Practice13() {
  return (
    <div className="page">
      <h1>실습 13: 파일 인풋 + FormData</h1>
      <p className="page-subtitle">챕터 3-4. 파일 인풋 학습 후</p>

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
  const [file, setFile] = useState(null)

  // ✅ 정답: e.target.value 아님! e.target.files[0]
  function handleChange(e) {
    setFile(e.target.files[0] ?? null)
  }

  return (
    <div className="exercise">
      <h3>문제 1: 파일 선택 → 파일 정보 표시</h3>
      <p>파일 하나를 선택하면 이름 · 크기(KB) · MIME 타입이 보여야 합니다.</p>

      <input type="file" onChange={handleChange} />

      {file && (
        <div className="practice-card" style={{ marginTop: 12 }}>
          <p>
            📄 <strong>{file.name}</strong>
          </p>
          <p style={{ fontSize: 13, color: 'var(--text)' }}>
            크기: {(file.size / 1024).toFixed(2)} KB · 타입: {file.type || '(알 수 없음)'}
          </p>
        </div>
      )}

      <p className="expected">
        기대 결과: 파일 선택 후 이름과 크기(KB), MIME 타입이 카드에 표시됩니다.
      </p>
    </div>
  )
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024

function Problem2() {
  const [image, setImage] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')

  function handleChange(e) {
    const selected = e.target.files[0]
    setError('')
    setImage(null)
    setPreviewUrl('')
    if (!selected) return

    // ✅ 정답: MIME 타입 접두사로 이미지 여부 확인
    if (!selected.type.startsWith('image/')) {
      setError('이미지 파일만 업로드 가능해요')
      return
    }

    // ✅ 정답: 크기 제한 (5MB)
    if (selected.size > MAX_IMAGE_SIZE) {
      setError('5MB 이하만 가능해요')
      return
    }

    setImage(selected)
    setPreviewUrl(URL.createObjectURL(selected))
  }

  return (
    <div className="exercise">
      <h3>문제 2: 이미지만 · 5MB 이하만 받기</h3>
      <p>이미지가 아닌 파일 또는 5MB를 넘는 파일은 거부하고, 통과하면 미리보기를 표시합니다.</p>

      {/* ✅ 정답: accept로 파일 선택창 필터링 */}
      <input type="file" accept="image/*" onChange={handleChange} />

      {error && (
        <p style={{ color: 'crimson', marginTop: 8, fontSize: 13 }}>⚠️ {error}</p>
      )}

      {image && previewUrl && (
        <div className="practice-card" style={{ marginTop: 12 }}>
          <img
            src={previewUrl}
            alt="미리보기"
            style={{ maxWidth: 240, borderRadius: 6 }}
          />
          <p style={{ fontSize: 13, marginTop: 6 }}>
            ✅ {image.name} ({(image.size / 1024).toFixed(1)} KB)
          </p>
        </div>
      )}

      <p className="expected">
        기대 결과: 5MB 이하 이미지만 미리보기와 함께 표시되고, 조건에 맞지 않으면 에러 메시지가 표시됩니다.
      </p>
    </div>
  )
}

function Problem3() {
  const [files, setFiles] = useState([])

  // ✅ 정답: FileList → Array.from으로 진짜 배열
  function handleChange(e) {
    setFiles(Array.from(e.target.files))
  }

  // ✅ 정답: filter로 해당 index 제거
  function removeAt(index) {
    setFiles(files.filter((_, i) => i !== index))
  }

  return (
    <div className="exercise">
      <h3>문제 3: 여러 파일 선택 후 개별 삭제</h3>
      <p>
        <code>multiple</code>로 여러 파일을 한 번에 선택하고, ❌ 버튼으로 개별 삭제합니다.
      </p>

      {/* ✅ 정답: multiple 속성 */}
      <input type="file" multiple onChange={handleChange} />

      <ul className="practice-list" style={{ marginTop: 12 }}>
        {files.map((file, index) => (
          <li key={`${file.name}-${index}`}>
            <span>
              📄 {file.name}
              <span style={{ color: 'var(--text)', fontSize: 12, marginLeft: 8 }}>
                {(file.size / 1024).toFixed(1)} KB
              </span>
            </span>
            <button onClick={() => removeAt(index)}>❌</button>
          </li>
        ))}
      </ul>

      <p className="expected">
        기대 결과: 여러 파일을 한 번에 선택하면 목록이 보이고, ❌ 버튼으로 개별 삭제가 가능합니다.
      </p>
    </div>
  )
}

function Problem4() {
  const [file, setFile] = useState(null)
  const [description, setDescription] = useState('')
  const [formDataEntries, setFormDataEntries] = useState([])

  // ✅ 정답: FormData에 append, entries()를 배열로 변환해 표시
  //   실무: fetch(url, { method: 'POST', body: formData })
  //   ⚠️ Content-Type 헤더는 절대 지정하지 마세요! FormData가 자동 설정합니다.
  function handleSubmit(e) {
    e.preventDefault()

    const formData = new FormData()
    formData.append('file', file)
    formData.append('description', description)

    setFormDataEntries([...formData.entries()])
  }

  return (
    <div className="exercise">
      <h3>문제 4: FormData에 파일 + 텍스트 담기</h3>
      <p>파일 + 설명을 FormData로 조립해서, 어떤 엔트리가 포함되는지 확인하세요.</p>

      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 520 }}
      >
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0] ?? null)}
          required
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="설명 (예: 프로필 사진)"
        />
        <button type="submit" disabled={!file}>
          FormData 만들기
        </button>
      </form>

      {formDataEntries.length > 0 && (
        <div className="practice-card" style={{ marginTop: 12 }}>
          <p style={{ fontSize: 13, color: 'var(--text)' }}>FormData 엔트리:</p>
          <ul style={{ fontFamily: 'var(--mono)', fontSize: 13, paddingLeft: 20 }}>
            {formDataEntries.map(([key, value], i) => (
              <li key={i}>
                <strong>{key}</strong>:{' '}
                {value instanceof File
                  ? `[File] ${value.name} (${value.size} bytes, ${value.type})`
                  : String(value)}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="expected">
        기대 결과: "FormData 만들기" 클릭 시 file과 description 두 엔트리가 나열됩니다.
      </p>
    </div>
  )
}

export default Practice13
