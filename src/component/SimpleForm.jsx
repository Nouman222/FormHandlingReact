import React, { useState } from 'react'

const SimpleForm = () => {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name: ",name);
        console.log("Email: ",email); 
    }

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-[10px] w-[400px] border p-4 text-center m-auto mt-[80px]'>
        <h2>React Form Example</h2>
       <div className='flex gap-[10px]'>
         <label>Name: </label>
        <input className='border rounded p-1 outline-none ' type="text" value={name} onChange={(e) => {setName(e.target.value)}} placeholder='Enter Name' />
       </div>
       <div  className='flex gap-[10px]'>
         <label>Email: </label>
        <input className='border rounded p-1 outline-none' type="email" value={email} onChange={(e) => {setEmail(e.target.value)}} placeholder='example@gmail.com'/>
       </div>
       <div  className='border w-[100px] text-center m-auto'>
        <button className='rounded  text-black w-[100%]' type='submit'>Submit</button>
       </div>

    </form>
  )
}

export default SimpleForm