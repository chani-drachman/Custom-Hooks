
import { useState } from 'react'
import { useInterval } from '../hooks/useInterval'

const Interval = () => {
  const [seconds, setSeconds] = useState(0)

  const { start, stop, isRunning } = useInterval(
    () => setSeconds(prev => prev + 1),
    1000,
    false
  )

  const reset = () => {
    stop()
    setSeconds(0)
  }

  return (
    <div>
      <h2>useInterval Example</h2>

      <h3>{seconds} seconds</h3>

      <p>Status: {isRunning ? 'Running' : 'Stopped'}</p>

      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Interval
