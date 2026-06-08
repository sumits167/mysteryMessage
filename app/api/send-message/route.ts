import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel, { Message } from "@/models/User.model";
// import MessageModel from "@/models/User.model";
import { User } from "next-auth";
import mongoose, { mongo } from "mongoose";
import {z} from "zod";
import { usernameValidation } from "@/schemas/signUpSchema";

const UsernameQuerySchema=z.object(
    {
        username:usernameValidation
    }
)


export async function POST(request:Request){
    await dbConnect();


    // const {searchParams}=new URL(request.url);

    // const queryParam={
    //     username:searchParams.get("username")
    // }

    // const result=UsernameQuerySchema.safeParse(queryParam);

    //    if(!result.success){
    //         const usernameErrors=result.error.format().username?._errors||[];
    //           return Response.json(
    //         {
    //             success:false,
    //             message:usernameErrors?.length>0?usernameErrors.join(", "):"Invalid query parameters",

    //         },
    //         {
    //             status:400
    //         }
        
    //     )
    //     }


    //    const {username}=result.data;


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