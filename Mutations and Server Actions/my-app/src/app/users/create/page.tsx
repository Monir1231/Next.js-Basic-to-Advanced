"use client"




import ButtonSubmit from "@/components/ButtonSubmit"
import { CreateUser } from "@/lib/actions/user.action"

import { useRef } from "react"

const  CreateUserPage = () => {
  const fromRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (formdata:FormData) =>{

    const result = await CreateUser(formdata)
    console.log("user create succedfull",result)

    if(result.success){
      alert(result.message);
      fromRef.current?.reset()
    } else{
      alert(result.message)
    }
    
     
  }

  return (
    <div className=' flex flex-col items-center justify-center h-screen'>
        <div className=' bg-white text-black p-8 rounded-md shadow-md max-w-md w-full'>
        <h2 className=' text-2xl font-bold mb-4'>Create User</h2>
       

       <form ref={fromRef} action={handleSubmit}>

         <input type='text' name='name'  placeholder=' enter your name' required className=' w-full p-2 mb-4 border border-gray-300 rounded-md'/>
          <input type='email' name='email' placeholder=' enter your email' required className=' w-full p-2 mb-4 border border-gray-300 rounded-md'/>

         <ButtonSubmit/>
       </form>
        </div>
 
        
    </div> 
  )
}

export default  CreateUserPage