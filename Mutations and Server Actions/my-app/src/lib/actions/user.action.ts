   "use server"

import { DbConnect } from "../DB"
import User from "../Models/User"



  export const  CreateUser = async (formdata:FormData) =>{
      await DbConnect()
      await new Promise((resolve => setTimeout(resolve,1000)))
      const name = formdata.get("name") 
       const  email = formdata.get("email") 
        
       try {
          const newUser = new User({name,email})
         await newUser.save()
         return {success:true,message:"user created successful", user:JSON.parse(JSON.stringify(newUser))}

       } catch (error) {
         console.error("Error create user",error)
         return {success:false,message:"error create successfull"}
         
       }
  
  }

  interface userFormState {
    message:string;
    success: boolean;
  }

  export const createuserState = async (prvState:userFormState, formdata:FormData) =>{
     await DbConnect()
     await new Promise(resolve => setTimeout(resolve,1000))
       const name = formdata.get("name") 
       const  email = formdata.get("email") 

       if(!name || !email){
        return { success:false,message:"Name and Email are requred"}
       }

       try {
        const newUser = new User({name,email});
        await newUser.save();
        return {
          success:true,
          message: "user create succedfull",
          user: JSON.parse(JSON.stringify(newUser))
        }
       } catch (error) {
        console.error("Error create successfull",error)
        return {
          success:false,
          message:"Error creating User"
        }
       }
  }