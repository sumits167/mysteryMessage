import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 import { getToken } from "next-auth/jwt"

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {

    const token=await getToken({req:request});
    console.log("JSON Web Token", token)
    const url=request.nextUrl;


    console.log("request.url : ",url);

   
  console.log("token : ",token);
  console.log("url : ",url);


  if(token&&
    (
      url.pathname.startsWith("/sign-in")||
      url.pathname.startsWith("/sign-up")||
      url.pathname.startsWith("/verify")||
      (url.pathname.startsWith("/")&&!url.pathname.startsWith("/dhasboard"))
      // url.pathname.startsWith("/")
    )
  ){
              return NextResponse.redirect(new URL('/dhasboard', request.url))


  }

  if(!token&& url.pathname.startsWith("/dhasboard")){
           return NextResponse.redirect(new URL('/sign-in', request.url))

  }


   
   return NextResponse.next()
}
 
// export const config = {
//   matcher:[
//     '/sign-in',
//     '/sign-up',
//     "/",
//     "/dhasboard/:path*",
//     "/verify/:path*"
// ],
// }

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/",
    "/sign-in",
    "/sign-up",
    "/verify/:path*",
    "/dhasboard/:path*"
  ]
}