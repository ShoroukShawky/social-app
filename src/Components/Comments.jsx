import React from 'react'
import img from "../assets/images/download.png"
import  {useState} from 'react'
import { authContext } from '../Context/AuthContext'
import { useContext } from 'react'
import { deleteCommentApi } from '../Services/PostServices';
import CardDropdown from './CardDropdown'
import ModelComponents from './ModelComponents'
import { Button, useDisclosure } from '@heroui/react'
import { Input } from '@heroui/react'
import { updateCommentApi } from '../Services/CommentsServices'

export default function Comments({ comment ,getPosts }) {
const {isOpen, onOpen, onOpenChange} = useDisclosure();
 const[isDeleting , setIsDeleting] = useState(false)
  const[isUpdating , setIsUpdating] = useState(false)
 const[updateMode , setUpdateMode] = useState(false)
  const[newCommentContent , setNewCommentContent] = useState(comment?.content)

 const{userdata}=useContext(authContext)

 async function deleteComment(onClose) {
       setIsDeleting(true)
       const response = await deleteCommentApi(comment._id)
      
   if(response.message =="success")

       {  
        await getPosts()
         onClose()
       }
         setIsDeleting(false)
       }


    async function handleUpdateComment() {
      setIsUpdating(true)
      const respone = await updateCommentApi(newCommentContent , comment._id)
      if(respone.message == "success")
      {
        await getPosts()  
         setUpdateMode(false) 
      }
       setIsUpdating(false)
      
    }

  return <>
<div className="bg-gray-100 p-3 rounded-2xl mb-3 shadow">
       <div className="w-full h-16 flex items-center justify-between ">

  <div className="flex">
    <img  
      onError={(e) => e.target.src = img}  
      className="rounded-full w-10 h-10 mr-3"  
      src={comment?.commentCreator?.photo || img}  
      alt="profile"
    />
    <div>
      <h3 className="text-md font-semibold">
        {comment?.commentCreator?.name || "Unknown"}
      </h3>
      <p className="text-xs text-gray-500">{comment?.createdAt}</p>
    </div>
  </div>
  { comment.commentCreator._id == userdata?._id &&  
     <CardDropdown onOpen={onOpen}  setUpdateMode = {setUpdateMode}/>
  }
</div>
     { !updateMode ?  <p className='px-13'>{comment?.content}</p>
     :
      <>
        <div>
          <Input isDisabled={isUpdating} value = {newCommentContent} onChange = {(e)=> setNewCommentContent(e.target.value) }variant='faded'></Input>
        <div className='flex justify-end gap-2 mt-2'>
            <Button  color ="default" onPress={()=> setUpdateMode(false)} >Cancle</Button>
           <Button isLoading = {isUpdating}onPress={handleUpdateComment} className='' color ="primary" >Update</Button>
        </div>
        </div>
      </>
        }
</div>
    <ModelComponents 
    isDeleting ={isDeleting} 
    title = {"Delete comment"} 
    isOpen ={isOpen}
    onOpenChange ={onOpenChange}
    deletFunction ={deleteComment}
   
    />   
     
  </>
}
