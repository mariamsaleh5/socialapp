import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Post from "../components/Post";
import { apiserivce } from "../services/apiservices.js";

export default function Postdetails() {
  const { id } = useParams();
  const [post, setpost] = useState(null);
  const [comments, setcomments] = useState([]);
  async function getpostdetails() {
    try {
      const data = await apiserivce.getpostdetails(id);
      setpost(data.data.post);
    } catch (error) {
      console.log(error);
    }

  }
 async function getpostcomments() {
  try {
    const data = await apiserivce.getpostcomments(id);
    setcomments(data.data.comments); 
  } catch (error) {
    console.log(error);
  }
}
useEffect(() => {
  if (id) {
    getpostdetails();
    getpostcomments();
  }
}, [id]);
  return (
    <div className="max-w-2xl mx-auto py-10 grid">
      {post && <Post  post={post}  comments={comments}/>}
    </div>
  );
}