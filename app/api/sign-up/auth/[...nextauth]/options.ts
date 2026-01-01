import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/User.model";


export const authOptions: NextAuthOptions={
    
    providers:[
        Credentials({
            credentials: {
                email: { label: "Email" },
                password: { label: "Password", type: "password" },
      },
      async authorize(credentials:any):Promise<any>{

        await dbConnect();
        try {
           const user= await UserModel.findOne({
                $or:[
                    {email:credentials.email},
                    {username:credentials.password},
                    
                ]
            })

            if(!user){
                throw new Error("User not found with this email");
            }

             if(!user.isVerified){
                throw new Error("Please verify your ccount first");
            }

            const isPasswordCorrect= await bcrypt.compare(credentials.password,user.password);

                if(isPasswordCorrect){
                    return user
                }else{
                    throw new Error("Incorrect password");
                }


        } catch (error:any) {
            throw new Error(error);
        }
      }
      
        })
    ],
    callbacks:{
        async  jwt({token,user}) {
            
            if(user){
                token._id=user._id?.toString();
                token.isVerified=user.isVerified;
                token.isAcceptingMessages=user.isAccceptingMessages;
                token.username=user.username;
            }
            
            return token;
        },
        async  session({session,token}) {
         
            if(token){
                session.user._id=token._id;
                session.user.isVerified=token.isVerified;
                session.user.isAccceptingMessages=token.isAccceptingMessages;
                session.user.username=token.username
            }

            return session
        },
    },
    pages:{
        signIn:"/signin"
    },
    session:{
        strategy:"jwt"
    },
    secret:process.env.NEXTAUTH_SECRET,
    
}