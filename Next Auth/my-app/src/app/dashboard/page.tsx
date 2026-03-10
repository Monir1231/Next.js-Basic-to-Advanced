import { auth, currentUser } from "@clerk/nextjs/server";
import React from "react";

const Dashpage = async () => {
  const { sessionId, userId } = await auth();
  console.log(sessionId)
  // console.log(authinfo);

  const user = await currentUser()
  // console.log(user)
  return <div className=" flex items-center justify-center min-h-screen">
    <h2 className=" text-red-500">Welcome, {user?.fullName} to  dashboard</h2>
  </div>;
};

export default Dashpage;
