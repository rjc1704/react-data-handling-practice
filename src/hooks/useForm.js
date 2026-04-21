import { useState } from 'react'

// ✅ 정답: 하나의 handleChange로 text/checkbox 모두 처리 (type 분기)
function useForm(initialValues) {
  const [values, setValues] = useState(initialValues)

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  function reset() {
    setValues(initialValues)
  }

  return { values, handleChange, reset }
}

export default useForm
