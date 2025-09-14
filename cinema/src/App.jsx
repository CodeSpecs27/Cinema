import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick = {() => setCount((count) => count-1)}> Minus</button>
      <div>{count}</div>
      <button onClick = {() => setCount((count) => count+1)}> Plus</button>
    </>
  )
}

export default App
