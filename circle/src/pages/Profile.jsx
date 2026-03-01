import React, { useState, useEffect, useContext } from "react";
import { apiserivce } from "../services/apiservices";
import { AuthContext } from "../context/authcontext";
import Post from "../components/Post";
export default function Profile() {
  
  const { setUser } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState("posts");
  const [profileUser, setProfileUser] = useState(null);
  const [savedPosts, setSavedPosts] = useState([]);
   const [myPosts, setMyPosts] = useState([]);
 async function getprofile() {
  try {
    const data = await apiserivce.getprofile();

    const userData = data.data.user;

    setProfileUser(userData);
    setUser(userData);


    const postsRes = await apiserivce.getUserPosts(userData._id);
    setMyPosts(postsRes.data.data.posts);

  } catch (err) {
    console.error(err);
  }
}
async function getSavedPosts() {
  try {
    const res = await apiserivce.getBookmarks();
    setSavedPosts(res.data.data.bookmarks);
  } catch (err) {
    console.log(err);
  }
}
  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const data = await apiserivce.uploadprofileimage(formData);
      console.log("Image uploaded successfully", data);

      setProfileUser(data.data.user); 
      setUser(data.data.user);        

    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getprofile();
    getSavedPosts(); 
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow p-6">

        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex items-end gap-4">

            {/* Image with upload button */}
            <div className="relative">
              <img
                src={profileUser?.photo || "https://i.pravatar.cc/150"}
                alt="profile"
                className="w-24 h-24 rounded-full border object-cover"
              />

              <label
                htmlFor="upload-photo"
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-700 transition"
              >
                <i className="fa-solid fa-camera text-xs"></i>
              </label>

              <input
                type="file"
                id="upload-photo"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>

            {/* User Info */}
            <div>
              <h2 className="text-2xl font-bold">{profileUser?.name}</h2>
              <p className="text-gray-500">@{profileUser?.username}</p>

              <span className="inline-block mt-2 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                Route Posts member
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="bg-slate-100 px-6 py-4 rounded-xl text-center">
              <p className="text-gray-500 text-sm">Followers</p>
              <h3 className="text-xl font-bold">
                {profileUser?.followersCount || 0}
              </h3>
            </div>

            <div className="bg-slate-100 px-6 py-4 rounded-xl text-center">
              <p className="text-gray-500 text-sm">Following</p>
              <h3 className="text-xl font-bold">
                {profileUser?.followingCount || 0}
              </h3>
            </div>

            <div className="bg-slate-100 px-6 py-4 rounded-xl text-center">
              <p className="text-gray-500 text-sm">Bookmarks</p>
              <h3 className="text-xl font-bold">
                {profileUser?.bookmarksCount || 0}
              </h3>
            </div>
          </div>
        </div>

        {/* About + Side */}
        <div className="grid grid-cols-3 gap-6 mt-8">

          <div className="col-span-2 bg-slate-100 p-6 rounded-xl text-start">
            <h3 className="font-semibold mb-4">About</h3>
            <p className="text-gray-600 mb-2">
              📧 {profileUser?.email}
            </p>
            <p className="text-gray-600">
              👤 Active on Route Posts
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-100 p-6 rounded-xl">
              <p className="text-gray-500 text-sm">MY POSTS</p>
              <h3 className="text-xl font-bold">  {myPosts.length}</h3>
            </div>

            <div className="bg-slate-100 p-6 rounded-xl">
              <p className="text-gray-500 text-sm">SAVED POSTS</p>
              <h3 className="text-xl font-bold">{savedPosts.length}</h3>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 bg-slate-100 p-3 rounded-2xl flex justify-between items-center">

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("posts")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                activeTab === "posts"
                  ? "bg-white shadow text-blue-600"
                  : "text-gray-500"
              }`}
            >
              📄 My Posts
            </button>

            <button
              onClick={() => setActiveTab("saved")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                activeTab === "saved"
                  ? "bg-white shadow text-blue-600"
                  : "text-gray-500"
              }`}
            >
              🔖 Saved
            </button>
          </div>

          <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
  {activeTab === "posts"
    ? myPosts.length
    : savedPosts.length}
</div>
        </div>

        {/* Content */}
    <div className="mt-6 bg-slate-100 p-6 rounded-2xl text-gray-500">
  {activeTab === "posts" ? (
    myPosts.length === 0 ? (
      <p>You have not posted yet.</p>
    ) : (
      myPosts.map((post) => (
        <Post
          key={post._id}
          post={post}
         
        />
      ))
    )
  ) : activeTab === "saved" ? (
    savedPosts.length === 0 ? (
      <p>You have no saved posts.</p>
    ) : (
      savedPosts.map((post) => (
        <Post
          key={post._id}
          post={post}
          
        />
      ))
    )
  ) : null}
</div>

      </div>
    </div>
  );
}