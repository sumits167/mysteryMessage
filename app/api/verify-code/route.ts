import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
// import {success, z} from "zod";
// import {usernameValidation} from "@/schemas/signUpSchema";



export async function POST(request:Request){
    await dbConnect();
    try {

       const {username,code}= await request.json();

       const decodedUserName=decodeURIComponent(username);


      const user= await UserModel.findOne({username:decodedUserName});

      if(!user){
           return Response.json(
            {
                success:false,
                message:"User not Found",

            },
            {
                status:400
            }
        
        )
      }

      const isCodeValid=user.verifyCode==code;
      const isCodeNotExpired=new Date(user.verifyCodeExpiry)>new Date();
      if(isCodeValid&&isCodeNotExpired){
        user.isVerified=true;
        await user.save();
          return Response.json(
            {
                success:true,
                message:"Account verified successfully",

            },
            {
                status:200
            }
        
        )
      }else if(!isCodeNotExpired){
        return Response.json(
            {
                success:false,
                message:"Verification Code Expired Please signup again to get new verification code",

            },
            {
                status:400
            }
        
        )
      }else{
         return Response.json(
            {
                success:false,
                message:"Verification Code is Invalid",

            },
            {
                status:400
            }
        
        )
      }




        
    } catch (error) {
          console.error("Error Verifying user: ",error);
        return Response.json(
            {
                success:false,
                message:"Error Verifying user",

            },
            {
                status:500
            }
        
        )
    }
}

