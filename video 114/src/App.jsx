import { useEffect, useState } from 'react'
import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { v4 as uuidv4 } from 'uuid';



function App() {
  const [todo, settodo] = useState("")
  const [todos, setTodos] = useState([])
  // useEffect(() => {
  //   let todoString = localStorage.getItem("todos")
  //   if (todoString) {
  //     let todos = JSON.parse(localStorage.getItem("todos"))
  //     setTodos(todos)
  //   }
  // }, [])


  // const saveToLs = (params) => {
  //   localStorage.setItem("todos", JSON.stringify(todos))
  // }


  const handleadd = () => {
    if (todo === "") {
      alert("Enter a valid task...")
      return;
    }
    else {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      settodo("")
    }
    console.log(todos)
    saveToLs()

  }
  const handlechange = (e) => {
    settodo(e.target.value)
  }

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted;
    setTodos(newtodos)
    console.log(newtodos)
    saveToLs()

  }
  const handledelte = (e) => {
    let id = e.target.name;
    let newtodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newtodos)
    saveToLs()

  }

  const handleedit = (e) => {
    let id = e.target.name;
    let t = todos.filter(i => i.id === id)
    settodo(t[0].todo)
    let newtodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newtodos)
    saveToLs()
  }


  return (
    <>
      <div>
        <div>

          <div>
            <h1>Todo List</h1>
            {todos.length === 0 ? <p>Stay productive today</p> : <div>There are {todos.length} task now.</div>}
          </div>

          <div>
            <div>
              <input value={todo} onChange={handlechange} type="text" placeholder="What needs to be done?" />
              <button onClick={handleadd}>
                Add
              </button>
            </div>
          </div>

          <div>
            <h3>Your Tasks</h3>
            {todos.length === 0 && <div>No todos to show...</div>}
            {todos.map(item => {
              return <div key={item.id}>
                <div className="flex gap-10">
                  <div>
                    <input name={item.id} onChange={handlecheckbox} value={item.isCompleted} type="checkbox" />
                    <span className={item.isCompleted ? "line-through" : ""}>{item.todo}</span>
                  </div>

                  <div>
                    <button name={item.id} onClick={handleedit}>
                      Edit
                    </button>
                    <button name={item.id} onClick={handledelte}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            })}
          </div>

        </div>
      </div>
    </>
  )
}

export default App
