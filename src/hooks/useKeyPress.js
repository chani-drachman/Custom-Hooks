//11
import { useState, useEffect } from 'react'

export const useKeyPress = (key) => {
  const [isPressed, setIsPressed] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === key) {
        setIsPressed(true)
      }
    }

    const handleKeyUp = (event) => {
      if (event.key === key) {
        setIsPressed(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [key])

  return isPressed
}
