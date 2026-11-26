//exe1
import React from 'react'
import useToggle from '../hooks/useToggle'

const Toggle = () => {
    const { value, toggle, setTrue, setFalse } = useToggle()

    return (
        <div>
            <h2>{value ? 'ON' : 'OFF'}</h2>

            <button onClick={toggle}>Toggle</button>
            <button onClick={setTrue}>Turn ON</button>
            <button onClick={setFalse}>Turn OFF</button>
        </div>
    )
}

export default Toggle