import React, { useEffect, useState } from 'react'
import Post from '../Components/Post'
import { useParams } from 'react-router-dom'
import { getSingelPostApi } from '../Services/PostServices'
import Loadingscreen from './Loadingscreen'


export default function PostDetailsPage() {
const {id} = useParams()
const [post , setPost] = useState(null)

async function getSingelPost() {
  const respons =  await getSingelPostApi(id)
  if(respons.message == "success")
  {
    setPost(respons.post)
  }
}
useEffect(() =>
{
    getSingelPost()
},[])

  return <>
  <div>
   {post ? <Post post={post} />: <Loadingscreen/>}
  </div>
  </>
}
