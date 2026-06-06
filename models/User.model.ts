import mongoose,{Schema,Document} from "mongoose";


export interface Message extends Document{
    // _id:string,
    content:string,
    createdAt:Date
}

const messageSchema: Schema<Message>=new Schema({
    content:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        required:true,
        default:Date.now()
    }
}) 

export interface User extends Document{
    username:string,
    email:string,
    password:string,
    verifyCode:string,
    verifyCodeExpiry:Date,
    isVerified:boolean,
    isAcceptedMesaage:boolean,
    messages:Message[]
}



const userSchema: Schema<User>=new Schema({
    username:{
        type:String,
        required:[true,"userename is required"],
        trim:true,
        unique:true
    },
    email:{
        type:String,
         required:[true,"Email is required"],
         unique:true,
         match:[/.+\@.+\..+/,"please use a valid email"]
        
    },
    password:{
        type:String,
         required:[true,"Password is required"],
        
    },
    verifyCode:{
        type:String,
        required:[true,"verifyCode is required"],
       
        
    },
    verifyCodeExpiry:{
        type:Date,
        required:[true,"verifyCodeExpiry is required"],
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    isAcceptedMesaage:{
        type:Boolean,
       default:true
    },
    messages:[messageSchema]
}) 

const UserModel=mongoose.models.User as mongoose.Model<User>||mongoose.model<User>("User",userSchema);



const MessageModel=mongoose.models.Message as mongoose.Model<Message>||mongoose.model<Message>("Message",messageSchema);






export default  UserModel
   