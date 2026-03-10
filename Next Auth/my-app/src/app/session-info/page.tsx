
"use client"
import { useAuth, useUser } from '@clerk/nextjs'
import React from 'react'

const Sessioninfo = () => {
  const {isSignedIn,userId,sessionId}  = useAuth()
  const userIfo = useUser()
  console.log(userIfo)
  if(!isSignedIn){
    return <p>You are Not log</p>
  } else{
    return <p>You are login</p>
  }




  // console.log(userAuth)
  return (
    <div>Session Info:{sessionId}</div>
  )
}

export default Sessioninfo