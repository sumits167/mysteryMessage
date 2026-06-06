import { sendVerificationEmail } from "@/hepers/sendVerificationEmail";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import bcrypt from "bcryptjs";
import {NextRequest,NextResponse}  from 'next/server'
import { success } from "zod";

export async function POST(request:NextRequest){
    await dbConnect();

    try {
       const {username,email,password}= await request.json();
        
       const existingUserVerifiedByUsername=await UserModel.findOne({
        username,
        isVerified:true
       });
       
       if(existingUserVerifiedByUsername){
        return NextResponse.json({
            success:false,
            message:"Username is alreday taken"
        },
        {
        status:400
         })
       }

       const exixtingUserByEmail=await UserModel.findOne({email});
 
       const verifyCode=Math.floor(100000+Math.random()*900000).toString();



       if(exixtingUserByEmail){
      
            if(exixtingUserByEmail.isVerified){
                   return NextResponse.json({ 
             success:false,
            message:"User already registerd with this email"
        },{status:400})
            }else{
                 const hashedPassword = await bcrypt.hash(password,10);
                 exixtingUserByEmail.password=hashedPassword;
                 exixtingUserByEmail.verifyCode=verifyCode;
                 exixtingUserByEmail.verifyCodeExpiry=new Date(Date.now()+3600000);
                 await exixtingUserByEmail.save();

            }
       }else{
        const hashedPassword = await bcrypt.hash(password,10);
        const expiryDate=new Date();
        expiryDate.setHours(expiryDate.getHours()+1);

        const newUser=new UserModel({
                username,
                email,
                password:hashedPassword,
                verifyCode:verifyCode,
                verifyCodeExpiry:expiryDate,
                isVerified:false,
                isAcceptedMesaage:true,
                messages:[]
        })
        
        await newUser.save();
       }

       //Send verificatrion  emaail

       const emailResponse=await sendVerificationEmail(email,username,verifyCode);

       console.log(emailResponse)

       if(!emailResponse.success){
        return NextResponse.json({ 
             success:false,
            message:emailResponse.message
        },{status:500})
       }
       
         return NextResponse.json({ 
             success:true,
            message:"User Registere successfully please verify your email"
        },{status:201})


    } catch (error) {
        console.error("Error registering user : ",error);
        return NextResponse.json(
            {
                success:false,
                message:"Error registering user"
            },
            {
                status:500
            }
        )
    }


}