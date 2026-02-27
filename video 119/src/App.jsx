import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useForm } from 'react-hook-form'


function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm();

  const  delay=(d)=> {
    return new Promise((resolve, reject)=>{
      setTimeout(() => {
        resolve()
      }, d*1000);
    })
  }

  const onSubmit = async (data) => {
    // await delay(2)
    let r = await fetch("http://localhost:3000/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})
    let res = await r.text()
    console.log(data, res)


    console.log(data)}

  return (
    <>
    {isSubmitting && <div>Loading...</div>}
      <div className="container">
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <input  {...register("username", { required: {value: true, message:"this field is required."}, minLength: {value:3, message:"min length is 3"}, maxLength: {value:8, message:"max lenght is 8"} })} autoComplete="username" type="text" placeholder='username' />
          {errors.username && <div className='red'>{errors.username.message}</div>}
          <br />
          <input  {...register("password")} autoComplete="current-password" type="password" placeholder='password' />
          <br />
          <input disabled={isSubmitting} type="submit" />
        </form>
      </div>
    </>
  )
}

export default App
