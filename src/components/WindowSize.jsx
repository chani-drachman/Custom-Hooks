//10

import { useWindowSize } from '../hooks/useWindowSize'

const WindowSizeExample = () => {
  const { width, height } = useWindowSize()

  return (
    <div>
      <h2>useWindowSize Example</h2>

      <p>Width: {width}px</p>
      <p>Height: {height}px</p>

      {width < 768
        ? <p>Mobile screen</p>
        : <p>Desktop screen</p>
      }
    </div>
  )
}

export default WindowSizeExample
