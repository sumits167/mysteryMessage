import * as React from 'react';
import { Html, Button } from "@react-email/components";


interface VerificationEmailProps{
    username:string,
    otp:string
}
 
export function VerificationEmail({username,otp}:VerificationEmailProps) {
 

  return (
    <Html lang="en">
        <h1>Hello :{username}</h1>
        <hr/>
        <h2>Your otp is : {otp}</h2>
      {/* <Button href={url}>Click me</Button> */}
    </Html>
  );
}

export default VerificationEmail;