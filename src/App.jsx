import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Toggle from './components/Toggle'
import Counter from './components/Counter'
import CounterWithStep from './components/CounterWithStep'
import Input from './components/Input'
import TextArea from './components/TextArea'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Toggle/>
      <Counter/>
      <CounterWithStep/>
      <Input/>
      <TextArea/>
    </>
  )
}

export default App
