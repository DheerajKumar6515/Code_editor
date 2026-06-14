// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { connectDB } from "./dbConfig/Dbconfig";
// import User from "./Models/User";

// export const {handlers,signIn,signOut,auth}=NextAuth({
//     providers:[
//         CredentialsProvider({
//             name:"Credentials",

//             async authorize(credentials){
//                 await connectDB();

//                 //find user by email
//                 const user = await User.findOne({email:credentials.email});
//                 if(!user){
//                     throw new Error("No user found with this email");
//                 }

//                 const isValid = await bcrypt.compare(credentials.password,user.password);
//                 if(!isValid){
//                     throw new Error("Incorrect Password");
//                 }

//                 return user
//             }
//         })
//     ],
//     session:{
//         strategy:"jwt"
//     },
//     secret:process.env.NEXTAUTH_SECRET,
//     pages:{signIn:"/"},
// });

// export {handlers as GET, handlers as POST};