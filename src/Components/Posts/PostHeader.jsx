import React, { useState } from 'react'
import { Dropdown } from '@heroui/react'
import { DropdownItem } from '@heroui/react'
import { DropdownTrigger } from '@heroui/react'
import { DropdownMenu } from '@heroui/react'
import { authContext } from '../../Context/AuthContext'
import { useContext } from 'react'
import { deletePostApi } from '../../Services/PostServices'
import {Modal, ModalContent,  ModalHeader,  ModalBody,  ModalFooter,  Button,  useDisclosure,} from "@heroui/react";
import CardDropdown from '../CardDropdown'
import ModelComponents from '../ModelComponents'
import CreatPostForm from './CreatPostForm'


export default function PostHeader({post , getPosts ,setUpdateMode}) {

    const {isOpen, onOpen, onOpenChange} = useDisclosure();
    const[isDeleting , setIsDeleting] = useState(false)
    const{userdata}=useContext(authContext)

    async function deletePost(onClose) {
      setIsDeleting(true)
      const respone = await deletePostApi(post._id)
      if(respone.message == "success")
       {

         await getPosts()
         setIsDeleting(false)
         onClose();
       }
    }
   

  return <>
     <div className="w-full h-16 flex items-center justify-between">
            <div className="flex">
              <img
                className="rounded-full w-10 h-10 mr-3"
              src={post.user.photo}
                alt="profile"
              />
              <div>
                <h3 className="text-md font-semibold">{post.user.name}</h3>
                <p className="text-xs text-gray-500">{post.createdAt}</p>
              </div>
            </div>
          {  post.user._id == userdata?._id && 
             <CardDropdown onOpen={onOpen} setUpdateMode={setUpdateMode}/>
          }
       
        <ModelComponents 
        isDeleting ={isDeleting} 
        title = {"Delete post" }
        isOpen ={isOpen} 
        onOpenChange ={onOpenChange} 
        deletFunction ={deletePost}/>   
          </div>
            </>
}
