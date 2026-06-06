import { getServerSession } from "next-auth";
import { authOptions } from "../sign-up/auth/[...nextauth]/options";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import { User } from "next-auth";


export async function POST(request:Request){
    await dbConnect();

    const session=await getServerSession(authOptions);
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

    const userId=user._id;
    const {acceptMEssages}=await request.json();

    try {
      const updatedUser= await UserModel.findByIdAndUpdate(userId,
            {
            isAcceptedMesaage:acceptMEssages
        },
        {new:true}
    );
    if(!updatedUser){
         return Response.json(
            {
                success:false,
                message:"user not found for updating acceptince message status updation",
            },
            {
                status:401
            }
        
        )
    }

     return Response.json(
            {
                success:true,
                message:"Message Acceptance status updated successfully",
                updatedUser

            },
            {
                status:200
            }
        
        )

        
    } catch (error) {
        console.log("Failed to update user status status to accept messages : ",error);
          return Response.json(
            {
                success:false,
                message:"Failed to update user status status to accept messages",

            },
            {
                status:500
            }
        
        )
    }

}






export async function GET(request:Request){
    await dbConnect();

    const session=await getServerSession(authOptions);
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

    const userId=user._id;

  try {
      const foundUser=await UserModel.findById(userId);
  
       if(!foundUser){
           return Response.json(
              {
                  success:false,
                  message:"User not found",
              },
              {
                  status:404
              }
          
          )
      }
  
  
         return Response.json(
              {
                  success:true,
                  isAccecptingMessages:foundUser?.isAcceptedMesaage
              },
              {
                  status:200
              }
          
          )
  
  
  } catch (error) {



     console.log("Error in getting message acceptance status : ",error);
          return Response.json(
            {
                success:false,
                message:"Error in getting message acceptance status",

            },
            {
                status:500
            }
        
        )
  
  }
}