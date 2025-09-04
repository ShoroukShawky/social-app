import React, { useContext, useState } from 'react'
import Comments from './Comments'
import PostHeader from './Posts/PostHeader'
import PostBody from './Posts/PostBody'
import PostAction from './Posts/PostAction'
import PostFooter from './Posts/PostFooter'
import { Input, Link, Spinner } from '@heroui/react'
import { i } from 'framer-motion/client'
import { addComment } from '../Services/CommentsServices'
import CreatPost from './CreatPost'
import CreatPostForm from './Posts/CreatPostForm'
import UpdatePost from './UpdatePost'

export default function Post({post , commentsLimit ,callback}) {
   const [visableComments , setVisableComments]= useState(2)
   const[isLoading , setIsLoading] = useState(false)
   const [commentContent , setCommentContent] = useState("")
   const [isEditing, setIsEditing] = useState(false);

   function moreComments()
   {
    setIsLoading(true)
    setTimeout(() => {
      setVisableComments(visableComments +4)
      setIsLoading(false)
    }, 300);
      
   }
   function getPosts()
   {
      callback()
   }
    
   async function handleCommentSubmit()
   {
      const respons = await addComment(commentContent , post._id)
      if(respons.message == "success")
     { 
      setCommentContent("")
      getPosts()
    }
   }

    

  return <>
   
     
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
        {isEditing ? 
        <>
         <PostHeader 
        getPosts={getPosts}
         post={post} 
       setUpdateMode={setIsEditing} />  
           <UpdatePost
        post={post}
        callback={getPosts}
        onClose={() => setIsEditing(false)} 
         setUpdateMode={setIsEditing}/>
        </> : (
      <>
        <PostHeader 
        getPosts={getPosts}
         post={post} 
       setUpdateMode={setIsEditing} />
        <PostBody post={post} />
        <PostFooter post={post} />
        <PostAction postId={post._id} />
     
      </>
    )}
        </div>
   
  </>
}
