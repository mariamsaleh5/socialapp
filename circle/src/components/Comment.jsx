import React, { useState } from "react";
import { apiserivce } from "../services/apiservices";

export default function Comment({
  comment,
  postId,
  postOwnerId,
  currentUser,
  getPosts
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedContent, setUpdatedContent] = useState(comment.content);


  const isCommentOwner =
    currentUser?._id === comment.commentCreator?._id;

  const isPostOwner =
    currentUser?._id === postOwnerId;

  const canModify = isCommentOwner || isPostOwner;
  console.log("iscommentowner",comment.commentCreator?._id);
  console.log("ispostowner",currentUser?._id);
  console.log("canmodify",postOwnerId);


  async function handleDeleteComment() {
    try {
      await apiserivce.deletecomment(postId, comment._id);
      getPosts();
    } catch (err) {
      console.log(err);
    }
  }

  async function handleUpdateComment() {
    try {
      await apiserivce.updatecomment(
        postId,
        comment._id,
        { content: updatedContent }
      );

      setIsEditing(false);
      getPosts();
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="mt-6 border-t pt-4">
      <div className="flex gap-3">
        <img
          className="rounded-full w-8 h-8"
          src="/user-vTumSY3j.png"
          alt=""
        />

        <div className="bg-slate-100 dark:bg-slate-700 p-3 rounded-lg flex-1 mb-3">
          
          {/* Header */}
          <div className="flex justify-between items-center">
            <p className="text-sm font-bold">
              {comment.commentCreator?.name}
            </p>

          
            {canModify && (
              <div className="flex gap-3 text-gray-500 text-sm">
                <i
                  onClick={() => setIsEditing(true)}
                  className="fa-solid fa-pen hover:text-blue-500 cursor-pointer transition"
                ></i>

                <i
                  onClick={handleDeleteComment}
                  className="fa-solid fa-trash hover:text-red-500 cursor-pointer transition"
                ></i>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="text-sm mt-1">
            {isEditing ? (
              <>
                <textarea
                  value={updatedContent}
                  onChange={(e) => setUpdatedContent(e.target.value)}
                  className="w-full mt-2 p-2 rounded-md dark:bg-slate-600"
                />

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleUpdateComment}
                    className="px-3 py-1 bg-blue-500 text-white rounded-md text-xs"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setUpdatedContent(comment.content);
                    }}
                    className="px-3 py-1 bg-gray-400 text-white rounded-md text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <p className="text-sm mt-1">
                {comment.content}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}