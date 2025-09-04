import axios from "axios";
import { header } from "framer-motion/client";
import { cache } from "react";
const baseUrl = "https://linked-posts.routemisr.com/"


export async function getAllPostsApi(page = 1)
{
   try
   {
     const {data} =await axios.get(baseUrl +"posts" ,{
        headers:
       {token: localStorage.getItem("token")},
      params : {
         limit:10 ,
         page ,
         sort:"-createdAt"

      }

     })
    return data
   }
   catch(error)
   {
      return { message: "error", posts: [] }; 
   }
}

export async function getSingelPostApi(postId)
{
   try
   {
     const {data} =await axios.get(baseUrl +"posts/" + postId ,{
        headers:
       {token: localStorage.getItem("token")}
     })
    return data
   }
   catch(error)
   {
     return error.response ? error.response.data.error : error.message
   }
}
export async function deletePostApi(postId)
{
   try
   {
     const {data} =await axios.delete(baseUrl +"posts/" + postId ,{
        headers:
       {token: localStorage.getItem("token")}
     })
    return data
   }
   catch(error)
   {
     return error.response ? error.response.data.error : error.message
   }
}

export async function deleteCommentApi(commentId)
{
   try
   {
     const {data} =await axios.delete(baseUrl +"comments/" + commentId ,{
        headers:
       {token: localStorage.getItem("token")}
     })
    return data
   }
   catch(error)
   {
     return error.response ? error.response.data.error : error.message
   }
}


export async function addPostApi(formData)
{
   try
   {
     const {data} =await axios.post(baseUrl +"posts" , formData,{
        headers:
       {
         token: localStorage.getItem("token")
       }
       
     })
    return data
   }
   catch(error)
   {
      console.log(error.response.data);
   }
}

export async function updatePostApi(postId, formData) {
  try {
    const { data } = await axios.put(baseUrl + "posts/" + postId, formData, {
      headers: {
        token: localStorage.getItem("token"),
      },
    });
    return data;
  } catch (error) {
    return error.response ? error.response.data.error : error.message;
  }
}
