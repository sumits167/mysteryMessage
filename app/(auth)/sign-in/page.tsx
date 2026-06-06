'use client'

import { useEffect, useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod";
import Link from 'next/link';
import { useDebounceValue ,useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner"
import { useRouter } from 'next/navigation';
import { signupSchema } from '@/schemas/signUpSchema';
import axios,{AxiosError} from "axios"
import { ApiResponse } from '@/types/ApiResponse';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { signInSchema } from '@/schemas/signInSchema';
import { signIn } from 'next-auth/react';

function page() {

 
  const [isSubmitting,setIssubmitting]=useState(false);



  const router=useRouter();

  //zod implimentation
  const form=useForm<z.infer<typeof signInSchema>>({
    resolver:zodResolver(signInSchema),
    defaultValues:{
      identifier:"",
      password:""
    }
  });

  

  const onSubmit=async(data:z.infer<typeof signInSchema>)=>{
   
    setIssubmitting(true);
     const res=await signIn("credentials",{
        redirect:false,
        identifier:data.identifier,
        password:data?.password
      });

      if(res?.error){
        // toast("Login Failed ",{description:"Incorrect UserName or Password"});

        if(res.error=="CredentialsSignin"){
            toast("Login Failed ",{description:"Incorrect UserName or Password"});

        }else{
              toast("Error ",{description:res.error});

        }

      }

      if(res?.url){
        router.replace("/dhasboard")
      }

      setIssubmitting(false);

  }

  return (
    <div className='flex items-center justify-center h-screen'>
      {/* <div>
        <div>
          <h1>Join mystery message</h1>
          <p>Signup</p>
        </div>



      </div> */}

       <Card className="w-full sm:max-w-md">
         <CardHeader>
        <CardTitle>MysteryMessage</CardTitle>
        <CardDescription>
         Sign-in
        </CardDescription>
      </CardHeader>
    <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="identifier"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                   Email/Username
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="email/username"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                   Password
                  </FieldLabel>
                  <Input
                    type='password'
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Email"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          
           
          </FieldGroup>

          <Button  className='m-4 ' type='submit' disabled={isSubmitting}>
            {
              isSubmitting?
              <>
              <Loader2 className='mr-2 h-4 w-4 animate-spin'/> Please Wait
              </>
              :"SignIn"
            }
          </Button>
        </form>
        <div>
          <p>
            Not a member?{' '}
            <Link href="/sign-up">
              Sign Up
            </Link>

            </p>
        </div>
      </CardContent>
       </Card>
    </div>
  )
}

export default page