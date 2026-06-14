import { connectDB } from "@/dbConfig/Dbconfig";
import User from "@/Models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        await connectDB();

        let {username,email,password} = await req.json();

        const existingUser=await User.findOne({email});
        if(existingUser){
            return NextResponse.json({
                message:'User already exists'
            },{status:400})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            username,
            email,
            password:hashedPassword
        });

        return NextResponse.json({success:true,user},{status:201})

    } catch (error) {
        return NextResponse.json({
            success:false,
            message:error.message
        },{status:500})
    }
}


