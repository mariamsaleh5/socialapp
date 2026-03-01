import React, { useState } from "react";
import { apiserivce } from "../services/apiservices";

export default function Createcomment({ postId, getPosts }) {
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateComment = async () => {
    if (!comment.trim()) return;

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("content", comment);

      await apiserivce.createcomment(postId, formData);

      setComment("");
      getPosts();
    } catch (error) {
      console.log(error);
    }

    setIsLoading(false);
  };

  return (
    <div className="relative w-full">

      <input
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        type="text"
        placeholder="Write a comment..."
        className="pt-2 pb-2 pl-3 w-full h-11 bg-slate-100 rounded-lg pr-20 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <span
        onClick={handleCreateComment}
        className="absolute right-3 top-2/4 -mt-3 cursor-pointer"
      >
        <svg
          className="fill-blue-500"
          width="24"
          height="24"
          viewBox="0 0 24 24"
        >
          <path d="M2,21L23,12L2,3V10L17,12L2,14V21Z"></path>
        </svg>
      </span>

    </div>
  );
}