

import { getServerSession } from "next-auth";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import { User } from "next-auth";

import { authOptions } from "../../auth/[...nextauth]/options";
import mongoose from "mongoose";


// export async function DELETE(request:Request){
export async function DELETE(request:Request,{params}:{params:Promise<{messageid:string}>}){


    // const para= params;

    // console.log("params : ",params);

    const {messageid}=await params;
    //   const {searchParams}=new URL(request.url);
    //     console.log("searchParams : ",searchParams);
       

    // const messageId= searchParams.get("messageid");


    console.log("messageId : ",messageid);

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
    

        let objectMessaheId=new mongoose.Types.ObjectId(messageid);

        console.log("objectMessaheId : ",objectMessaheId);

        try {
           const updatedResult= await UserModel.updateOne(
                {_id:user._id},
                {$pull:{messages:{_id:objectMessaheId}}}
            );
            console.log("updatedResult : ",updatedResult);
            if(updatedResult?.modifiedCount===0){
                       return Response.json(
                {
                    success:false,
                    message:"Message Not found or already deleted",
    
                },
                {
                    status:404
                }
            
            )
            }

                  return Response.json(
                {
                    success:true,
                    message:"Message deleted successfully",
    
                },
                {
                    status:200
                }
            
            )

        } catch (error) {
            console.log("Error in Delete Message : ",error);
                 return Response.json(
                {
                    success:false,
                    message:"Error Deleting Message",
    
                },
                {
                    status:500
                }
            
            )
        }

      

     


}