import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { useSelector, useDispatch } from 'react-redux'
import { incremented,decremented,multiply, incrementByAmount } from './redux/counter/counterSlice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispactch = useDispatch()
  return (
    <>
      <Navbar count={count} />
     <button onClick={()=>dispactch(incrementByAmount(2))}>incrementByAmount 2</button>
      <div>
        <button onClick={()=> dispactch(decremented())}>-</button>
        Currently count is {count}
        <button onClick={()=>dispactch(incremented())}>+</button>
      </div>
      <button onClick={()=>dispactch(multiply())}>*</button>
    </>
  )
}

export default App
