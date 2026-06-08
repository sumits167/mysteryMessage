import { getServerSession } from "next-auth";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import { User } from "next-auth";
import mongoose, { mongo } from "mongoose";
import { authOptions } from "../auth/[...nextauth]/options";


export async function GET(request:Request){
    await dbConnect();
     const session=await getServerSession(authOptions);

     console.log("session : ",session);

        const user:User=session?.user as User;
    


        if(!session||!session.user){
              return Response.json(
                {
                    success:false,
                    message:"Not authenticated",
    
                },
                {
                    status:401
                }
            
            )
        }
    

        console.log("session user : ",user);

        const userId=new mongoose.Types.ObjectId(user._id);
        // const userId=new mongoose.Types.ObjectId(user._id);


        console.log("userId : ",userId);

        try {
            const user=await UserModel.aggregate([
                {$match:{_id:userId}},
                {$unwind:"$messages"},
                {$sort:{"messages.createdAt":-1}},
                {$group:{
                    _id:"$_id",
                    messages:{
                        $push:"$messages"
                    }
                }},
            ]);

            console.log("user : ",user)

            if(!user||user.length===0){
                  return Response.json(
                {
                    success:false,
                    message:"You Dont Have any Message",
                    // message:"USer Not Found",
    
                },
                {
                    status:401
                }
            
            )
        

            }

               return Response.json(
                {
                    success:true,
                    messages:user[0]?.messages,
    
                },
                {
                    status:200
                }
            
            )
        

        } catch (error) {

            console.log("Failed to get messages : ",error);

            return Response.json(
                {
                    success:false,
                    message:"Failed to get messages"
    
                },
                {
                    status:500
                }
            
            )
        }



}