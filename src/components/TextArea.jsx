import React from 'react'
import { useTextArea } from '../hooks/useTextarea'

const TextArea = () => {
        const {value, setValue, onChange, reset}=useTextArea("")
    
  return (
    <div>
        <textarea value={value} onChange={onChange}/>
        <h3>{value}</h3>
        <button onClick={reset}>reset</button>
    </div>
  )
}

export default TextArea