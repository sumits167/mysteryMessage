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

function page() {

  const [username,setUsername]=useState("");
  const [usernameMessage,setUsernameMessage]=useState("");
  const [isCheckingUsername,setIsCheckingUsername]=useState(false);
  const [isSubmitting,setIssubmitting]=useState(false);

  const  debounced=useDebounceCallback (setUsername,300);

//   console.log("debounceUsername : ",debounceUsername);

  const router=useRouter();

  //zod implimentation
  const form=useForm<z.infer<typeof signupSchema>>({
    resolver:zodResolver(signupSchema),
    defaultValues:{
      username:"",
      email:"",
      password:""
    }
  });

  useEffect(()=>{
    const checkUserNameUnique=async()=>{

      if(username){
        setIsCheckingUsername(true);
        setUsernameMessage('');
        try {
          const res=await axios.get(`/api/check-username-unique?username=${username}`);

          setUsernameMessage(res?.data?.message);
          
        } catch (error) {
          const axiosError=error as AxiosError<ApiResponse>;
          setUsernameMessage(axiosError?.response?.data?.message??"Error Checking username");
        } finally{
          setIsCheckingUsername(false);
        }
      }
    }
  
    checkUserNameUnique();
  },[username])


  const onSubmit=async(data:z.infer<typeof signupSchema>)=>{
    setIssubmitting(true);

    try {
      const res=await axios.post<ApiResponse>("/api/sign-up",data);
      toast(
        "Success",
        {description:res.data.message}
      )
      router.replace(`/verify/${username}`);
      setIssubmitting(false);
    } catch (error) {
      
      console.log("Error in signup : ",error);
      const axiosError=error as AxiosError<ApiResponse>;
      let errorMessage=axiosError?.response?.data?.message
      toast(
        "Sign-up failed",
       { description:errorMessage}
      );
         setIssubmitting(false);

    }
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
         Sign-up
        </CardDescription>
      </CardHeader>
    <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                   Username
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Username"
                    autoComplete="off"
                    onChange={(e)=>{
                      field.onChange(e)
                      debounced(e.target.value)
                    }}
                  />
                  {isCheckingUsername&&<Loader2 className='animate-spin'/>}
                  <p className={`text-sm ${usernameMessage==="username avilable"?"text-green-500":"text-red-500"}`}>{usernameMessage}</p>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                   Email
                  </FieldLabel>
                  <Input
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
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                   PassWord
                  </FieldLabel>
                  <Input
                    type='password'
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Password"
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
              :"Signup"
            }
          </Button>
        </form>
        <div>
          <p>
            Already a member?{' '}
            <Link href="/sign-in">
              Sign In
            </Link>

            </p>
        </div>
      </CardContent>
       </Card>
    </div>
  )
}

export default page