import React from 'react'
import useCounter from '../hooks/useCounter'

const Counter = () => {
    const {value, inc, dec,reset}=useCounter(0)
  return (
    <div>
<h1>{value}</h1>
<button onClick={inc}>+</button>
<button onClick={dec}>-</button>
<button onClick={reset}>reset</button>
    </div>
  )
}

export default Counter