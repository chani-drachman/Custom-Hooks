import React from 'react'
import { useInput } from '../hooks/useInput'

const Input = () => {
    const {value, setValue, onChange, reset}=useInput("")
  return (
    <div>
        <input value={value} onChange={onChange}/>
        <h3>{value}</h3>
        <button onClick={reset}>reset</button>
    </div>
  )
}

export default Input