import React from 'react'
import './App.css'
import Navbar from './component/Navbar'
import Home from './component/home'
import About from './component/About'
import Login from './component/login'
import User from './component/User'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'



function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar/><Home/></>
    },
    {
      path: "/login",
      element:<><Navbar/><Login/></> 
    },
    {
      path: "/about",
      element: <><Navbar/><About/></>
    },
     {
      path: "/user/:username",
      element: <><Navbar/><User/></>
    },
  ])

  return (
    <>
      <RouterProvider router={router}/>
      

    </>
  )
}

export default App
