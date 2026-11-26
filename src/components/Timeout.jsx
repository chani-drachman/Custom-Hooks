//8
import { useState } from 'react'
import { useTimeout } from '../hooks/useTimeout'

const Timeout = () => {
  const [message, setMessage] = useState('Waiting...')

  const { start, cancel, isScheduled } = useTimeout(
    () => setMessage('Time is up!'),
    3000,
    false
  )

  return (
    <div>
      <h2>useTimeout Example</h2>

      <p>{message}</p>

      <p>
        Status: {isScheduled ? 'Scheduled' : 'Not scheduled'}
      </p>

      <button onClick={start}>Start Timer</button>
      <button onClick={cancel}>Cancel Timer</button>
    </div>
  )
}

export default Timeout
