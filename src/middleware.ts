import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(){
        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({token,req}: any) => {
                const {pathname} = req.nextUrl;

                // allow protected routes
                if(
                    pathname.startsWith("/api/auth")||
                    pathname === "/register"
                ){
                    return true;
                }
                //
                if(pathname === "/" || pathname.startsWith("/api/vidoes")){
                    return true;
                }

                return !!token
            }
        }
    }
)

export const config = {
    matcher : ["/((?!_next/static|_next/image|favicon.ico|public).*)"],
}