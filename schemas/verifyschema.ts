import {z} from "zod";

export const verifySchme=z.object({
    code:z.string().length(6,"Verification code must mb 6 digit")
})