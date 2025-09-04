import { Button } from '@heroui/react'
import React from 'react'

export default function CreatPostForm({caption, setCaption,
  imgaePreview, handleRemoveImage,
  handleFileInputChange,
  isLoading, setShowForm,
  handleCreatPostSubmit,
  imageFile,
  setUpdateMode
}) {
  return <>
    <form onSubmit = {handleCreatPostSubmit} className="space-y-4">
            <div>
              <textarea
              value={caption}
              onChange={(e)=> setCaption(e.target.value)}
              autoFocus
                rows="3"
                className="w-full px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none border border-gray-300 rounded-lg"
                placeholder="What's on your mind?"
              ></textarea>
            </div>
               { imgaePreview && <div className="relative">
          <img
                src={imgaePreview}
                alt=""
                className="w-full max-h-64 object-cover rounded-lg"
              />
              <button onClick={handleRemoveImage}
              className="absolute p-2 right-0 top-0 bg-red-500 text-white rounded-full">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>}
             {false && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-md text-sm">
                        Error
              </div>}
        <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                           
                            <label className="cursor-pointer text-gray-600 hover:text-blue-600 transition duration-200">
                                <input
                                   
                                  onChange={handleFileInputChange}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    id="fileInput"
                                />
                                <div className="flex items-center space-x-2">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-sm font-medium">Photo</span>
                                </div>
                            </label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <button
                                onClick={()=> setShowForm(false)}
                                type="button"
                                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition duration-200 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <Button
                              disabled = {(caption.trim() == "" && imageFile == null)|| isLoading}
                                type="submit"
                                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                              isLoading ={isLoading}
                            >
                              {   setUpdateMode?
                               'Update'
                              :
                            'Post'  }
                            </Button>
                        </div>
                    </div>
                </form>
  </>
}
