//8
import { useState, useRef, useCallback, useEffect } from 'react'

export const useTimeout = (callback, delayMs, enabled = true) => {
  const [isScheduled, setIsScheduled] = useState(false)
  const timeoutRef = useRef(null)
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  const cancel = useCallback(() => {
    clearTimeout(timeoutRef.current)
    timeoutRef.current = null
    setIsScheduled(false)
  }, [])

  const start = useCallback(() => {
    clearTimeout(timeoutRef.current)

    if (!enabled) return

    setIsScheduled(true)

    timeoutRef.current = setTimeout(() => {
      callbackRef.current()
      timeoutRef.current = null
      setIsScheduled(false)
    }, delayMs)
  }, [delayMs, enabled])

  useEffect(() => {
    if (enabled) {
      start()
    }

    return cancel
  }, [enabled, start, cancel])

  return { start, cancel, isScheduled }
}
