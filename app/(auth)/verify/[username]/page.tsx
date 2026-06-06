'use client'

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { verifySchme } from '@/schemas/verifyschema';
import { ApiResponse } from '@/types/ApiResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { Link, Loader2 } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from "zod";

function VerifyAccount() {

    const router=useRouter();
    const param=useParams<{username:string}>();
    const [isSubmitting,setIssubmitting]=useState(false);
    
    
    const form=useForm<z.infer<typeof verifySchme>>({
        resolver:zodResolver(verifySchme),
        
      });

      const onSubmit=async(data:z.infer<typeof verifySchme>)=>{
        try {
            setIssubmitting(true);
         const res= await axios.post(`/api/verify-code`,{
                username:param?.username,
                code:data?.code
            })

            toast.success("Success",{description:res?.data?.message});

            router.replace(`/sign-in`);
        } catch (error) {
            
                  console.log("Error in Verify Code : ",error);
                  const axiosError=error as AxiosError<ApiResponse>;
                  let errorMessage=axiosError?.response?.data?.message
                  toast(
                    "Verification Error",
                   { description:errorMessage}
                  );
            
        } finally{
              setIssubmitting(false);

        }
      }


  return (
    <div className='flex items-center justify-center h-screen'>
        
         <Card className="w-full sm:max-w-md">
                 <CardHeader>
                <CardTitle>Mystery Message Verification</CardTitle>
                <CardDescription>
                 Verify Code
                </CardDescription>
              </CardHeader>
            <CardContent>
                <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                  <FieldGroup>
                    <Controller
                      name="code"
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="form-rhf-demo-title">
                           Verification code
                          </FieldLabel>
                          <Input
                            {...field}
                            id="form-rhf-demo-title"
                            aria-invalid={fieldState.invalid}
                            placeholder="Username"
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
                      :"Verify"
                    }
                  </Button>
                </form>
                {/* <div>
                  <p>
                    Not a member?{' '}
                    <Link href="/sign-up">
                      Sign Up
                    </Link>
        
                    </p>
                </div> */}
              </CardContent>
               </Card>

    </div>
  )
}

export default VerifyAccount