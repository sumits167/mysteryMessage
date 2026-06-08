'use client'

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Message } from "@/models/User.model"
import { acceptMessagesSchema } from "@/schemas/acceptMessageSchema";
import { ApiResponse } from "@/types/ApiResponse";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { Delete, RefreshCw } from "lucide-react";
import { User } from "next-auth";
import { useSession } from "next-auth/react"
import { use, useCallback, useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"




function page() {

  const [messages,setMessages]=useState<Message[]>([]);
  const [isLOading,setIsLoading]=useState(false);
  const [isSwitchLOading,setIsWitchLoading]=useState(false);
  const [isDeleteDialogOpen,setIsDialogOpen]=useState(false);
  const [baseUrl,setBaseUrl]=useState("");


  const handleDeleteMessage=async(messageId:string)=>{
    setMessages(messages.filter((msg)=>msg._id.toString()!==messageId));
    try {
      const res=await axios.delete<ApiResponse>(`/api/delete-message/${messageId}`);
      toast("Message Deleted ",{description:"The message is deleted"});


    } catch (error) {
    const axiosError=error as AxiosError<ApiResponse>;
      toast("Error",{description:axiosError.response?.data?.message||"Failed to Delete message"})
    }
    
  }


  const { data: session} = useSession()



  const form=useForm({
    resolver:zodResolver(acceptMessagesSchema)
  });

  const {register,watch,setValue}=form;

  const acceptMessages=watch("acceptMessages");

  const fetchAcceptMessage=useCallback(async()=>{
    setIsWitchLoading(true);
    try {
     const res= await axios.get<ApiResponse>("/api/accept-messages");

     console.log("acceptMessages Res : ",res);

     setValue("acceptMessages",res?.data?.isAccecptingMessages||false);



    } catch (error) {
      const axiosError=error as AxiosError<ApiResponse>;
      toast("Error",{description:axiosError.response?.data?.message||"Failed to fetch message steeings"})
    }finally{
      setIsWitchLoading(false);
    }


  },[setValue])



  const fetchMessages=useCallback(async(refresh:boolean=false)=>{
    setIsLoading(true);
    setIsWitchLoading(true);
    try {
     const res= await axios.get<ApiResponse>("/api/get-messages");
     setMessages(res.data.messages||[]);
     if(refresh){
       toast("Refreshed Messages",{description:"Showing Latest Messages"});


     }
      
    } catch (error) {
    const axiosError=error as AxiosError<ApiResponse>;
      toast("Error",{description:axiosError.response?.data?.message||"Failed to fetch message steeings"})
    }finally{
      setIsWitchLoading(false);
      setIsLoading(false)
    }


  },[setIsLoading,setMessages])

  useEffect(()=>{

    if(!session||!session.user) return
    fetchAcceptMessage();
    fetchMessages();


  },[session,setValue,fetchAcceptMessage,fetchMessages])


  //handle switch change

  const handleSwitchChange=async()=>{
    try {
      const res=await axios.post<ApiResponse>("/api/accept-messages",
        {
          acceptMessages:!acceptMessages
        }
      );

      setValue("acceptMessages",!acceptMessages);
      toast(res.data.message);

    } catch (error) {
     const axiosError=error as AxiosError<ApiResponse>;
      toast("Error",{description:axiosError.response?.data?.message||"Failed to fetch message steeings"})
    }
  }

  
  console.log("session: ",session)

  // const {username}=session?.user as User;

      const user:User=session?.user as User;
  
  const username=user?.username;
 
  //Todo:Do More Research 


  useEffect(()=>{

      const basUrl=`${window.location.protocol}//${window.location.host}`;
      setBaseUrl(basUrl);

  },[])


  const profilrUrl=`${baseUrl}/u/${username}`;


  const copyToClipBoard=()=>{

    navigator.clipboard.writeText(profilrUrl);
    toast("URL copied",{description:"Prile URl has been copied to clipboard"})
  }



  if(!session||!session.user){
    return<div>Please Login</div>

  }


  return (
    <div className='flex flex-col items-center justify-center'>
      {/* <h1 className="text-gray-950 h-5 w-5 size-3.5 mb-9">User DhasBoard</h1> */}
        <div className="leading-none font-bold  m-4 ">User DhasBoard</div>


<div className='flex flex-col items-center justify-center'>
      <div className="flex max-w-sm flex-col gap-4 text-sm">
      <div className="flex flex-col gap-1.5">
        <div className="leading-none font-medium">Copy Your Link</div>
        <div className="flex flex-row gap-24 text-muted-foreground ">
          <p>{profilrUrl}</p>
          <Button onClick={()=>copyToClipBoard()} >Copy</Button>

        </div>
       
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-row gap-6 text-muted-foreground ">
        <Switch onClick={()=>handleSwitchChange()} checked={acceptMessages} />
        <p>Aceept Message {acceptMessages?"Yes":"NO"}</p>

        </div>
       
      </div>
      <Separator />
      <div>
       <Button onClick={()=>fetchMessages(true)}><RefreshCw /> </Button>
       <div className="flex flex-row gap-6 flex-wrap m-1 w-full items-center justify-center">

      {messages?.length>0?
        messages?.map((msg,index)=>(
          <div>


            <Dialog>
  <DialogTrigger><Delete /></DialogTrigger>
    
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone. This will permanently delete your message
        and remove your data from our servers.
      </DialogDescription>
    </DialogHeader>
    <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
    <DialogClose asChild>
              <Button variant="outline" className="text-red-500" onClick={()=>handleDeleteMessage(msg?._id.toString())}>Delete</Button>
            </DialogClose>
  </DialogContent>
</Dialog>


          <Card className="w-40" >
              <CardHeader>
                <CardDescription>{msg?.content}</CardDescription>
              </CardHeader>
              <CardFooter>
                <p>{new Date(msg?.createdAt).toLocaleString()}</p>
              </CardFooter>
        </Card>
        </div>
        ))

:
   <Card className="w-40" >
              <CardHeader>
                <CardDescription>You Dont Have any Message</CardDescription>
              </CardHeader>
            
        </Card>
}


       </div>

      </div>
    </div>
</div>


    </div>
  )
}

export default page