import { getServerSession } from "next-auth";
import { authOptions } from "../sign-up/auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel, { Message } from "@/models/User.model";
// import MessageModel from "@/models/User.model";
import { User } from "next-auth";
import mongoose, { mongo } from "mongoose";



export async function POST(request:Request){
    await dbConnect();

    const {username,content}=await request.json();

    try {
        const user=await UserModel.findOne({username});

        if(!user){
              return Response.json(
            {
                success:false,
                message:"User Not Found",

            },
            {
                status:404
            }
        
        )
        }

        //is user Accepting the messages

        if(!user.isAcceptedMesaage){
               return Response.json(
            {
                success:false,
                message:"User is not accepting the messages",

            },
            {
                status:403
            }
        
        )
        }

        const newMessage={content};
        user.messages.push(newMessage as Message);
        await user.save();
       return Response.json(
            {
                success:true,
                message:"Message sent succesfully",

            },
            {
                status:200
            }
        
        )
        
    } catch (error) {
           console.log("Failed to send messages : ",error);

            return Response.json(
                {
                    success:false,
                    message:"Failed to send messages"
    
                },
                {
                    status:500
                }
            
            )
    }
}