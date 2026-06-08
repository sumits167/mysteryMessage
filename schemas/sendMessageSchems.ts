import {z} from "zod";
import { usernameValidation } from "./signUpSchema";
import { messagesSchema } from "./messageSchema";


export const sendMessageSchema=z.object(
    {
        username:usernameValidation,
        content:messagesSchema
    }
)