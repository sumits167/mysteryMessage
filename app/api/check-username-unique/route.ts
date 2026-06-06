import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";
import {success, z} from "zod";
import {usernameValidation} from "@/schemas/signUpSchema";

const UsernameQuerySchema=z.object({
    username:usernameValidation
})



export async function GET(request:Request){

    //Todo :use this in all other routes
    // if(request.method!=="GET"){
    //       return Response.json(
    //         {
    //             success:false,
    //             message:"Only get Method allowed",

    //         },
    //         {
    //             status:405
    //         }
        
    //     )
        

    // }

    await dbConnect();

    try {
        const {searchParams}=new URL(request.url);
        console.log("searchParams : ",searchParams);
        const queryParam={
            username:searchParams.get("username")
        }
        console.log("queryParam : ",queryParam)
        
        //validate with zord
        const result=UsernameQuerySchema.safeParse(queryParam);

        console.log("result : ",result);
        if(!result.success){
            const usernameErrors=result.error.format().username?._errors||[];
              return Response.json(
            {
                success:false,
                message:usernameErrors?.length>0?usernameErrors.join(", "):"Invalid query parameters",

            },
            {
                status:400
            }
        
        )
        }

        const {username}=result.data;

       const existingVerifyUser=await UserModel.findOne(
            {username,isVerified:true}
        );

        if(existingVerifyUser){
              return Response.json(
            {
                success:false,
                message:"username is already taken",

            },
            {
                status:400
            }
        
        )
        
        }


         return Response.json(
            {
                success:true,
                message:"username avilable",

            },
            {
                status:200
            }
        
        )



    } catch (error) {
        console.error("Error checking username : ",error);
        return Response.json(
            {
                success:false,
                message:"Error checking username",

            },
            {
                status:500
            }
        
        )
    }
}

