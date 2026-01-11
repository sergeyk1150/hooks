import './App.css'
import { useLocalStorage } from './useLocalStorage'
import { useUpdateLogger } from './useUpdateLogger'

function App() {
  const [value, setValue] = useLocalStorage('name', '')
  useUpdateLogger(value)
  return (
    <>
      <h1>useLocalStorage</h1>
      <div className='App-header'>
        <input 
          type='text'
          value={value}
          onChange={(e)=>setValue(e.target.value)}
        />
      </div>
    </>
  )
}

export default App
