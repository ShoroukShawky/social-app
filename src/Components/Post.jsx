import React, { useState } from 'react'
import Comments from './Comments'
import PostHeader from './Posts/PostHeader'
import PostBody from './Posts/PostBody'
import PostAction from './Posts/PostAction'
import PostFooter from './Posts/PostFooter'
import { Input, Link, Spinner } from '@heroui/react'
import { addComment } from '../Services/CommentsServices'
import UpdatePost from './UpdatePost'

export default function Post({ post, commentsLimit, callback }) {
  const [visableComments, setVisableComments] = useState(2)
  const [isLoading, setIsLoading] = useState(false)
  const [commentContent, setCommentContent] = useState("")
  const [isEditing, setIsEditing] = useState(false)

  function moreComments() {
    setIsLoading(true)
    setTimeout(() => {
      setVisableComments(visableComments + 4)
      setIsLoading(false)
    }, 300);
  }

  function getPosts() {
    callback()
  }

  async function handleCommentSubmit() {
    const respons = await addComment(commentContent, post._id)
    if (respons.message === "success") {
      setCommentContent("")
      getPosts()
    }
  }

  return (
    <>
      <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
        {isEditing ? (
          <>
            <PostHeader
              getPosts={getPosts}
              post={post}
              setUpdateMode={setIsEditing}
            />
            <UpdatePost
              post={post}
              callback={getPosts}
              onClose={() => setIsEditing(false)}
              setUpdateMode={setIsEditing}
            />
          </>
        ) : (
          <>
            <PostHeader
              getPosts={getPosts}
              post={post}
              setUpdateMode={setIsEditing}
            />
            <PostBody post={post} />
            <PostFooter post={post} />
            <PostAction postId={post._id} />
          </>
        )}

        {post.comments
          .slice(0, commentsLimit ?? visableComments)
          .map((comment) => (
            <Comments
              getPosts={getPosts}
              key={comment._id}
              comment={comment}
            />
          ))}

        <div className='flex flex-col'>
          {isLoading && <Spinner className='m-5' />}

          {post.comments.length > visableComments && !commentsLimit && (
            <Link
              onPress={moreComments}
              className='underline mt-4 pl-5 w-fit'
            >
              Show more
            </Link>
          )}

          <div className='mt-6'>
            <Input
              variant='faded'
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder='Comment.....'
              endContent={
                <i
                  onClick={handleCommentSubmit}
                  className="fa-solid fa-paper-plane text-blue-800 cursor-pointer"
                ></i>
              }
            />
          </div>
        </div>
      </div>
    </>
  )
}
