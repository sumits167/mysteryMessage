import {z}from 'zod';

export const usernameValidation=z
    .string()
    .min(2,"Username must be atleast 2 character")
    .max(10,"Username must be no more than 20 character")
    .regex(/^[a-zA-Z0-9_]+$/,"Username must not cantain specail character")


export const signupSchema=z.object({
    username:usernameValidation,
    email:z.string().email({message:"Invalid email address"}),
    password:z.string().min(6,{message:"password must be atleastg 6 character "})
}) 