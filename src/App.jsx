import './App.css'
import { useToggle } from './useToggle'


function App() {
  const [state, setState] = useToggle(false)
  return (
    <div>
      <header>
        <p>{state.toString()}</p>
        <button onClick={()=>setState()}>Toggle</button>
        <button onClick={()=>setState(true)}>Set true</button>
        <button onClick={()=>setState(false)}>Set false</button>
      </header>
    </div>
  )
}

export default App
