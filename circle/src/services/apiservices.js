import axios from "axios";
class apiservices{
    async signin(loginData){
         const {data} = await axios.post(
      import.meta.env.VITE_BASE_URL+"/users/signin",
      loginData
      
    );
    return data;
    }
    async signup(signupData){
        const {data} = await axios.post(import.meta.env.VITE_BASE_URL+"/users/signup", signupData);
          return data;
    }
     async getposts() {
  const { data } = await axios.get(
    import.meta.env.VITE_BASE_URL+"/posts?limit=50",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return data;
}
async getpostdetails(id) {
    const { data } = await axios.get(import.meta.env.VITE_BASE_URL+`/posts/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      return data;
    }  

async getpostcomments(postId) {
  const { data } = await axios.get(import.meta.env.VITE_BASE_URL+`/posts/${postId}/comments`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async createpost(postData) {
  const { data } = await axios.post(import.meta.env.VITE_BASE_URL+"/posts", postData, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async createcomment(postId, commentData) {
  const { data } = await axios.post(import.meta.env.VITE_BASE_URL+"/posts/"+postId+"/comments", commentData, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async deletepost(postId) {
  const { data } = await axios.delete(import.meta.env.VITE_BASE_URL+"/posts/"+postId, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async updatepost(postId, postData) {
  const { data } = await axios.put(import.meta.env.VITE_BASE_URL+"/posts/"+postId, postData, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async deletecomment(postId, commentId) {
  const { data } = await axios.delete(import.meta.env.VITE_BASE_URL+"/posts/"+postId+"/comments/"+commentId, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}async updatecomment(postId, commentId, commentData) {
  const { data } = await axios.put(import.meta.env.VITE_BASE_URL+"/posts/"+postId+"/comments/"+commentId, commentData, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async getprofile() {
  const { data } = await axios.get(import.meta.env.VITE_BASE_URL+"/users/profile-data", {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
  });
  return data;
}
async followsuggest() {
  const { data } = await axios.get(
    import.meta.env.VITE_BASE_URL + "/users/suggestions?limit=10",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );
  return data;
}
async changepassword(passwordData) {
  const { data } = await axios.patch(
    import.meta.env.VITE_BASE_URL + "/users/change-password",
    passwordData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json"
      }
    }
  );

  return data;
}
async uploadprofileimage(formData) {
  const { data } = await axios.put(
    import.meta.env.VITE_BASE_URL + "/users/upload-photo",
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );
  return data;
}
getUserPosts(userId) {
  return axios.get(
    `https://route-posts.routemisr.com/users/${userId}/posts`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
}
getBookmarks() {
  return axios.get(
    "https://route-posts.routemisr.com/users/bookmarks",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
}
bookmarkPost(postId) {
  return axios.put(
    `https://route-posts.routemisr.com/posts/${postId}/bookmark`,
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );
}
}
export const apiserivce = new apiservices();