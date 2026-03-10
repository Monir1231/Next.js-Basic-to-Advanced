import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";



// pub riutes 

// const isPublick = createRouteMatcher(['/','/services(.*)',])


// prv 
const isProtectedRoute = createRouteMatcher(['/dashboard(.*)', '/forum(.*)','admin(.*)'])

 const onRequest = clerkMiddleware( async (auth,req)=>{

    if(isProtectedRoute(req)) await auth.protect()
//    if(isProtectedRoute(req)) {
//     await auth.protect((has)=>{
//         return has ({permission:'org:admin:ex1'})
//     })
//    }

// if(!isPublick(req)) await auth.protect()
})

export default onRequest