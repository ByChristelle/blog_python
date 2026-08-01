import api from "./axios";

export const createPost = (postData) => {
  return api.post("/posts/", postData);
};

export const getPosts = () => {
  return api.get("/posts/");
};

export const getPost = (postId) => {
  return api.get(`/posts/${postId}`);
};

export const updatePost = (postId, postData) => {
    return api.put(`/posts/${postId}`, postData);
  };
  
  export const deletePost = (postId) => {
    return api.delete(`/posts/${postId}`);
  };