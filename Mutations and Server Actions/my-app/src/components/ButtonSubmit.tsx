import React from 'react'
import { useFormStatus } from 'react-dom'


const ButtonSubmit = () => {

  const  { pending} = useFormStatus()
  return (
   <button type='submit' disabled={pending} className=' bg-blue-500 text-white p-2 w-full hover:bg-blue-700 rounded-md hover:cursor-pointer'>{pending ? 'submiting...' : 'submit'}</button>
  )
}

export default ButtonSubmit