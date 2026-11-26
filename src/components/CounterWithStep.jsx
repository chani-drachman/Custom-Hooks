import React from 'react'
import useCounterWithStep from '../hooks/useCounterWithStep'

const CounterWithStep = () => {
    const {value, inc, dec,reset}=useCounterWithStep(0,2)
  return (
    <div>
<h1>{value}</h1>
<button onClick={inc}>+</button>
<button onClick={dec}>-</button>
<button onClick={reset}>reset</button>
    </div>
  )
}

export default CounterWithStep