import React from 'react'

export default function PostBody({post}) {
  return <>
    <p>{post.body}</p>
          {post.image && <img src={post.image} alt="" className="w-full h-100 object-cover mt-2" />}
       
  </>
}
