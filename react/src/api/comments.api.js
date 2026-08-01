import api from "./axios";

export const createComment = (postId, commentData) => {
  return api.post(`/posts/${postId}/comments/`, commentData);
};

export const getComments = (postId) => {
  return api.get(`/posts/${postId}/comments/`);
};

export const updateComment = (postId, commentId, commentData) => {
    return api.put(`/posts/${postId}/comments/${commentId}`, commentData);
  };

export const deleteComment = (postId, commentId) => {
  return api.delete(`/posts/${postId}/comments/${commentId}`);
};