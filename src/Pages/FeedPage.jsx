import React, { useEffect, useState } from "react";
import { getAllPostsApi } from "../Services/PostServices";
import Loadingscreen from "./Loadingscreen";
import Post from "../Components/Post";
import CreatPost from "../Components/CreatPost";
export default function FeedPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading , setIsLoading] = useState(true)
  
  async function getAllPosts() {

    const data = await getAllPostsApi();
  
    setIsLoading(false)
    if (data?.message == "success") {
      setPosts(data.posts);
    }
  }
  useEffect(() => {
    getAllPosts();
  }, []);

  return <>
   <div  className="grid gap-3 max-w-200 m-auto"> 
   { !isLoading && <CreatPost getAllPosts = {getAllPosts}/>}
      {
         isLoading ? <Loadingscreen/> :
         posts.map((post)=> <Post callback ={getAllPosts} post={post} key={post._id} commentsLimit ={1}/>)
      }

    
    </div>
  </>
}
