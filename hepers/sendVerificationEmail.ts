import {resend} from '@/lib/resend';

import VerificationEmail from '@/emails/VerificationEmail';

import { ApiResponse } from '@/types/ApiResponse';

export async function sendVerificationEmail(
    email:string,
    username:string,
    verifyCode:string
):Promise<ApiResponse>{

    try {
      const sendEmail=  await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Mystry message | Verification code',
            react: VerificationEmail({username,otp:verifyCode}),


});

console.log("sendEmail : ",sendEmail);

    return {success:true,message:" Verification Email send successfully"};

    } catch (error) {
        console.error("Error sending verification Email : ",error);
        return {success:false,message:"failed to send Verification Email"}
    }
}