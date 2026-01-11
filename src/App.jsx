import './App.css'
import {useFetch} from './useFetch' 

function App() {
  const {
    data, isLoading, error, refetch
  } = useFetch('http://jsonplaceholder.typicode.com/posts')

  return (
    <>
      <h1>useFetch</h1>
      <div>
        <div></div>
        <div>
          <button onClick={()=>refetch({
          params: {
            _limit: 3
          }
        })}>Перезапросить</button>
          <div>
            {isLoading && 'Загрузка...'}
            {error && `Произошла ошибка: ${error}`}
            {data && !isLoading && data.map(item => <div key={item.id}>{item.title}</div>)}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
