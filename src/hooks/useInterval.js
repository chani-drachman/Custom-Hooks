
import { useState, useRef, useEffect, useCallback } from 'react'

export const useInterval = (callback, intervalMs, enabled = true) => {
  const [isRunning, setIsRunning] = useState(false)

  const intervalRef = useRef(null)
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  const stop = useCallback(() => {
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setIsRunning(false)
  }, [])

  const start = useCallback(() => {
    if (!enabled || intervalRef.current !== null) return

    intervalRef.current = setInterval(() => {
      callbackRef.current()
    }, intervalMs)

    setIsRunning(true)
  }, [enabled, intervalMs])

  useEffect(() => {
    if (enabled) {
      start()
    } else {
      stop()
    }

    return stop
  }, [enabled, start, stop])

  return { start, stop, isRunning }
}
