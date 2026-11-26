
import { useKeyPress } from '../hooks/useKeyPress'

const KeyPress = () => {
  const isShiftPressed = useKeyPress('Shift')
  const isEscapePressed = useKeyPress('Escape')

  return (
    <div>
      <h2>useKeyPress Example</h2>

      <p>
        Shift: {isShiftPressed ? 'Pressed!' : 'Not pressed'}
      </p>

      <p>
        Escape: {isEscapePressed ? 'Pressed!' : 'Not pressed'}
      </p>
    </div>
  )
}

export default KeyPress
