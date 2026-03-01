import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/authcontext";
import Post from "../components/Post";
import { apiserivce } from "../services/apiservices.js";
import Createpost from "../components/Createpost";
import Suggestion from "../components/Sugesstion.jsx";

export default function Feed() {
  const { userToken } = useContext(AuthContext);

  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  async function getPosts() {
    try {
      const data = await apiserivce.getposts();
      setPosts(data.data.posts || []);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const postsData = await apiserivce.getposts();
        setPosts(postsData.data.posts || []);

        const profileData = await apiserivce.getprofile();
        setCurrentUser(profileData.data.user);
      } catch (err) {
        console.error(err);
      }
    }

    if (userToken) fetchData();
  }, [userToken]);

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 mt-6">

        <div className="col-span-2"></div>

        {/* Center Section */}
        <div className="col-span-7 flex flex-col gap-6">
          
          <Createpost getPosts={getPosts} />

          <div className="min-h-screen bg-gray-100 py-10 px-2 flex flex-col items-center gap-6">
            {posts.map((post) => (
              <Post
                key={post._id}
                post={post}
                getPosts={getPosts}
                currentUser={currentUser}
              />
            ))}
          </div>

        </div>

        {/* Right Sidebar */}
        <div className="col-span-3">
          <div className="sticky top-6">
            <Suggestion />
          </div>
        </div>

      </div>
    </div>
  );
}