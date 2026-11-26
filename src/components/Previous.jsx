
import { useState } from 'react'
import { usePrevious } from '../hooks/usePrevious'

const Previous = () => {
  const [count, setCount] = useState(0)

  const previousCount = usePrevious(count)

  return (
    <div>
      <h2>usePrevious Example</h2>

      <p>Current value: {count}</p>
      <p>Previous value: {previousCount ?? 'No previous value'}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  )
}

export default Previous
