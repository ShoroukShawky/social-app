import axios from "axios";
import { cache } from "react";
const baseUrl = "https://linked-posts.routemisr.com/"
export async function RegisterApi(formdata)
{
   try
   {
     const {data} =await axios.post(baseUrl +"users/signup" ,formdata)
    return data
   }
   catch(error)
   {
     return error.response ? error.response.data.error : error.message
   }
}
export async function LoginApi(formdata)
{
   try
   {
     const {data} =await axios.post(baseUrl +"users/signin" ,formdata)
    return data
   }
   catch(error)
   {
     return error.response ? error.response.data.error : error.message
   }
}
export async function getUserDataApi() {
   try
   {
     const {data} =await axios.get(baseUrl +"users/profile-data" ,
      {
        headers:
        {
          token: localStorage.getItem("token")
        }
      }
     )
    return data
   }
   catch(error)
   {
     return error.response ? error.response.data.error : error.message
   }
}