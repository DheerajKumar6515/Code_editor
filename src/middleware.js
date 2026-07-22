import {withAuth} from "next-auth/middleware";

export default withAuth({
    pages:{
        signIn:"/"
    }
})

export const config={
    matcher:[
    "/problem/:path*",
    "/developer/:path*",
    "/collaboration/:path*",
    ]
}