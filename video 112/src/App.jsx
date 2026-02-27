import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [form, setFrom] = useState({ email: "", phone: "" })

  const handleclick = () => {
    alert("the button is clicked...")
  }

  // const handlehover= ()=>{
  //   alert("the div is hoverd...")
  // }
  const handlechange = (e) => {
    setFrom({ ...form , [e.target.name] : e.target.value })
    console.log(form)
  }

  return (
    <>
      <div  style={{ color: "blue", width: "200px", backgroundColor: "lightblue", padding: "20px", }}>
        <input type="text" name='email' value={form.email} onChange={handlechange} />
        <input type="text" name='phone' value={form.phone} onChange={handlechange} />
      </div>
      <button onClick={handleclick}>show alert</button>
    </>
  )
}

export default App
