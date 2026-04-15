import React, { useState } from 'react'

const MultiInputForm = () => {
        const [formData,setFormData] = useState({
            name:"",
            email:"",
            age:""
        })
       
        const handleSubmit = (e) => {
            e.preventDefault()
            console.log(formData);
                setFormData({
        name: "",
        email: "",
        age: ""
    });
        }

        const handleChange = (e) => {
            const {name,value} = e.target;
            setFormData((prev)=>({
                ...prev, [name]: value
        }))
           
        }
    

  return (
     <form onSubmit={handleSubmit} className='flex flex-col gap-[10px] w-[400px] border p-4 text-center m-auto mt-[80px]'>
        <h2>React Form Example</h2>
       <div className='flex gap-[10px]'>
         <label>Name: </label>
        <input className='border rounded p-1 outline-none ' type="text" name="name" value={formData.name} onChange={handleChange} placeholder='Enter Name' />
       </div>
       <div  className='flex gap-[10px]'>
         <label>Email: </label>
        <input className='border rounded p-1 outline-none' type="email" name="email" value={formData.email} onChange={handleChange} placeholder='example@gmail.com'/>
       </div>
        <div  className='flex gap-[10px]'>
         <label>Age: </label>
        <input className='border rounded p-1 outline-none' type="number" name="age" value={formData.age} onChange={handleChange} placeholder='enter Age'/>
       </div>
       <div  className='border w-[100px] text-center m-auto'>
        <button className='rounded  text-black w-[100%]' type='submit'>Submit</button>
       </div>

    </form>
  )
}

export default MultiInputForm