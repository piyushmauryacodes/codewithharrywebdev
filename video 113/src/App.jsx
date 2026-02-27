import { useRef, useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [todos, setTodos] = useState([])

  async function fetchjsonData(url) {
    const response = await fetch(url)
    const data = await response.json()
    setTodos(data)
  }
  useEffect(() => {
    fetchjsonData("https://jsonplaceholder.typicode.com/posts")
  }, [])
  
  const Todo = ({ todo }) => {
    return (
      <>
        <div className="cards" style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <h3>{todo.title}</h3>
          <p>{todo.body}</p>
        </div>
      </>
    )
  }

  return (
    <>
      {todos.map(todo => {
        return <Todo key={todo.id} todo={todo} />
      })}
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
