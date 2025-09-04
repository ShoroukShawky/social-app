import React, { useState } from "react";
import { addPostApi, getAllPostsApi } from "../Services/PostServices";
import CreatPostForm from "./Posts/CreatPostForm";


export default function CreatPost({getAllPosts}) {

    const [showForm , setShowForm] = useState(false)
    const [caption ,setCaption] = useState("")
    const [imageFile,setImageFile] = useState(null)
    const [imgaePreview,setImgaePreview] = useState(null)
    const [isLoading , setIsLoading] = useState(false)

    function handleRemoveImage() {
        setImageFile(null)
        setImgaePreview(null)
        document.querySelector("#fileInput").value = "";
    }

    async function handleCreatPostSubmit(e)
    {
       e.preventDefault()

        if(caption.trim() == "" && imageFile == null)
        {
            return;
        }
      
       const formData = new FormData()
        if(caption.trim() !="")
     {  
        formData.append("body" , caption)
     }
        if(imageFile!=null)
      { 
        formData.append("image" , imageFile)
      }
      setIsLoading(true)
       const response = await addPostApi(formData)
       if(response.message == "success")
       {
           await  getAllPosts()
           handleRemoveImage()
           setCaption("")
           setShowForm(false)
      
       }
       setIsLoading(false)

    }
    function handleFileInputChange(e)
    {
        if(e.target.files.length!=0)
      { 
        setImageFile(e.target.files[0])
         setImgaePreview(URL.createObjectURL(e.target.files[0]))
      }
    }

  
  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        {showForm ? (
          <CreatPostForm 
          caption={caption}
          setCaption={setCaption}
          imgaePreview={imgaePreview}
          handleRemoveImage={handleRemoveImage}
          handleFileInputChange={handleFileInputChange}
          isLoading={isLoading}
          setShowForm={setShowForm}
          handleCreatPostSubmit={handleCreatPostSubmit}
          imageFile={imageFile}/>
        )
         :
                (
          <button onClick={()=> setShowForm(true)} className="w-full cursor-pointer text-left rounded-lg p-3 text-gray-500 hover:text-gray-700 bg-gray-100">
            What's on your mind? share a post...
          </button>
              ) 
    }
      </div>
    </>
  );
}
