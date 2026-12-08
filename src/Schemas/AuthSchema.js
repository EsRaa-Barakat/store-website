import z from "zod"
export const  logInSchema=z.object({
    email:z.string().min(1,{message:'this filed is require'}).email({message:'eamail is not vaild'}),
    password:z.string().min(1,{message:"password must be greater than 1 charecter"}).max(8,{message:"password must be less than 8 charecter"})
})

