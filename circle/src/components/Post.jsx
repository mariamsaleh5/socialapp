import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Comment from "./Comment";
import Createcomment from "./Createcomment";
import { apiserivce } from "../services/apiservices";

export default function Post({ post, comments, getPosts, currentUser }) {
  const [open, setOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [updatedBody, setUpdatedBody] = useState(post.body);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);

  async function handledelete() {
    try {
      await apiserivce.deletepost(post._id);
      setOpen(false);
      getPosts();
    } catch (err) {
      console.log(err);
    }
  }

  async function handleUpdate() {
    try {
      await apiserivce.updatepost(post._id, {
        body: updatedBody,
      });
      setIsEditing(false);
      getPosts();
    } catch (error) {
      console.log(error);
    }
  }

  async function handleBookmark() {
    try {
      const res = await apiserivce.bookmarkPost(post._id);
      setIsBookmarked(prev => !prev);
      getPosts();
      console.log("Post bookmarked successfully", res);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    setUpdatedBody(post.body);
  }, [post.body]);

  useEffect(() => {
    setIsBookmarked(post.isBookmarked);
  }, [post.isBookmarked]);

  return (
    <article className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow-md w-full text-start">
      
      {/* Header */}
      <div className="flex pb-4 items-center justify-between relative">
        
        {/* User Info */}
        <div className="flex items-center">
          <img
            className="rounded-full w-12 h-12 object-cover mr-4"
            src={post.user.photo}
            alt={post.user.name}
          />
          <div className="flex flex-col">
            <span className="text-lg font-bold dark:text-white">
              {post.user.name}
            </span>
            <span className="text-slate-500 text-sm">
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">

          {/* Bookmark Button */}
          <button
            onClick={handleBookmark}
            className={`p-2 rounded-full transition ${
              isBookmarked ? "text-blue-600 bg-blue-100" : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            <i className={`${isBookmarked ? "fa-solid" : "fa-regular"} fa-bookmark`}></i>
          </button>

          {/* 3 Dots (Owner Only) */}
          {currentUser?._id === post.user._id && (
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                <i className="fa-solid fa-ellipsis-vertical text-gray-600 dark:text-gray-300"></i>
              </button>

              {open && (
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden z-10 border dark:border-gray-300">
                  <button
                    onClick={() => {
                      setIsEditing(true);
                      setOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  >
                    Update
                  </button>

                  <button
                    onClick={handledelete}
                    className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Body */}
      {isEditing ? (
        <textarea
          value={updatedBody}
          onChange={(e) => setUpdatedBody(e.target.value)}
          className="w-full p-2 border rounded-lg dark:bg-slate-700 dark:text-white mb-4"
        />
      ) : (
        <p className="dark:text-slate-200 mb-4">{post.body}</p>
      )}

      {isEditing && (
        <div className="flex gap-2 mb-4">
          <button
            onClick={handleUpdate}
            className="px-4 py-1 bg-blue-500 text-white rounded-lg"
          >
            Save
          </button>

          <button
            onClick={() => {
              setIsEditing(false);
              setUpdatedBody(post.body);
            }}
            className="px-4 py-1 bg-gray-400 text-white rounded-lg"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Image */}
      {post.image && (
        <div className="py-2">
          <img
            className="w-full rounded-lg max-h-[500px] object-cover"
            src={post.image}
            alt="post content"
          />
        </div>
      )}

      {/* Likes & Comments Count */}
      <div className="py-4 border-t border-gray-100 mt-4">
        <div className="flex justify-between w-full items-center text-slate-600 dark:text-slate-300">
          <div className="font-bold">
            {post.likesCount || 0} Likes
          </div>
          <div>
            ({post.commentsCount || 0}) Comments
          </div>
        </div>
      </div>

      {/* Comments */}
      {comments && comments.length > 0 ? (
        comments.map((comment) => (
          <Comment
            key={comment._id}
            comment={comment}
            postId={post._id}
            postOwnerId={post.user._id}
            currentUser={currentUser}
            getPosts={getPosts}
          />
        ))
      ) : (
        post.topComment && (
          <Comment
            comment={post.topComment}
            postId={post._id}
            postOwnerId={post.user._id}
            currentUser={currentUser}
            getPosts={getPosts}
          />
        )
      )}

      <Createcomment postId={post._id} getPosts={getPosts} />

      {!comments && (
        <div>
          <Link
            to={`/post/${post._id}`}
            className="hover:underline text-blue-600 mt-5 inline-block"
          >
            Show All Comments ({post.commentsCount || 0})
          </Link>
        </div>
      )}
    </article>
  );
}