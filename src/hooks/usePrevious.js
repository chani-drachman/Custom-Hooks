
import { useEffect, useRef } from 'react'

export const usePrevious = (value) => {
  const previousValue = useRef(undefined)

  useEffect(() => {
    previousValue.current = value
  }, [value])

  return previousValue.current
}
