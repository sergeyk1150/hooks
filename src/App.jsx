import './App.css'
import { useToggle } from './useToggle';

function App() {
  const [value, toggle] = useToggle(['blue', 'orange', 'cyan', 'teal']);

  return (
    <div>
      <header>useToggle</header>
      <button onClick={() => toggle()}>
        {value}
      </button>
    </div>
  )
}

export default App
