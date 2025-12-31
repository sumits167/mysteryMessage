import { Message } from "@/models/User.model"

export interface ApiResponse{
    success:boolean,
    message:string,
    isAccecptingMessages?:boolean,
    messages?:Array<Message>
}