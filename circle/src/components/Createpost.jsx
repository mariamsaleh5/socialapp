import React, { useState } from "react";
import { apiserivce } from "../services/apiservices";
export default function Createpost({getposts}) {
  const [caption, setCaption] = useState("");
  const [isopen, setisopen] = useState(false);
  const [image, setImage] = useState(null);
  const [imagepreview, setImagepreview] = useState(null);
   const [isloading, setisloading] = useState(false);
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    const imgsrc = URL.createObjectURL(file);
    setImagepreview(imgsrc);
  };

  const removeImage = () => {
    setImage(null);
    setImagepreview(null);
    document.getElementById("imgupload").value = null;
  };
async function handlesubmit(e) {
  e.preventDefault();
  setisloading(true);
  
  const formdata = new FormData();
  formdata.append("body", caption); 
  if (image) {
    formdata.append("image", image);
  }

  try {
    const response = await apiserivce.createpost(formdata);
    
    if (response.message === "success") {
      setCaption("");
      setImage(null);
      setImagepreview(null);
      setisopen(false);
      getposts();
    }
  } catch (error) {
    console.error("API Error Details:", error.response?.data);
    alert(error.response?.data?.message || "Something went wrong");
  } finally {
    setisloading(false);
  }
}
  return (
    <div className="max-w-2xl  mt-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
      
      {!isopen && (
        <button
          onClick={() => setisopen(true)}
          className="w-full bg-white text-gray-400 font-semibold p-3 border-gray-300 border-2 rounded-xl"
        >
          Create Post – What's on your mind?
        </button>
      )}

      {isopen && (
        <form onSubmit={handlesubmit} className="mt-6 space-y-4">

          {/* Text Area */}
          <textarea
            rows="4"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write what you want..."
            className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
         {/* Preview */}
{imagepreview && (
  <div className="relative w-full">

    {/* X Button */}
    <button
      type="button"
      onClick={removeImage}
      className="absolute top-2 right-2 bg-black bg-opacity-60 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-opacity-80 transition"
    >
      ✕
    </button>

    {/* Image */}
    <img
      src={imagepreview}
      alt="preview"
      className="w-full h-64 object-contain rounded-xl border"
    />

  </div>
)}

          <div className="flex items-center justify-between">

            {/* Photo Upload */}
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer hover:text-blue-600 transition">
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImage}
                id="imgupload"
              />
              <i className="fa-regular fa-image"></i>
              <span className="font-medium">Photo</span>
            </label>

          

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Create
              </button>

              <button
                type="button"
                onClick={() => setisopen(false)}
                className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>

          </div>
        </form>
      )}
    </div>
  );
}