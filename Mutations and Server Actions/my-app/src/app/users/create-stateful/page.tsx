"use client"

import ButtonSubmit from '@/components/ButtonSubmit'
import { createuserState } from '@/lib/actions/user.action'


import React, { useActionState, useRef } from 'react'

const createStateful = () => {

  const initialize = {
    message : '',
    success : false
  }
     const fromRef = useRef<HTMLFormElement>(null)
     const [state,formAction,ispending] = useActionState(createuserState,initialize)

     if(state.message){
         fromRef.current?.reset()
     }

  return (
    <div className=' flex flex-col items-center justify-center h-screen'>
        <div className=' bg-white text-black p-8 rounded-md shadow-md max-w-md w-full'>
        <h2 className=' text-2xl font-bold mb-4'>Create User</h2>
       

       <form ref={fromRef} action={formAction}>

         <input type='text' name='name'  placeholder=' enter your name' required className=' w-full p-2 mb-4 border border-gray-300 rounded-md'/>
          <input type='email' name='email' placeholder=' enter your email' required className=' w-full p-2 mb-4 border border-gray-300 rounded-md'/>

         <ButtonSubmit/>

         {
          state.message && (
            <p className={`${state.success ? ' text-green-500 mt-2.5' : ' text-red-500 mt-2.5'}`}>{state.message}</p>
          )
         }
       </form>
        </div>
 
        
    </div> 
  )
}

export default createStateful