import { useTimeout } from './useTimeout'
import './App.css'
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(10)
  const {reset, clear} = useTimeout(()=>{setCount(0)}, 1000)

  return (
    <div>
      <header>
        <p>{count}</p>
        <button onClick={()=>setCount(c=>c+1)}>Increment</button>
        <button onClick={clear}>Stop timeout</button>
        <button onClick={reset}>Run timeout</button>
      </header>
    </div>
  )
}

export default App
