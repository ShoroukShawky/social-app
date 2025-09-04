  import * as zod from "zod"
  
   export const registerScheme = zod.object(
    {
        name: zod.string()
        .nonempty("Name is required")
        .min(3 ,"Name must be at least 3 ch")
        .max(20 , "Name must be at most 20 ch"),
        
        email : zod.string()
         .nonempty("email is required")
         .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , "Email is invalid"),

         password : zod.string()
          .nonempty("password is required")
         .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-])[A-Za-z0-9#?!@$%^&*-]{8,}$/ , "Password isn't correct"),
          rePassword:zod.string()
           .nonempty("Confirm Password is required"),
          dateOfBirth:zod.coerce.date().refine(data=>{
            const birth = data.getFullYear()
            const now = new Date().getFullYear()
            const age = now - birth
            return age >= 18
          },{message: "Your age must be at least 18 years old"}) ,

          gender : zod.string("")
          .nonempty("gender is required")

    }
  ).refine((data)=> data.password === data.rePassword , {message:"Conferm Password and password inn't mach",path:['rePassword']})

