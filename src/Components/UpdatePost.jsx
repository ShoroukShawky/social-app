import React, { useState } from "react";
import { updatePostApi } from "../Services/PostServices";
import CreatPostForm from "./Posts/CreatPostForm";

export default function UpdatePost({ post, callback, onClose ,setUpdateMode}) {

  const [caption, setCaption] = useState(post.body);
  const [imageFile, setImageFile] = useState(null);
  const [imgaePreview, setImgaePreview] = useState(post.image);
  const [isLoading, setIsLoading] = useState(false);

  function handleRemoveImage() {
    setImageFile(null);
    setImgaePreview(null);
    document.querySelector("#fileInput").value = "";
  }

  function handleFileInputChange(e) {
    if (e.target.files.length !== 0) {
      setImageFile(e.target.files[0]);
      setImgaePreview(URL.createObjectURL(e.target.files[0]));
    }
  }

  async function handleUpdatePostSubmit(e) {
    e.preventDefault();

    const formData = new FormData();
    if (caption.trim() !== "") {
      formData.append("body", caption);
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }

    setIsLoading(true);
    const response = await updatePostApi(post._id, formData);
    setIsLoading(false);

    if (response.message === "success") {
      callback(); 
      onClose();
    }
  }

  return (
    <CreatPostForm
      caption={caption}
      setCaption={setCaption}
      imgaePreview={imgaePreview}
      handleRemoveImage={handleRemoveImage}
      handleFileInputChange={handleFileInputChange}
      isLoading={isLoading}
      setShowForm={onClose}
      handleCreatPostSubmit={handleUpdatePostSubmit}
      imageFile={imageFile}
      setUpdateMode={setUpdateMode}
    />
  );
}
