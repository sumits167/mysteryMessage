"use client"

import { sendMessageSchema } from '@/schemas/sendMessageSchems';
import { ApiResponse } from '@/types/ApiResponse';
import axios, { AxiosError } from 'axios';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react'
import {z} from "zod"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import { messagesSchema } from '@/schemas/messageSchema';
import { toast } from 'sonner';

import { useCompletion } from '@ai-sdk/react'
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { Textarea } from "@/components/ui/textarea"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

import defaultSuggestions from "@/defaultSuggestions.json"


const page = () => {
  const {input,handleInputChange,handleSubmit,completion,isLoading,error,complete}=useCompletion({
    api:"/api/suggest-messages"
  })

  

  console.log("completion : ",completion);

  const [suggestions,setSuggestions]=useState(defaultSuggestions);

  const [isMessageSending,setIsmessageSending]=useState(false);
  const {username}=useParams(); 

  const form=useForm<z.infer<typeof messagesSchema>>({
    resolver:zodResolver(messagesSchema),
    defaultValues:{
      content:""
    }
  })

  const {setValue}=form;


  const handleSendMessage=async(data:z.infer<typeof messagesSchema>)=>{
    setIsmessageSending(true);
    try {
      const res=await axios.post<ApiResponse>("/api/send-message",{
        username,
        content:data?.content
      });

      console.log("send message res : ",res);

      toast("Message Sent",{description:"Message Sent to user Successfully"});


    } catch (error) {
      const axiosError=error as AxiosError<ApiResponse>;
      toast(
        "Error",
        {
          description:axiosError.response?.data?.message|| "Failed to send Message to User"
        }
      )
      
    } finally{
      setIsmessageSending(false);
      setValue("content","");
    }
  }


  const handleClick=async()=>{
    await complete("Hello");
  }


  useEffect(()=>{
    if(completion){
      let suggest=completion.split("||");
      console.log("sugges : ",suggest);
      setSuggestions(suggest)
    }
  },[completion])


  return (

     <div className='flex items-center justify-center w-full'>
          {/* <div>
            <div>
              <h1>Join mystery message</h1>
              <p>Signup</p>
            </div>
    
    
    
          </div> */}
    
           <Card className="w-full sm:max-w-md">
             <CardHeader>
            <CardTitle>Public Profile Link</CardTitle>
          
          </CardHeader>
        <CardContent>
            <form id="form-rhf-demo" onSubmit={form.handleSubmit(handleSendMessage)}>
              <FieldGroup>
                <Controller
                  name="content"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-rhf-demo-title">
                       Send Anonymous Message to {username}
                      </FieldLabel>
                      <Textarea
                       {...field}
                        id="form-rhf-demo-title"
                        aria-invalid={fieldState.invalid}
                        placeholder="Write Your Anonymous message here"
                        autoComplete="off"
                        
                      />
                      {/* <Input
                        {...field}
                        id="form-rhf-demo-title"
                        aria-invalid={fieldState.invalid}
                        placeholder="Write Your Anonymous message here"
                        autoComplete="off"
                        
                      /> */}
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              
               
              </FieldGroup>
    
              <Button  className='m-4 ' type='submit' disabled={isMessageSending}>
                {
                  isMessageSending?
                  <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin'/> Please Wait
                  </>
                  :"Send"
                }
              </Button>
            </form>

    <p>   {
          isLoading? <Loader2 className='mr-2 h-4 w-4 animate-spin'/>:  <Button onClick={handleClick} type='submit'>Suggest Message</Button>
          
          }
     </p>
          <p className='m-2'>Click on any message below to select it</p>

          {suggestions?.map((msg)=>(
            
           <div key={msg}>
             <Item className='m-4' variant="outline" onClick={(e)=>setValue("content",e.currentTarget.textContent)}>
        <ItemContent>
          <ItemTitle>{msg}
        </ItemTitle>
        
        </ItemContent>
       
      </Item>
           </div>
  ))
          
          }



          </CardContent>
           </Card>
        </div>







//     <div>
  

     
//    <p>   {
//           isLoading?"Please Wait":  <Button onClick={handleClick} type='submit'>Suggest</Button>
          
//           }
//      </p>

      

// <div>

     
//   <p>Suggestions</p>
// {
//   suggestions?.map((sug)=>(
//     <p>{sug}</p>
//   ))
// }
// </div>

   



     
//       </div>


  )
}

export default page