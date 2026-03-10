"use client"

import { SignInButton, SignOutButton, UserButton } from "@clerk/nextjs";
import { Show, SignIn, SignUpButton, useUser } from "@clerk/react";
import Link from "next/link";

const Navbar =() => {
  const {user,isLoaded,isSignedIn} = useUser()
  // console.log(user)

  const role = user?.publicMetadata?.role
  console.log(role)
  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Left - Logo */}
        <div className="text-xl font-bold">
          <Link href="/">MyLogo</Link>
        </div>

        {/* Middle - Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-600">
            About
          </Link>
          <Link href="/services" className="hover:text-blue-600">
            Services
          </Link>
          <Link href="/contact" className="hover:text-blue-600">
            Contact
          </Link>
        </div>

        {/* <div className=" text-blue-500">
          {isSignedIn ? (isSignedIn ? (
            <>
            {role === "data" && (<Link href={"data-user"}>data user</Link>)}
             {role === "admin" && (<Link href={"admin-user"}>data user</Link>)}
            </>
          ):<p>Hello</p>): <>Rester</>}
        </div> */}

        {/* Right - Buttons */}
        <div className="flex items-center gap-3">
  
         <Show when="signed-out">
            <SignInButton>
                 <button className=" bg-amber-500 text-white rounded-full font-medium text-sm sm:text-base h-7 sm:h-10 px-4 sm:px-5 cursor-pointer">
                  Sign in
                </button>
            </SignInButton>
              <SignUpButton>
                <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-7 sm:h-10 px-4 sm:px-5 cursor-pointer">
                  Sign Up
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>

           
        
          
  </div>
      </div>
    </nav>
  );
}


export default Navbar